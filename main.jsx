import React,{useState,useEffect,useId} from 'react';
import {createRoot} from 'react-dom/client';
import {Featured,useProjects} from './Featured.jsx';
import {classify} from './model.mjs';


const profile='https://github.com/gecinco';
const linkedin='https://www.linkedin.com/in/gabrieloliveir/';
const curated=[
  ['youtube-lyrics-overlay','YouTube Lyrics Overlay','Electron, JavaScript',
   'Uma janela pequena para acompanhar a letra da música enquanto trabalho.',
   'A small window for following lyrics while I work.',
   'A extensão do Chrome acompanha a posição do vídeo. O aplicativo para Windows usa esse tempo para centralizar a linha certa, inclusive quando avanço ou volto na música.',
   'The Chrome extension tracks playback time. The Windows app uses it to keep the current line centered, even when I skip back to hear a verse again.'],
  ['fastify-queue-system','Background jobs','Node.js, Fastify, Redis',
   'O que acontece depois que a API aceita um pedido de envio de e-mail?',
   'What happens after the API accepts an email request?',
   'A API devolve um identificador. Com ele, dá para acompanhar uma tarefa pela fila e observar novas tentativas quando o envio simulado falha.',
   'The API returns a job ID. Use it to follow the job through a queue and watch the worker retry when simulated delivery fails.'],
  ['php-octane-realtime-platform','Real-time PHP','PHP, Swoole, Redis',
   'Um estudo sobre como entregar mensagens entre servidores de chat.',
   'A study of how messages travel between chat servers.',
   'Explorei presença, distribuição de mensagens e limites por usuário. O repositório reúne os componentes para integrar a uma aplicação Laravel 11.',
   'I explored presence, message delivery and per-user rate limits. The repository contains components for integration into a Laravel 11 app.'],
  ['observability-stack-demo','Latency lab','Go, Prometheus, Jaeger',
   'Três requisições para investigar uma API lenta.',
   'Three requests to investigate a slow API.',
   'Uma chamada normal, uma lenta e uma com erro. O laboratório mostra como cruzar as métricas do serviço com o caminho de cada requisição.',
   'One normal request, one slow request and one failure. The lab connects service metrics with traces of individual requests.'],
  ['graphql-ecommerce-api','Commerce API','GraphQL, Prisma, PostgreSQL',
   'Como buscar pedidos e produtos sem repetir a mesma consulta várias vezes?',
   'How can I load orders and products without repeating database queries?',
   'Usei DataLoader para agrupar buscas por usuário e produto em cada requisição. O projeto também tem exemplos de pedidos e atualizações via WebSocket.',
   'I used DataLoader to batch user and product lookups within each request. The project also includes order mutations and WebSocket updates.'],
  ['nextjs-fullstack-app','Task manager','Next.js, Prisma',
   'Um gerenciador de tarefas para experimentar as Server Actions do Next.js.',
   'A task manager I built to try out Next.js Server Actions.',
   'Usei as ações do servidor para tratar mudanças nas tarefas e o Prisma para salvar os dados.',
   'I used server actions to handle task changes and Prisma to persist the data.'],
  ['typescript-testing-examples','Testing orders','TypeScript, Vitest',
   'O que deve acontecer com o estoque quando alguém cancela um pedido?',
   'What should happen to stock when someone cancels an order?',
   'Escrevi testes para diferenciar um pedido pendente de um que já foi enviado. Também cobri falta de estoque e tentativas de cadastrar o mesmo e-mail duas vezes.',
   'I wrote tests for pending and shipped orders, insufficient stock and attempts to register the same email twice.'],
  ['batch-clubes','Batch Clubes','PHP, JSONL, CSV',
   'Uma ferramenta para transformar registros de clubes em uma planilha.',
   'A small tool for turning club records into spreadsheet data.',
   'O programa lê registros em JSONL e gera um arquivo CSV que pode ser aberto em uma planilha.',
   'The program reads JSONL records and produces a CSV file you can open in a spreadsheet.'],
  ['nestjs-rest-api','NestJS REST API','NestJS, TypeScript, JWT',
   'Uma API para estudar autenticação com tokens.',
   'A REST API for exploring token-based authentication.',
   'Usei NestJS e TypeScript para organizar a API e JWT para identificar quem está fazendo cada requisição autenticada.',
   'I built the API with NestJS and TypeScript and used JWTs to identify the caller on authenticated requests.'],
  ['go-redis-cache-service','Redis cache','Go, Redis',
   'Quando faz sentido guardar o resultado de uma consulta?',
   'When is it worth caching a result?',
   'Usei um serviço em Go para explorar padrões de cache com Redis e a diferença entre encontrar uma resposta salva e precisar buscá-la de novo.',
   'I explored caching patterns in Go with Redis, comparing a cache hit with a request that needs to fetch the data again.'],
  ['go-microservices-demo','Go microservices','Go, gRPC',
   'Um ponto de entrada para vários serviços.',
   'One entry point for multiple services.',
   'Separei a entrada das requisições em um API Gateway e usei gRPC na comunicação interna entre os serviços.',
   'I put an API gateway in front of the services and used gRPC for internal calls.'],
  ['realtime-chat-app','Live chat','Next.js, Socket.IO',
   'Um chat em construção para experimentar mensagens em tempo real.',
   'A chat app in progress for experimenting with live messages.',
   'Estou usando Socket.IO para trocar mensagens entre clientes conectados e Next.js para a interface.',
   'I’m using Socket.IO to exchange messages between connected clients and Next.js for the interface.']
];

