import React, { useEffect, useState } from "react";
import { profile, linkedin } from "./data/profile.js";
import { Featured } from "./features/ai/Featured.jsx";
import { TicketLab } from "./features/tickets/TicketLab.jsx";
import { Projects } from "./features/projects/Projects.jsx";
export function App() {
  const [en, setEnglish] = useState(false);
  const title = en
    ? "Full Stack Developer & AI Engineer"
    : "Desenvolvedor Full Stack & Engenheiro de IA";
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "pt-BR";
    document.title = "Gabriel de Oliveira · " + title;
  }, [en, title]);
  return (
    <main>
      <header>
        <b>Gabriel de Oliveira</b>
        <nav>
          <a href="#projects">{en ? "Projects" : "Projetos"}</a>
          <a href={profile}>GitHub ↗</a>
          <button
            onClick={() => setEnglish(!en)}
            aria-label={en ? "Mudar para português" : "Switch to English"}
          >
            {en ? "PT" : "EN"}
          </button>
        </nav>
      </header>
      <div className="intro">
        <div className="bio">
          <h1 style={{ fontSize: "clamp(34px, 4.5vw, 58px)", textWrap: "balance" }}>
            {title}
          </h1>
          <p>
            {en
              ? "I work at InEvent. One of the things I’m building is a website editor where event organizers can describe a change and see it happen on the page."
              : "Trabalho na InEvent. Um dos projetos em que estou mexendo é um editor de sites que usa IA. Quem organiza o evento descreve uma mudança e vê o resultado na página."}
          </p>
          <p>
            {en
              ? "I also write software for myself. I got tired of switching tabs to read lyrics, so I built a little window that follows the song."
              : "Também programo para mim. Para acompanhar a letra de uma música sem trocar de aba, fiz uma janelinha que segue o tempo do vídeo."}
          </p>
          <a href={linkedin}>
            {en ? "Find me on LinkedIn" : "Meu LinkedIn"} ↗
          </a>
        </div>
        <Featured en={en} />
      </div>
      <Projects en={en} />
      <details className="ticket">
        <summary>
          Ticket Lab ·{" "}
          {en ? "Explore word similarity" : "Explorar similaridade de palavras"}
        </summary>
        <TicketLab en={en} />
      </details>
      <footer>
        <span>Gabriel de Oliveira</span>
        <a href={linkedin}>LinkedIn ↗</a>
        <a href={profile}>GitHub ↗</a>
      </footer>
    </main>
  );
}
