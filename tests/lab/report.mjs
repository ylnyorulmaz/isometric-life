import { parseArgs } from "node:util";

export const help = `npm run simulate -- [seçenekler]
  --days 1..365       Oyun günü (varsayılan 7)
  --people 1..6|all   Hane büyüklüğü (2)
  --runs 1..1000      Senaryo başına koşu (1)
  --seed 0..4294967295 İlk tohum (17)
  --mode idle|art|edit|fitness|garden|spam|social|all
  --profile mixed|balanced
  --pets both|cat|none
  --out rapor.json    Tam sonuçları dosyaya yaz
  --json              Standart çıktıya yalnız JSON yaz (npm run --silent simulate)
  --strict            Olası takılma veya sıfır mesai durumunda hata kodu döndür`;

export function options(args, modes) {
  const { values: v } = parseArgs({
    args,
    options: {
      ...Object.fromEntries(
        [
          "days",
          "people",
          "seed",
          "mode",
          "runs",
          "out",
          "profile",
          "pets",
        ].map((k) => [k, { type: "string" }]),
      ),
      json: { type: "boolean" },
      strict: { type: "boolean" },
      help: { type: "boolean", short: "h" },
    },
  });
  if (v.help) return { help: true };
  function integer(name, fallback, min, max) {
    const raw = v[name] ?? String(fallback);
    if (!/^\d+$/.test(raw) || Number(raw) < min || Number(raw) > max)
      throw Error("--" + name + " aralığı " + min + "–" + max);
    return Number(raw);
  }
  function choice(name, list) {
    const val = v[name] ?? list[0];
    if (!list.includes(val))
      throw Error("--" + name + " için " + list.join(", "));
    return val;
  }
  const mode = choice("mode", [...modes, "all"]);
  const seed = integer("seed", 17, 0, 0xffffffff);
  const runs = integer("runs", 1, 1, 1000);
  if (seed + runs - 1 > 0xffffffff) throw Error("Tohum aralığı aşıldı");
  if (v.out !== undefined && !v.out.endsWith(".json"))
    throw Error("--out için .json uzantısı gerekli");
  return {
    modes: mode === "all" ? modes : [mode],
    sizes:
      v.people === "all" ? [1, 2, 3, 4, 5, 6] : [integer("people", 2, 1, 6)],
    days: integer("days", 7, 1, 365),
    runs,
    seed,
    profile: choice("profile", ["mixed", "balanced"]),
    pets: choice("pets", ["both", "cat", "none"]),
    strict: !!v.strict,
    json: !!v.json,
    out: v.out,
  };
}

export function summarize(rows) {
  const mean = (get) =>
    Number((rows.reduce((sum, r) => sum + get(r), 0) / rows.length).toFixed(2));
  const { mode, people, days } = rows[0];
  const balances = rows.map((r) => r.economy.end);
  return {
    mode,
    people,
    days,
    runs: rows.length,
    minimum: Math.min(...rows.map((r) => r.minimum)),
    criticalPct: mean((r) => r.criticalPct),
    stalls: rows.reduce((sum, r) => sum + r.stalls, 0),
    noShifts: rows.filter((r) => r.economy.level !== null && !r.economy.shifts)
      .length,
    low: Math.min(...balances),
    high: Math.max(...balances),
    balance: mean((r) => r.economy.end),
    netPerDay: mean((r) => r.economy.netPerDay),
    income: mean((r) => r.economy.income),
    expenses: mean((r) => r.economy.expenses),
    aid: mean((r) => r.economy.aid),
    sales: mean((r) => r.economy.sales),
    inventory: mean((r) => r.economy.inventory),
    cleaned: mean((r) => r.robot.cleaned),
    social: mean((r) =>
      r.residents.reduce((sum, p) => sum + p.socialStarts, 0),
    ),
    habits: mean((r) => r.residents.reduce((sum, p) => sum + p.habits, 0)),
  };
}

export function describe(s) {
  return [
    `${s.mode} · ${s.people} kişi · ${s.days} gün · ${s.runs} koşu`,
    `  En düşük ihtiyaç ${s.minimum} · Kritik kişi-zamanı %${s.criticalPct} · Olası takılma ${s.stalls} · Mesaisiz iş senaryosu ${s.noShifts}`,
    `  Ortalama gelir ${s.income} · Gider ${s.expenses} · Destek ${s.aid} · Günlük net ${s.netPerDay} · Bakiye ${s.balance} [${s.low}–${s.high}]`,
    `  Satış ${s.sales} · Stok ${s.inventory} · Sosyal girişim ${s.social} · Alışkanlık ${s.habits} · Patik temizlik sayısı ${s.cleaned}`,
  ].join("\n");
}