const examples = [
 ['Fui cobrado duas vezes. Quero o reembolso do pagamento.', 'I was charged twice and need a refund.'],
 ['Minha conta está bloqueada. Esqueci a senha.', 'I need to reset my password. My account is locked.'],
 ['O vídeo da transmissão está travando.', 'The video stream keeps buffering.'],
 ['Não recebi a confirmação da inscrição.', 'Where is my registration confirmation?']
];
const labels = {Billing:'Cobrança', Access:'Acesso', Streaming:'Transmissão',Registration:'Inscrição','Human review':'Revisão humana'};

function TicketLab({en}){
 const [example,setExample]=useState(0);
 const [draft,setDraft]=useState(null);
 const id=useId();
 const value=draft??examples[example][Number(en)];
 const {team,ranking}=classify(value);
 const matched=ranking.flatMap(r=>r.matches);
 function next(){
   setExample((example+1)%examples.length);
   setDraft(null);
 }
 return <aside aria-labelledby={id}>
   <h2 id={id}>Ticket Lab</h2>
   <label htmlFor={id+'-text'}>{en?'Write a support request and see where it goes.':'Escreva uma mensagem e veja qual equipe receberia o chamado.'}</label>
   <textarea id={id+'-text'} maxLength={500} rows={3} spellCheck={false} value={value} onChange={e=>setDraft(e.target.value)}/>
   <div aria-live="polite" className="result">
     <div>{en?'Team':'Equipe'}<strong>{en?team:labels[team]}</strong></div>
     <p>{team==='Human review'?(en?'Too little evidence or a close call.':'Poucas pistas ou mais de uma equipe possível.'):(en?'Matched words: ':'Palavras encontradas: ')+matched.join(', ')}</p>
   </div>
   <div className="actions"><button onClick={next}>{en?'Another example':'Outro exemplo'} →</button>
   <button onClick={()=>setDraft('')}>{en?'Clear':'Limpar'}</button></div>
   <details><summary>{en?'How it works':'Como funciona'}</summary>
   <p>{en?'I used TF-IDF to compare your message with 16 examples in Portuguese and English. Close calls go to a person. The scores measure similarity, not probability. Everything runs in your browser.':'Usei TF-IDF para comparar sua mensagem com 16 exemplos em português e inglês. Na dúvida, o chamado vai para uma pessoa. Os valores medem semelhança, não probabilidade. Tudo roda no navegador.'}</p>
   {ranking.map(r=><div className="score" key={r.team}>{en?r.team:labels[r.team]}<span>{r.score.toFixed(2)}</span></div>)}</details>
 </aside>
}

