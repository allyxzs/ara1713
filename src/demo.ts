// demo.ts — deterministic offline demo: one fictional lifter, fixed date.
import { planMeet } from "./meet.ts";
import type { MeetInput, MeetPlan } from "./meet.ts";

export const DATA_REFERENCIA = "2026-12-18";

export const DEMO_INPUT: MeetInput = {
  name: "Maya Ribeiro (fictional)",
  bodyweightKg: 68.4,
  sex: "female",
  strategy: "balanced",
  goalTotalKg: 470,
  barKg: 20,
  lifts: {
    squat: { trainingMaxKg: 172.5, recentBestKg: 165, confidence: 4 },
    bench: { trainingMaxKg: 92.5, recentBestKg: 87.5, confidence: 3 },
    deadlift: { trainingMaxKg: 202.5, recentBestKg: 195, confidence: 4 },
  },
};

export function executarDemo(): MeetPlan {
  return planMeet(DEMO_INPUT);
}

const LIFT_LABEL: Record<string, string> = {
  squat: "Squat", bench: "Bench press", deadlift: "Deadlift",
};

export function relatorioDemo(p: MeetPlan = executarDemo(), titulo = "demo (fictional lifter)"): string {
  const t = p.totals;
  const lines = [
    `ARA 1713 Powerlifting Meet Planner — ${titulo} (${DATA_REFERENCIA})`,
    `${p.name} · ${p.bodyweightKg} kg · class ${p.weightClass}` +
      (p.marginToClassLimitKg !== null ? ` (${p.marginToClassLimitKg} kg under the limit)` : "") +
      ` · ${p.strategy} card · ${p.barKg} kg bar`,
    "",
    "Platform attempt cards (kg · % of training max · plates per side):",
  ];
  for (const l of p.lifts) {
    lines.push(`  ${LIFT_LABEL[l.lift]} — training max ${l.trainingMaxKg} kg` +
      (l.recentBestKg ? `, recent best ${l.recentBestKg} kg` : ""));
    for (const a of l.attempts) {
      lines.push(`    ${a.n} ${a.role.padEnd(6)} ${String(a.kg).padStart(6)} kg  ${String(a.pctOfTrainingMax).padStart(6)}%` +
        (a.jumpKg !== null ? `  (+${a.jumpKg})` : "       ") +
        `  plates/side: ${a.platesPerSide.join(" + ") || "bar only"}`);
    }
    lines.push(`    warm-up: ${l.warmups.map((w) => `${w.kg}×${w.reps}`).join(" · ")}`);
    if (l.flags.length) lines.push(`    flags: ${l.flags.join(", ")}`);
  }
  lines.push(
    "",
    `Totals: floor (openers) ${t.floorKg} kg / DOTS ${t.floorDots} · ` +
      `secure (seconds) ${t.secureKg} kg / DOTS ${t.secureDots} · ` +
      `planned (thirds) ${t.plannedKg} kg / DOTS ${t.plannedDots} (${t.plannedRatioToBodyweight}× bodyweight)`,
  );
  if (p.goal) {
    lines.push(`Goal ${p.goal.goalTotalKg} kg: gap ${p.goal.gapKg >= 0 ? "+" : ""}${p.goal.gapKg} kg, ` +
      `needs a ${p.goal.neededDeadliftThirdKg} kg deadlift third — ${p.goal.status}`);
  }
  lines.push(
    `Flags: ${p.flags.length ? p.flags.join(", ") : "none"}`,
    `Recommendations: ${p.recommendations.join(", ")}`,
    "Note: attempt selection from numbers you supply — it does not",
    "replace a coach, a federation rulebook or medical advice.",
  );
  return lines.join("\n") + "\n";
}
