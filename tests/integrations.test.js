import assert from "node:assert/strict";
import {
  loadRepos,
  merge,
  saveCache,
  readCache,
} from "../src/services/github.js";
import { search, compare, investigate } from "../src/features/ai/lab.js";
const repo = { name: "demo", private: false, owner: { login: "gecinco" } };
const first = Array.from({ length: 100 }, (_, i) => ({
  ...repo,
  name: "r" + i,
}));
const second = [
  repo,
  first[0],
  ...[
    { name: "gecinco" },
    { name: "venue-rag" },
    { name: "portfolio" },
    { archived: true },
    { fork: true },
    { private: true },
    { owner: { login: "other" } },
  ].map((r, i) => ({ ...repo, name: "hidden" + i, ...r })),
];
let calls = 0;
const result = await loadRepos(async (url) => {
  assert.equal(new URL(url).searchParams.get("page"), String(++calls));
  return { ok: true, json: async () => (calls === 1 ? first : second) };
});
assert.equal(result.length, 101);
assert.equal(calls, 2);
assert.equal(
  merge(result, [{ slug: "demo", name: "Custom" }]).at(-1).name,
  "Custom",
);
await assert.rejects(loadRepos(async () => ({ ok: false, status: 403 })));
assert.equal(readCache(), null);
const memory = new Map();
globalThis.localStorage = {
  setItem: (k, v) => memory.set(k, v),
  getItem: (k) => memory.get(k),
};
saveCache({ at: 100, items: result });
assert.deepEqual(readCache().items, JSON.parse(JSON.stringify(result)));
assert.equal(search("Até quando posso pedir reembolso?")[0].title, "Reembolso");
assert.equal(search("Where is parking?")[0].title, "Estacionamento");
assert.equal(search("Qual é a senha do Wi-Fi?").length, 0);
assert.equal(investigate("EV-101").trace.length, 2);
assert.equal(investigate("EV-102").trace.length, 1);
assert.equal(investigate("EV-103").trace.at(-1).result, "entregue");
assert.equal(investigate("Cancele EV-101").trace.length, 0);
assert.equal(investigate("EV-101 EV-103").trace.length, 0);
const { rows } = compare("Senha e reembolso");
assert.equal(rows.length, 12);
assert.equal(rows.filter((r) => r.A === r.expected).length, 8);
assert.equal(rows.filter((r) => r.B === r.expected).length, 12);
console.log("GitHub and interactive lab checks passed");
