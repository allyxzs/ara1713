import { test } from "node:test";
import assert from "node:assert/strict";
import { planMeet, platesPerSide, dots, weightClass, ErroMeet } from "../src/meet.ts";
import { executarDemo, DEMO_INPUT } from "../src/demo.ts";

test("demo card: exact attempts, totals, class and goal", () => {
  const p = executarDemo();
  assert.deepEqual(p.lifts.map((l) => l.attempts.map((a) => a.kg)),
    [[157.5, 167.5, 175], [85, 90, 95], [185, 197.5, 205]]);
  assert.equal(p.totals.floorKg, 427.5);
  assert.equal(p.totals.secureKg, 455);
  assert.equal(p.totals.plannedKg, 475);
  assert.equal(p.weightClass, "69");
  assert.equal(p.marginToClassLimitKg, 0.6);
  assert.equal(p.goal?.status, "covered");
  assert.equal(p.goal?.neededDeadliftThirdKg, 200);
  assert.deepEqual(p.flags, []);
});

test("attempts are legal: 2.5 kg steps, strictly increasing by >= 2.5", () => {
  for (const strategy of ["conservative", "balanced", "aggressive"] as const) {
    const p = planMeet({ ...DEMO_INPUT, strategy });
    for (const l of p.lifts) {
      const kgs = l.attempts.map((a) => a.kg);
      for (const kg of kgs) assert.equal(kg % 2.5, 0, `${kg} not a 2.5 step`);
      assert.ok(kgs[1] >= kgs[0] + 2.5 && kgs[2] >= kgs[1] + 2.5);
    }
  }
});

test("strategies order the card: conservative < balanced < aggressive thirds", () => {
  const total = (s: string) => planMeet({ ...DEMO_INPUT, strategy: s as never }).totals.plannedKg;
  assert.ok(total("conservative") < total("balanced"));
  assert.ok(total("balanced") < total("aggressive"));
});

test("plate loading sums back to the attempt load", () => {
  for (const kg of [20, 60, 85, 157.5, 197.5, 205, 320]) {
    const plates = platesPerSide(kg, 20);
    assert.equal(20 + 2 * plates.reduce((s, x) => s + x, 0), kg);
  }
  assert.deepEqual(platesPerSide(20, 20), []);
  assert.deepEqual(platesPerSide(100, 20), [25, 15]);
  assert.throws(() => platesPerSide(15, 20), ErroMeet);
});

test("DOTS: known ballparks and monotonic in total", () => {
  // 500 kg at 83 kg male is roughly a 340 DOTS lifter.
  const d = dots(500, 83, "male");
  assert.ok(d > 330 && d < 350, `dots=${d}`);
  assert.ok(dots(600, 83, "male") > d);
  assert.ok(dots(475, 68.4, "female") > 480 && dots(475, 68.4, "female") < 495);
  // bodyweight clamp: absurd bodyweight does not explode the score
  assert.equal(dots(500, 300, "male"), dots(500, 210, "male"));
});

test("IPF weight classes and margins", () => {
  assert.deepEqual(weightClass(82.1, "male"), { label: "83", limitKg: 83, marginKg: 0.9 });
  assert.equal(weightClass(83, "male").label, "83");
  assert.equal(weightClass(83.01, "male").label, "93");
  assert.equal(weightClass(130, "male").label, "120+");
  assert.equal(weightClass(68.4, "female").label, "69");
  assert.equal(weightClass(90, "female").label, "84+");
});

test("warm-up ramp stays below the opener and increases", () => {
  const p = executarDemo();
  for (const l of p.lifts) {
    const kgs = l.warmups.map((w) => w.kg);
    assert.equal(kgs[0], 20);
    assert.ok(kgs.every((kg) => kg < l.attempts[0].kg));
    assert.deepEqual(kgs, [...kgs].sort((a, b) => a - b));
  }
});

test("risk flags: heavy opener, opener above recent best, tight class", () => {
  const p = planMeet({
    name: "Risky", bodyweightKg: 82.9, sex: "male", strategy: "aggressive",
    lifts: {
      squat: { trainingMaxKg: 200, recentBestKg: 180, openerKg: 190 },
      bench: 120, deadlift: 240,
    },
  });
  assert.ok(p.flags.includes("opener-heavy"));
  assert.ok(p.flags.includes("opener-above-recent-best"));
  assert.ok(p.flags.includes("tight-weight-class"));
  assert.ok(p.recommendations.includes("lower-opener"));
  assert.ok(p.recommendations.includes("watch-weigh-in"));
});

test("goal math: stretch and out-of-reach statuses", () => {
  const stretch = planMeet({ ...DEMO_INPUT, goalTotalKg: 482.5 });
  assert.equal(stretch.goal?.status, "stretch");
  const far = planMeet({ ...DEMO_INPUT, goalTotalKg: 560 });
  assert.equal(far.goal?.status, "out-of-reach");
  assert.ok(far.flags.includes("goal-out-of-reach"));
});

test("shorthand numeric lifts and custom opener are honoured", () => {
  const p = planMeet({
    bodyweightKg: 74, sex: "male",
    lifts: { squat: { trainingMaxKg: 180, openerKg: 160 }, bench: 110, deadlift: 220 },
  });
  assert.equal(p.lifts[0].attempts[0].kg, 160);
  assert.ok(p.lifts[0].attempts[1].kg >= 162.5);
  assert.equal(p.name, "Lifter");
});

test("validation rejects nonsense", () => {
  assert.throws(() => planMeet(null), ErroMeet);
  assert.throws(() => planMeet({ bodyweightKg: 10, lifts: { squat: 1, bench: 1, deadlift: 1 } }), ErroMeet);
  assert.throws(() => planMeet({ bodyweightKg: 80, sex: "x", lifts: { squat: 100, bench: 80, deadlift: 140 } }), ErroMeet);
  assert.throws(() => planMeet({ bodyweightKg: 80, strategy: "yolo", lifts: { squat: 100, bench: 80, deadlift: 140 } }), ErroMeet);
  assert.throws(() => planMeet({ bodyweightKg: 80, lifts: { squat: 100, bench: 80 } }), ErroMeet);
  assert.throws(() => planMeet({ bodyweightKg: 80, lifts: { squat: 100, bench: 80, deadlift: 9999 } }), ErroMeet);
});
