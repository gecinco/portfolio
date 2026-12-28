import React, { useState } from "react";
import { profile } from "../../data/profile.js";
import { curated } from "../../data/projects.js";
import { useProjects } from "./useProjects.js";
export function Projects({ en }) {
  const { items: projects, state, at, reload } = useProjects(curated);
  const [current, setPage] = useState(0);
  const lang = en ? "en" : "pt";
  const size = 4;
  const count = Math.ceil(projects.length / size);
  const page = Math.min(current, Math.max(0, count - 1));
  const start = page * size;
  const visible = projects.slice(start, start + size);
  const label = en ? "Project pages" : "Páginas de projetos";
  return (
    <section id="projects">
      <div className="projects-heading">
        <h2>{en ? "Personal projects" : "Projetos pessoais"}</h2>
        <nav className="pagination" aria-label={label}>
          <button
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            aria-label={en ? "Previous page" : "Página anterior"}
          >
            ←
          </button>
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              aria-label={(en ? "Page " : "Página ") + (i + 1)}
              aria-current={page === i ? "page" : undefined}
              onClick={() => setPage(i)}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={page >= count - 1}
            onClick={() => setPage(page + 1)}
            aria-label={en ? "Next page" : "Próxima página"}
          >
            →
          </button>
        </nav>
      </div>
      <div className="range" role="status">
        {projects.length ? start + 1 : 0}–{start + visible.length}{" "}
        {en ? "of" : "de"} {projects.length} {en ? "projects" : "projetos"} ·{" "}
        {state === "error"
          ? at
            ? en
              ? "Saved list"
              : "Lista em cache"
            : en
              ? "Offline list"
              : "Lista local"
          : state === "loading"
            ? en
              ? "Updating…"
              : "Atualizando…"
            : "GitHub"}{" "}
        {at &&
          new Date(at).toLocaleString(en ? "en-US" : "pt-BR", {
            dateStyle: "short",
            timeStyle: "short",
          })}{" "}
        <button disabled={state === "loading"} onClick={reload}>
          {en ? "Refresh" : "Atualizar"}
        </button>
      </div>
      {visible.map(({ slug, name, stack, summary, details }) => (
        <article key={slug}>
          <div>
            <h3>
              <a href={profile + "/" + slug}>{name} ↗</a>
            </h3>
            <small>{stack}</small>
          </div>
          <div>
            <p>{summary[lang]}</p>{" "}
            {details && (
              <details>
                <summary>{en ? "Details" : "Detalhes"}</summary>
                <p>{details[lang]}</p>
              </details>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
