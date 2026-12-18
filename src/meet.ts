// meet.ts — core of ARA 1713 Powerlifting Meet Planner.
//
// Turns a lifter's training maxes into a meet-day attempt card:
// opener / second / third per lift (squat, bench press, deadlift)
// chosen by strategy, rounded to legal 2.5 kg steps, with plate
// loading per side, a warm-up ramp, floor/secure/planned totals,
// DOTS score, IPF weight class and risk flags. Everything is
// computed locally from numbers the lifter supplies; it coaches
// nobody and replaces no federation rulebook.

export class ErroMeet extends Error {}

export type Sex = "male" | "female";
export type Strategy = "conservative" | "balanced" | "aggressive";
export type LiftKey = "squat" | "bench" | "deadlift";

export interface LiftInput {
  trainingMaxKg: number;
  recentBestKg?: number;
  openerKg?: number;
  confidence?: number; // 1..5, default 3
}

export interface MeetInput {
  name?: string;
  bodyweightKg: number;
  sex?: Sex;
  strategy?: Strategy;
  goalTotalKg?: number;
  barKg?: number; // 20 (IPF) or 15
  lifts: Record<LiftKey, LiftInput | number>;
}

export interface Attempt {
  n: 1 | 2 | 3;
  role: "opener" | "second" | "third";
  kg: number;
  pctOfTrainingMax: number;
  jumpKg: number | null;
  platesPerSide: number[];
}

export interface WarmupSet { kg: number; reps: number; pctOfOpener: number }

export interface LiftPlan {
  lift: LiftKey;
  trainingMaxKg: number;
  recentBestKg: number | null;
  attempts: Attempt[];
  warmups: WarmupSet[];
  flags: string[];
}

export interface MeetPlan {
  name: string;
  bodyweightKg: number;
  sex: Sex;
  strategy: Strategy;
  barKg: number;
  weightClass: string;
  classLimitKg: number | null;
  marginToClassLimitKg: number | null;
  lifts: LiftPlan[];
  totals: {
    floorKg: number;    // all openers
    secureKg: number;   // all seconds
    plannedKg: number;  // all thirds
    floorDots: number;
    secureDots: number;
    plannedDots: number;
    plannedRatioToBodyweight: number;
  };
  goal: {
    goalTotalKg: number;
    gapKg: number; // planned - goal
    neededDeadliftThirdKg: number;
    status: "covered" | "stretch" | "out-of-reach";
  } | null;
  flags: string[];
  recommendations: string[];
}

const LIFTS: LiftKey[] = ["squat", "bench", "deadlift"];

// Attempt percentages of training max, by strategy.
export const STRATEGY_PCT: Record<Strategy, [number, number, number]> = {
  conservative: [0.90, 0.955, 0.99],
  balanced: [0.915, 0.97, 1.015],
  aggressive: [0.93, 0.985, 1.035],
};

const PLATES = [25, 20, 15, 10, 5, 2.5, 1.25, 0.5];
const CLASSES: Record<Sex, number[]> = {
  male: [53, 59, 66, 74, 83, 93, 105, 120],
  female: [43, 47, 52, 57, 63, 69, 76, 84],
};

const r2 = (v: number) => Math.round(v * 100) / 100;
export const roundStep = (kg: number, step = 2.5) => Math.round(kg / step) * step;

function num(v: unknown, field: string, min: number, max: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw new ErroMeet(`${field} must be a number between ${min} and ${max}`);
  return v;
}

/** Plates to load on ONE side of the bar for a total load. */
export function platesPerSide(totalKg: number, barKg = 20): number[] {
  if (totalKg < barKg) throw new ErroMeet(`load ${totalKg} kg is below the ${barKg} kg bar`);
  let rest = Math.round(((totalKg - barKg) / 2) * 100) / 100;
  const out: number[] = [];
  for (const p of PLATES) {
    while (rest >= p - 1e-9) { out.push(p); rest = Math.round((rest - p) * 100) / 100; }
  }
  if (rest > 0.001) throw new ErroMeet(`cannot load ${totalKg} kg exactly with standard plates`);
  return out;
}

