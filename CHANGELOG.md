# Changelog

## 1.0.0 — 2026-12-18

- First release: ARA 1713 Powerlifting Meet Planner, family
  17xx Esporte, Jogo & Movimento.
- Attempt selection per lift (squat, bench press, deadlift) by
  strategy — conservative 90/95.5/99%, balanced 91.5/97/101.5%,
  aggressive 93/98.5/103.5% of the training max — rounded to legal
  2.5 kg steps with plate loading per side and a warm-up ramp.
- Floor/secure/planned totals, DOTS score, IPF weight class with
  margin, goal-total check (deadlift third needed) and risk flags.
- CLI: `demo`, `plan <meet.json>`, `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:17130 (`/api/health`, `/api/demo`,
  `POST /api/plan`) and a trilingual platform-card page (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (fictional lifter, 2026-12-18) and chart.
