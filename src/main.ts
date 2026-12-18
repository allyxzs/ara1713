// main.ts — CLI of ARA 1713 Powerlifting Meet Planner.
//
//   bin/ara1713 demo [--json]
//   bin/ara1713 plan exemplo/meet.json [--json]
//   bin/ara1713 grafico [file.svg]
//   bin/ara1713 serve [--porta 17130]
//   bin/ara1713 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { planMeet, ErroMeet } from "./meet.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1713 · Powerlifting Meet Planner ${VERSAO}
Attempt selection and total planner — local and private.

Give it a lifter (bodyweight, sex, strategy, goal total and the
training max for squat / bench press / deadlift) and it builds the
platform attempt card: opener, second and third per lift in legal
2.5 kg steps, plates per side, warm-up ramp, floor/secure/planned
totals, DOTS score, IPF weight class and risk flags.

Usage:
  ./bin/ara1713 demo                       offline demo (fictional lifter)
  ./bin/ara1713 demo --json                the same demo as JSON
  ./bin/ara1713 plan exemplo/meet.json     plan a meet from a JSON file
  ./bin/ara1713 plan file.json --json      full plan as JSON
  ./bin/ara1713 grafico                    print assets/grafico.svg
  ./bin/ara1713 grafico out.svg            write the chart to out.svg
  ./bin/ara1713 serve                      platform page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1713 --version                  version
  ./bin/ara1713 help                       this help

Input JSON: {"name":"...","bodyweightKg":68.4,"sex":"female",
"strategy":"balanced","goalTotalKg":470,"barKg":20,
"lifts":{"squat":172.5,"bench":92.5,"deadlift":202.5}}
Each lift may also be an object: {"trainingMaxKg":172.5,
"recentBestKg":165,"openerKg":157.5,"confidence":4}.
Strategies: conservative (90/95.5/99%), balanced (91.5/97/101.5%),
aggressive (93/98.5/103.5%) of the training max.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1713 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "plan" || cmd === "planejar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroMeet("usage: ara1713 plan <meet.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroMeet(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = planMeet(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(plano, null, 2)
        : relatorioDemo(plano, `plan from ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroMeet("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