/**
 * DOTS score (the coefficient used by IPF-affiliated federations):
 *   dots = total * 500 / (a·bw⁴ + b·bw³ + c·bw² + d·bw + e)
 * Bodyweight is clamped to the published valid range per sex.
 */
export function dots(totalKg: number, bodyweightKg: number, sex: Sex): number {
  const bw = sex === "male"
    ? Math.min(210, Math.max(40, bodyweightKg))
    : Math.min(150, Math.max(40, bodyweightKg));
  const [a, b, c, d, e] = sex === "male"
    ? [-0.0000010930, 0.0007391293, -0.1918759221, 24.0900756, -307.75076]
    : [-0.0000010706, 0.0005158568, -0.1126655495, 13.6175032, -57.96288];
  const denom = a * bw ** 4 + b * bw ** 3 + c * bw ** 2 + d * bw + e;
  return r2((totalKg * 500) / denom);
}

export function weightClass(bodyweightKg: number, sex: Sex):
  { label: string; limitKg: number | null; marginKg: number | null } {
  for (const limit of CLASSES[sex]) {
    if (bodyweightKg <= limit)
      return { label: `${limit}`, limitKg: limit, marginKg: r2(limit - bodyweightKg) };
  }
  const top = CLASSES[sex][CLASSES[sex].length - 1];
  return { label: `${top}+`, limitKg: null, marginKg: null };
}

function warmups(openerKg: number, barKg: number): WarmupSet[] {
  const ramp: Array<[number, number]> = [
    [0, 5], [0.45, 5], [0.60, 3], [0.72, 2], [0.82, 1], [0.90, 1],
  ];
  const out: WarmupSet[] = [];
  for (const [pct, reps] of ramp) {
    const kg = pct === 0 ? barKg : Math.max(barKg, roundStep(openerKg * pct));
    if (kg >= openerKg) continue;
    if (out.length && out[out.length - 1].kg >= kg) continue;
    out.push({ kg, reps, pctOfOpener: r2((kg / openerKg) * 100) });
  }
  return out;
}

function planLift(key: LiftKey, raw: LiftInput | number, strategy: Strategy, barKg: number): LiftPlan {
  const input: LiftInput = typeof raw === "number" ? { trainingMaxKg: raw } : raw;
  if (!input || typeof input !== "object") throw new ErroMeet(`lifts.${key} is required`);
  const tm = num(input.trainingMaxKg, `lifts.${key}.trainingMaxKg`, barKg, 600);
  const recent = input.recentBestKg === undefined ? null
    : num(input.recentBestKg, `lifts.${key}.recentBestKg`, barKg, 600);
  const confidence = input.confidence === undefined ? 3
    : num(input.confidence, `lifts.${key}.confidence`, 1, 5);
  const shift = (confidence - 3) * 0.003;
  const pcts = STRATEGY_PCT[strategy].map((p) => p + shift);

  let kilos = pcts.map((p) => Math.max(barKg, roundStep(tm * p)));
  if (input.openerKg !== undefined) {
    kilos[0] = Math.max(barKg, roundStep(num(input.openerKg, `lifts.${key}.openerKg`, barKg, 600)));
  }
  // Legal cards only go up: each attempt at least +2.5 kg on the last.
  for (let i = 1; i < 3; i++) kilos[i] = Math.max(kilos[i], kilos[i - 1] + 2.5);

  const roles = ["opener", "second", "third"] as const;
  const attempts: Attempt[] = kilos.map((kg, i) => ({
    n: (i + 1) as 1 | 2 | 3,
    role: roles[i],
    kg,
    pctOfTrainingMax: r2((kg / tm) * 100),
    jumpKg: i === 0 ? null : r2(kg - kilos[i - 1]),
    platesPerSide: platesPerSide(kg, barKg),
  }));

  const flags: string[] = [];
  if (attempts[0].pctOfTrainingMax > 93.5) flags.push("opener-heavy");
  if (recent !== null && attempts[0].kg > recent) flags.push("opener-above-recent-best");
  if (attempts.some((a) => a.jumpKg !== null && a.jumpKg > tm * 0.08)) flags.push("large-jump");
  if (attempts[2].pctOfTrainingMax > 104) flags.push("stretch-third");
  if (attempts[2].pctOfTrainingMax < 98) flags.push("leaving-kilos");

  return { lift: key, trainingMaxKg: tm, recentBestKg: recent, attempts, warmups: warmups(kilos[0], barKg), flags };
}

