import { writeFile } from "node:fs/promises";
import { help, options, summarize, describe } from "./lab/report.mjs";
import { modes, offlineAudit, run } from "./lab/run.mjs";

async function main() {
  const args = options(process.argv.slice(2), modes);
  if (args.help) return console.log(help);
  const { days, profile, pets } = args;
  const report = {
    version: 1,
    offline: await offlineAudit(),
    summary: [],
    runs: [],
  };
  if (!args.json)
    console.log("SUDE · Çevrimdışı 0/2/12/24/25/336 saat kontrolü geçti.");
  for (const people of args.sizes)
    for (const mode of args.modes) {
      const rows = [];
      for (let i = 0; i < args.runs; i++) {
        const scenario = {
          mode,
          days,
          people,
          seed: args.seed + i,
          profile,
          pets,
        };
        console.error("Koşu", JSON.stringify(scenario));
        const row = await run(scenario);
        rows.push(row);
        report.runs.push(row);
      }
      const group = summarize(rows);
      report.summary.push(group);
      if (!args.json) console.log(describe(group));
      if (args.strict && (group.stalls || group.noShifts)) process.exitCode = 1;
    }
  const json = JSON.stringify(report, null, 2);
  if (args.out) await writeFile(args.out, json + "\n", { flag: "wx" });
  if (args.json) console.log(json);
}
main().catch((error) => {
  console.error(error.stack);
  process.exitCode = 1;
});
