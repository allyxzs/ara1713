import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1713", porta: 17130 });
});

test("GET /api/demo returns the fictional meet plan", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.totals.plannedKg, 475);
  assert.equal(d.lifts.length, 3);
  assert.equal(d.weightClass, "69");
});

test("POST /api/plan builds a card for the user lifter", async () => {
  const r = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "Test", bodyweightKg: 93, sex: "male", strategy: "conservative",
      lifts: { squat: 240, bench: 160, deadlift: 280 },
    }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.weightClass, "93");
  assert.ok(d.totals.plannedKg > d.totals.floorKg);
  assert.ok(d.totals.plannedDots > 0);
});

test("POST /api/plan rejects invalid JSON and invalid lifters", async () => {
  const bad = await fetch(`${baseUrl}/api/plan`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ bodyweightKg: -1, lifts: {} }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual platform page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1713"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
