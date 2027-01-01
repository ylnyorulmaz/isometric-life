import { test } from "node:test";
import assert from "node:assert/strict";
import {
  readCareer,
  readWallet,
  chooseJob,
  practiceTrade,
  workingHours,
  level,
  rank,
  salary,
  settle,
  purchase,
  sell,
} from "../src/economy.ts";
import { snapshot, history } from "../src/undo.ts";
import { household } from "./support/household.mjs";

const plant = { uid: "p", data: { name: "Bitki", price: 45 } };
const task = { animation: "water" };
const wallet = () => readWallet(undefined, []);
test("legacy homes are free and new lots start with a budget", () => {
  assert.equal(readWallet(undefined, [], true).sandbox, true);
  assert.equal(wallet().sandbox, false);
  assert.equal(wallet().balance, 1000);
  assert.equal(
    readWallet({ balance: -30, ledger: [null, {}, {}] }, []).balance,
    1000,
  );
  assert.equal(readCareer({ job: "other", xp: { edit: -1 } }).job, undefined);
});
test("transactions use instance IDs and reject unaffordable or repeated sales", () => {
  const w = wallet();
  assert.equal(purchase(w, 0, { uid: "x", data: { price: 1001 } }), false);
  assert.equal(w.ledger.length, 0);
  assert.ok(purchase(w, 0, plant));
  assert.equal(w.balance, 955);
  const restored = readWallet(w, [plant]);
  assert.equal(sell(restored, 0, plant), 27);
  assert.equal(sell(restored, 0, plant), 0);
  assert.equal(restored.balance, 982);
});
test("sandbox items have no resale value after reload or mode changes", () => {
  const w = wallet();
  w.sandbox = true;
  purchase(w, 0, plant);
  settle(w, 0, 4);
  const restored = readWallet(w, [plant]);
  restored.sandbox = false;
  assert.equal(sell(restored, 1, plant), 0);
  assert.equal(restored.balance, 1000);
});
test("undo restores both placement credit and funds, redo never double charges", () => {
  const h = history(),
    w = wallet();
  h.begin(snapshot({}, [], [], { wallet: w, placed: 0 }));
  purchase(w, 0, plant);
  h.commit(snapshot({}, [plant], [], { wallet: w, placed: 1 }));
  sell(w, 0, plant);
  h.commit(snapshot({}, [], [], { wallet: w, placed: 1 }));
  assert.equal(h.step(-1).budget.wallet.balance, 955);
  const initial = h.step(-1).budget;
  assert.equal(initial.placed, 0);
  assert.deepEqual(initial.wallet, wallet());
  assert.equal(h.step(1).budget.wallet.resale.p, 27);
  assert.equal(h.step(1).budget.wallet.balance, 982);
});
test("one payout per shift, time boundaries and profession lock", () => {
  const w = wallet(),
    c = readCareer();
  assert.deepEqual([479, 480, 1199, 1200].map(workingHours), [
    false,
    true,
    true,
    false,
  ]);
  chooseJob(c, "garden", 0, 0);
  for (const minute of [400, 480, 1199, 1199, 1200])
    practiceTrade(c, w, 0, minute, "Ada", task);
  assert.equal(w.balance, 1070);
  assert.equal(c.shifts.garden, 1);
  assert.equal(chooseJob(c, "art", 0, 0), false);
  assert.equal(chooseJob(c, "art", 0, 1), true);
  assert.equal(c.xp.garden, 1);
});
test("practice and paid shifts unlock two promotions with bounded history", () => {
  const c = readCareer({ job: "garden" }),
    w = wallet();
  for (let day = 0; day < 34; day++) {
    for (let i = 0; i < 2; i++)
      practiceTrade(c, w, 0, day * 1440 + 500, "Ada", task);
    settle(w, day, 1);
    if (day === 32) assert.equal(level(c, "garden"), 4);
    if (day === 3) assert.equal(rank(c, "garden"), 1);
  }
  assert.equal(rank(c, "garden"), 2);
  assert.equal(level(c, "garden"), 5);
  assert.equal(salary(c, "garden"), 120);
  assert.equal(w.ledger.length, 12);
});
test("household expenses leave a basic route back to work", () => {
  const w = wallet();
  w.balance = 6;
  settle(w, 0, 6);
  assert.equal(w.balance, 45);
  assert.ok(purchase(w, 1, plant));
  assert.equal(w.balance, 0);
});
const solo = () =>
  household(3, { clock: 480, wallet: wallet(), companionSeeded: true }, [
    { name: "Ada", createdAt: 1, agency: "manual", career: { job: "garden" } },
  ]);