export function planMeet(raw: unknown): MeetPlan {
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    throw new ErroMeet("input must be a JSON object describing the lifter");
  const input = raw as MeetInput;
  const name = typeof input.name === "string" && input.name.trim() ? input.name.trim().slice(0, 60) : "Lifter";
  const bodyweightKg = num(input.bodyweightKg, "bodyweightKg", 30, 300);
  const sex: Sex = input.sex === undefined ? "male" : input.sex;
  if (sex !== "male" && sex !== "female") throw new ErroMeet('sex must be "male" or "female"');
  const strategy: Strategy = input.strategy === undefined ? "balanced" : input.strategy;
  if (!(strategy in STRATEGY_PCT))
    throw new ErroMeet('strategy must be "conservative", "balanced" or "aggressive"');
  const barKg = input.barKg === undefined ? 20 : num(input.barKg, "barKg", 10, 25);
  if (!input.lifts || typeof input.lifts !== "object")
    throw new ErroMeet("lifts is required: {squat, bench, deadlift}");

  const lifts = LIFTS.map((k) => planLift(k, input.lifts[k], strategy, barKg));
  const sumAt = (i: number) => r2(lifts.reduce((s, l) => s + l.attempts[i].kg, 0));
  const floorKg = sumAt(0), secureKg = sumAt(1), plannedKg = sumAt(2);
  const cls = weightClass(bodyweightKg, sex);

  let goal: MeetPlan["goal"] = null;
  if (input.goalTotalKg !== undefined) {
    const goalTotalKg = num(input.goalTotalKg, "goalTotalKg", 60, 1500);
    const needed = r2(goalTotalKg - lifts[0].attempts[2].kg - lifts[1].attempts[2].kg);
    const dlThird = lifts[2].attempts[2].kg;
    goal = {
      goalTotalKg,
      gapKg: r2(plannedKg - goalTotalKg),
      neededDeadliftThirdKg: needed,
      status: needed <= dlThird ? "covered" : needed <= lifts[2].trainingMaxKg * 1.05 ? "stretch" : "out-of-reach",
    };
  }

  const flags = [...new Set(lifts.flatMap((l) => l.flags))];
  if (cls.marginKg !== null && cls.marginKg < 0.5) flags.push("tight-weight-class");
  if (goal && goal.status === "out-of-reach") flags.push("goal-out-of-reach");

  const recommendations: string[] = [];
  if (flags.includes("opener-heavy") || flags.includes("opener-above-recent-best"))
    recommendations.push("lower-opener");
  if (flags.includes("large-jump")) recommendations.push("smaller-jumps");
  if (flags.includes("stretch-third")) recommendations.push("third-is-a-reach");
  if (flags.includes("leaving-kilos")) recommendations.push("room-to-push-third");
  if (flags.includes("tight-weight-class")) recommendations.push("watch-weigh-in");
  if (goal?.status === "stretch") recommendations.push("goal-needs-deadlift-pr");
  if (goal?.status === "covered") recommendations.push("goal-covered-by-card");
  if (!recommendations.length) recommendations.push("card-looks-sound");

  return {
    name, bodyweightKg, sex, strategy, barKg,
    weightClass: cls.label, classLimitKg: cls.limitKg, marginToClassLimitKg: cls.marginKg,
    lifts,
    totals: {
      floorKg, secureKg, plannedKg,
      floorDots: dots(floorKg, bodyweightKg, sex),
      secureDots: dots(secureKg, bodyweightKg, sex),
      plannedDots: dots(plannedKg, bodyweightKg, sex),
      plannedRatioToBodyweight: r2(plannedKg / bodyweightKg),
    },
    goal, flags, recommendations,
  };
}
