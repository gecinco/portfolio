import React, { useState } from "react";
import { Preview } from "./Preview.jsx";
const names = ["Venue RAG", "Ops Agent", "Prompt Bench"];
const slugs = ["venue-rag", "ops-agent", "prompt-bench"];
export function Featured({ en }) {
  const [active, set] = useState(0);
  return (
    <aside id="labs">
      <h2>{en ? "AI projects" : "Projetos de IA"}</h2>
      <div className="choices">
        {names.map((n, i) => (
          <button key={n} aria-pressed={active === i} onClick={() => set(i)}>
            {n}
          </button>
        ))}
      </div>
      <a
        className="source"
        href={"https://github.com/gecinco/" + slugs[active]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {en ? "View source" : "Ver código"} ↗
      </a>
      <Preview
        slug={slugs[active]}
        key={active + String(en)}
        en={en}
        index={active}
      />
    </aside>
  );
}
