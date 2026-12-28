import assert from "node:assert/strict";
import { classify } from "../src/features/tickets/model.js";
const cases = [
  ["refund payment", "Billing"],
  ["preciso do reembolso da cobrança", "Billing"],
  ["reset my password", "Access"],
  ["Minha conta está bloqueada", "Access"],
  ["frozen video", "Streaming"],
  ["transmissão travando", "Streaming"],
  ["registration confirmation", "Registration"],
  ["confirmação da inscrição", "Registration"],
  ["login senha refund payment", "Human review"],
  ["", "Human review"],
  ["unknown topic", "Human review"],
  ["login", "Human review"],
];
for (const [text, label] of cases) {
  const prediction = classify(text);
  assert.equal(prediction.team, label, text);
  assert.ok(prediction.ranking.every((x) => x.score >= 0 && x.score <= 1));
}
console.log(cases.length + " smoke tests passed");
