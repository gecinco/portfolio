import React, { useId, useState } from "react";
import { classify } from "./model.js";
const examples = [
  [
    "Fui cobrado duas vezes. Quero o reembolso do pagamento.",
    "I was charged twice and need a refund.",
  ],
  [
    "Minha conta está bloqueada. Esqueci a senha.",
    "I need to reset my password. My account is locked.",
  ],
  [
    "O vídeo da transmissão está travando.",
    "The video stream keeps buffering.",
  ],
  [
    "Não recebi a confirmação da inscrição.",
    "Where is my registration confirmation?",
  ],
];
const labels = {
  Billing: "Cobrança",
  Access: "Acesso",
  Streaming: "Transmissão",
  Registration: "Inscrição",
  "Human review": "Revisão humana",
};

export function TicketLab({ en }) {
  const [example, setExample] = useState(0);
  const [draft, setDraft] = useState(null);
  const id = useId();
  const value = draft ?? examples[example][Number(en)];
  const { team, ranking } = classify(value);
  const matched = ranking.flatMap((r) => r.matches);
  function next() {
    setExample((example + 1) % examples.length);
    setDraft(null);
  }
  return (
    <aside aria-labelledby={id}>
      <h2 id={id}>Ticket Lab</h2>
      <label htmlFor={id + "-text"}>
        {en
          ? "Write a support request and see where it goes."
          : "Escreva uma mensagem e veja qual equipe receberia o chamado."}
      </label>
      <textarea
        id={id + "-text"}
        maxLength={500}
        rows={3}
        spellCheck={false}
        value={value}
        onChange={(e) => setDraft(e.target.value)}
      />
      <div aria-live="polite" className="result">
        <div>
          {en ? "Team" : "Equipe"}
          <strong>{en ? team : labels[team]}</strong>
        </div>
        <p>
          {team === "Human review"
            ? en
              ? "Too little evidence or a close call."
              : "Poucas pistas ou mais de uma equipe possível."
            : (en ? "Matched words: " : "Palavras encontradas: ") +
              matched.join(", ")}
        </p>
      </div>
      <div className="actions">
        <button onClick={next}>
          {en ? "Another example" : "Outro exemplo"} →
        </button>
        <button onClick={() => setDraft("")}>{en ? "Clear" : "Limpar"}</button>
      </div>
      <details>
        <summary>{en ? "How it works" : "Como funciona"}</summary>
        <p>
          {en
            ? "I used TF-IDF to compare your message with 16 examples in Portuguese and English. Close calls go to a person. The scores measure similarity, not probability. Everything runs in your browser."
            : "Usei TF-IDF para comparar sua mensagem com 16 exemplos em português e inglês. Na dúvida, o chamado vai para uma pessoa. Os valores medem semelhança, não probabilidade. Tudo roda no navegador."}
        </p>
        {ranking.map((r) => (
          <div className="score" key={r.team}>
            {en ? r.team : labels[r.team]}
            <span>{r.score.toFixed(2)}</span>
          </div>
        ))}
      </details>
    </aside>
  );
}
