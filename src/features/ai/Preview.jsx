import React, { useState, useEffect, useRef } from "react";
import { search, compare, investigate, manual } from "./lab.js";
const examples = [
  [
    [
      "Até quando posso pedir reembolso?",
      "Qual é a senha do Wi-Fi?",
      "Onde fica o estacionamento?",
    ],
    [
      "When can I request a refund?",
      "What is the Wi-Fi password?",
      "Where is parking?",
    ],
  ],
  [
    [
      "Por que o ingresso EV-101 não chegou?",
      "Verifique EV-102",
      "Consulte EV-103",
      "Cancele EV-101",
    ],
    [
      "Where is my ticket EV-101?",
      "Check EV-102",
      "Check EV-103",
      "Cancel EV-101",
    ],
  ],
  [
    ["Senha e reembolso", "Não recebi a nota fiscal", "O áudio está mudo"],
    ["Password and refund", "I need my invoice", "No audio"],
  ],
];
const localServer =
  location.origin === "http://127.0.0.1:8050" &&
  document.querySelector('meta[name="local-demo"]') !== null;

export function Preview({ index, en, slug }) {
  const tr = (a, b) => (en ? b : a);
  const list = examples[index][Number(en)];
  const [text, edit] = useState(list[0]);
  const [live, setLive] = useState(false);
  const [response, setResponse] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const request = useRef(null);
  useEffect(() => () => request.current?.abort(), []);
  function change(s) {
    edit(s);
    setResponse(null);
    setError("");
  }
  async function ask() {
    setPending(true);
    setError("");
    setResponse(null);
    request.current = new AbortController();
    try {
      const res = await fetch("/run/" + slug, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: request.current.signal,
      });
      const result = await res.json();
      if (!res.ok) throw Error(result.error || "Ollama");
      setResponse(result);
    } catch (e) {
      setError(String(e.message));
    } finally {
      setPending(false);
    }
  }
  const hits = live
    ? response?.sources?.map((h) => ({
        title: h.source,
        body: h.text,
        score: h.bm25,
      })) || []
    : index === 0
      ? search(text)
      : [];
  const result = live
    ? response
    : index === 1
      ? investigate(text, en)
      : index === 2
        ? compare(text, en)
        : null;
  const rows = result?.rows || result?.cases;
  const prompts = [
    tr(
      "Consulte o manual de um evento fictício.",
      "Search a fictional event guide in Portuguese.",
    ),
    tr(
      "Investigue os pedidos EV-101, EV-102 e EV-103.",
      "Investigate orders EV-101, EV-102 and EV-103.",
    ),
    tr(
      "Compare duas estratégias de triagem de chamados.",
      "Compare two support routing strategies.",
    ),
  ];
  return (
    <div className="preview">
      <label htmlFor="question">{prompts[index]}</label>
      <textarea
        id="question"
        rows="2"
        maxLength={600}
        value={text}
        disabled={pending}
        onChange={(e) => change(e.target.value)}
      />
      <div className="samples">
        {list.map((example, n) => (
          <button
            key={n}
            disabled={pending}
            aria-pressed={text === example}
            onClick={() => change(example)}
          >
            {
              [
                [
                  tr("Reembolso", "Refund"),
                  "Wi-Fi",
                  tr("Estacionamento", "Parking"),
                ],
                ["EV-101", "EV-102", "EV-103", tr("Cancelar", "Cancel")],
                [
                  tr("Misto", "Mixed"),
                  tr("Nota fiscal", "Invoice"),
                  tr("Áudio", "Audio"),
                ],
              ][index][n]
            }
          </button>
        ))}
      </div>
      {localServer && (
        <label className="mode">
          <input
            type="checkbox"
            disabled={pending}
            checked={live}
            onChange={() => {
              change(list[0]);
              setLive(!live);
            }}
          />{" "}
          Ollama · {tr("modelo local", "local model")}
        </label>
      )}
      {live && (
        <button
          className="execute"
          disabled={pending || !text.trim()}
          onClick={ask}
        >
          {pending
            ? tr("Processando…", "Running…")
            : index === 2
              ? tr("Comparar · 26 chamadas", "Compare · 26 calls")
              : tr("Executar", "Run")}
        </button>
      )}
      <div className="feedback" aria-live="polite">
        {error && <p>{error}</p>}
        {result?.answer && <strong>{result.answer}</strong>}
        {result?.quote && (
          <p>
            “{result.quote}” · {result.citation}
          </p>
        )}
        {index === 0 &&
          (!live || response) &&
          (!hits.length && !live ? (
            <p>
              {tr(
                "Não encontrei essa informação no manual.",
                "No matching section in the guide.",
              )}
            </p>
          ) : (
            hits.map((h, i) => (
              <div key={h.title}>
                {i === 0 ? (
                  <>
                    <strong>{h.title}</strong>
                    <p>{h.body}</p>
                  </>
                ) : (
                  <details>
                    <summary>{h.title}</summary>
                    <p>{h.body}</p>
                  </details>
                )}
                <small>BM25 · {h.score.toFixed(2)}</small>
              </div>
            ))
          ))}
        {result?.trace?.map((r) => (
          <p key={r.tool}>
            <code>
              {r.tool}({r.order})
            </code>{" "}
            → {r.result}
          </p>
        ))}
        {rows && (
          <>
            <p>
              {["A", "B"]
                .map(
                  (k) =>
                    k +
                    " · " +
                    rows.filter((r) => r[k] === r.expected).length +
                    "/" +
                    rows.length,
                )
                .join("　")}{" "}
              {tr("acertos na base fixa", "correct on fixed set")}
            </p>
            <details>
              <summary>
                {tr("Conferir os 12 casos", "See the 12 cases")}
              </summary>
              {rows.map((r) => (
                <p key={r.text}>
                  {r.text}
                  <br />
                  <small>
                    {tr("Esperado", "Expected")}: {r.expected} · A: {r.A} · B:{" "}
                    {r.B}
                  </small>
                </p>
              ))}
            </details>
          </>
        )}
      </div>
      <p className="method">
        {live
          ? tr(
              "Ollama local · base em português",
              "Local Ollama · Portuguese dataset",
            )
          : [
              tr(
                "Busca BM25 sem LLM. O trecho é do manual.",
                "BM25 search, no LLM. Verbatim source excerpt.",
              ),
              tr(
                "Simulação sem LLM · consultas fictícias, somente leitura.",
                "No LLM · simulated read-only tool calls.",
              ),
              tr(
                "Sem LLM. A usa palavras-chave. B amplia o vocabulário e encaminha casos mistos para revisão.",
                "No LLM. B adds keywords to A and sends mixed requests for review.",
              ),
            ][index]}
      </p>
      {index === 0 && (
        <details>
          <summary>{tr("Ler o manual", "Read the guide")}</summary>
          {manual.map(([title, s]) => (
            <p key={title}>
              <b>{title}</b> · {s}
            </p>
          ))}
        </details>
      )}
    </div>
  );
}