function Projects({en}){
 const {items:projects,state,at,reload}=useProjects(curated);
 const [current,setPage]=useState(0);
 const size=4;
 const count=Math.ceil(projects.length/size);
 const page=Math.min(current,Math.max(0,count-1));
 const start=page*size;
 const visible=projects.slice(start,start+size);
 const label=en?'Project pages':'Páginas de projetos';
 return <section id="projects">
  <div className="projects-heading">
  <h2>{en?'Personal projects':'Projetos pessoais'}</h2>
  <nav className="pagination" aria-label={label}>
   <button disabled={page===0} onClick={()=>setPage(page-1)} aria-label={en?'Previous page':'Página anterior'}>←</button>
   {Array.from({length:count},(_,i)=><button key={i} aria-label={(en?'Page ':'Página ')+(i+1)}
     aria-current={page===i?'page':undefined} onClick={()=>setPage(i)}>{i+1}</button>)}
   <button disabled={page>=count-1} onClick={()=>setPage(page+1)} aria-label={en?'Next page':'Próxima página'}>→</button>
  </nav>
  </div>
  <div className="range" role="status">{projects.length?start+1:0}–{start+visible.length} {en?'of':'de'} {projects.length} {en?'projects':'projetos'} · {state==='error'?(at?(en?'Saved list':'Lista em cache'):(en?'Offline list':'Lista local')):state==='loading'?(en?'Updating…':'Atualizando…'):'GitHub'} {at&&new Date(at).toLocaleString(en?'en-US':'pt-BR',{dateStyle:'short',timeStyle:'short'})} <button disabled={state==='loading'} onClick={reload}>{en?'Refresh':'Atualizar'}</button></div>
  {visible.map(([slug,name,tools,pt,eng,detail,full])=><article key={slug}>
    <div><h3><a href={profile+'/'+slug}>{name} ↗</a></h3><small>{tools}</small></div>
    <div><p>{en?eng:pt}</p> {detail&&<details><summary>{en?'How I built it':'Como eu fiz'}</summary><p>{en?full:detail}</p></details>}</div>
  </article>)}
 </section>
}

function App(){
 const [en,setEnglish]=useState(false);
 useEffect(()=>{document.documentElement.lang=en?'en':'pt-BR'},[en]);
 return <main>
  <header><b>Gabriel de Oliveira</b>
   <nav><a href="#projects">{en?'Projects':'Projetos'}</a><a href={profile}>GitHub ↗</a>
   <button onClick={()=>setEnglish(!en)} aria-label={en?'Mudar para português':'Switch to English'}>{en?'PT':'EN'}</button></nav>
  </header>
  <div className="intro">
   <div className="bio">
    <h1>{en?'Full stack':'Desenvolvedor'}<br/>{en?'developer.':'full stack.'}</h1>
    <p>{en?'I work at InEvent. One of the things I’m building is a website editor where event organizers can describe a change and see it happen on the page.':'Trabalho na InEvent. Um dos projetos em que estou mexendo é um editor de sites que usa IA. Quem organiza o evento descreve uma mudança e vê o resultado na página.'}</p>
    <p>{en?'I also write software for myself. I got tired of switching tabs to read lyrics, so I built a little window that follows the song.':'Também programo para mim. Para acompanhar a letra de uma música sem trocar de aba, fiz uma janelinha que segue o tempo do vídeo.'}</p>
    <a href={linkedin}>{en?'Find me on LinkedIn':'Meu LinkedIn'} ↗</a>
   </div>
   <Featured en={en}/>
  </div>
  <Projects en={en}/>
  <details className="ticket"><summary>Ticket Lab · {en?'Explore word similarity':'Explorar similaridade de palavras'}</summary><TicketLab en={en}/></details>
  <footer><span>Gabriel de Oliveira</span><a href={linkedin}>LinkedIn ↗</a><a href={profile}>GitHub ↗</a></footer>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