function until(h, fn) {
  for (let i = 0; i < 900 && !fn(); i++) h.step(50);
  assert.ok(fn(), fn.toString());
}
test("cancellation pays nothing, a resumed order completes the shift only once", async () => {
  let h = await solo(),
    p = h.people[0];
  assert.equal(h.queueWork(p), undefined);
  h.step(50);
  h.stop(true);
  assert.equal(p.record.career.xp.garden, 0);
  h.queueWork(p);
  until(h, () => p.record.career.xp.garden === 1);
  h.queueWork(p);
  until(h, () => p.pending?.elapsed > 0);
  const s = h.snapshot();
  h = await household(4, s.world, s.characters);
  p = h.people[0];
  until(h, () => h.wallet.balance === 1070);
  assert.equal(p.record.career.shifts.garden, 1);
  assert.ok(h.queueWork(p));
  assert.equal(h.snapshot().world.wallet.ledger.length, 1);
});
test("midnight charges the active home exactly once across a reload", async () => {
  const h = await household(4, { clock: 1439, wallet: wallet() });
  until(h, () => h.clock >= 1440);
  const s = h.snapshot();
  const next = await household(4, s.world, s.characters);
  next.step(50);
  assert.equal(next.wallet.balance, 960);
});
test("daily practice survives reload and respects independent home clocks", () => {
  let c = readCareer();
  const w = wallet();
  for (let i = 0; i < 16; i++) {
    practiceTrade(c, w, 1, 480 + i, "Ada", task);
    c = readCareer(c);
  }
  assert.equal(c.xp.garden, 1);
  practiceTrade(c, w, 2, 480, "Ada", task);
  practiceTrade(c, w, 1, 600, "Ada", task);
  assert.equal(c.xp.garden, 2);
  practiceTrade(c, w, 1, 1440, "Ada", task);
  assert.equal(c.xp.garden, 3);
});

test("legacy XP keeps earned levels and promotions without doubling on reload", () => {
  for (let n=0;n<=16;n++) {
    const c=readCareer({xp:{art:n}, shifts:{art:9}});
    assert.equal(level(c,"art"), 1+Math.floor(n/4));
    assert.equal(rank(c,"art"), n>=12 ? 2 : n>=4 ? 1 : 0);
    assert.deepEqual(readCareer(c),c);
  }
});

test("fictional SL currency preserves old numeric wallets and earned resale", async () => {
  const {CURRENCY_NAME,CURRENCY_CODE,CURRENCY_SYMBOL,START_BALANCE,money}=await import("../src/currency.ts");
  assert.equal(CURRENCY_NAME,"Sude Lirası");
  assert.equal(CURRENCY_CODE,"SL");
  assert.equal(CURRENCY_SYMBOL,"S\u0338");
  assert.equal(money(1000),"1.000 S\u0338");
  assert.equal(START_BALANCE,1000);
  const actual = {uid:"old",data:{id:"bed",name:"Yatak",price:220}};
  const old = readWallet({balance:1200,sandbox:false,resale:{old:240}},[actual]);
  assert.equal(old.balance,1200);
  assert.equal(old.resale.old,240);
  assert.equal(readWallet(old,[actual]).resale.old,240);
  assert.equal(sell(old,1,actual),240);
  assert.equal(purchase(old,1,actual),true);
  assert.equal(old.resale.old,132);
  assert.equal(readWallet(old,[actual]).resale.old,132);
});

test("all catalog prices are integer SL and an empty parcel can buy essentials", async () => {
  const { catalog }=await import("./support/household.mjs");
  const {START_BALANCE,SUPPORT_FLOOR}=await import("../src/currency.ts");
  assert.ok(catalog.every(d=>Number.isSafeInteger(d.price)&&d.price>=0));
  const get=id=>catalog.find(d=>d.id===id).price;
  const essentials=["bed","fridge","toilet","sink","plant","shower"].reduce((sum,id)=>sum+get(id),0);
  assert.ok(START_BALANCE-essentials>=100);
  assert.ok(get("plant")<=SUPPORT_FLOOR);
  assert.ok(get("lavender")<get("bed") && get("piano")>get("guitar"));
});
