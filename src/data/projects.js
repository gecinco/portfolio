export const curated = [
  {
    slug: "youtube-lyrics-overlay",
    name: "YouTube Lyrics Overlay",
    stack: "Electron, JavaScript",
    summary: {
      pt: "Voltar alguns segundos no YouTube também faz a letra voltar na janelinha do Windows.",
      en: "Skip back a verse on YouTube and the lyrics follow you in a small Windows overlay.",
    },
    details: {
      pt: "A extensão do Chrome lê o tempo do vídeo e o Electron mantém o verso atual no centro da janela.",
      en: "The Chrome extension reads playback time, and Electron centers the current line.",
    },
  },
  {
    slug: "fastify-queue-system",
    name: "Background jobs",
    stack: "Node.js, Fastify, Redis",
    summary: {
      pt: "O envio de e-mail pode falhar depois de a API responder 202. O ID da tarefa permite acompanhar cada nova tentativa.",
      en: "An HTTP 202 tells you the email was queued. A job ID lets you follow what happens if delivery fails.",
    },
    details: {
      pt: "Separei a rota Fastify do worker do BullMQ. O envio é simulado, então dá para testar falhas sem mandar e-mails.",
      en: "The Fastify route and BullMQ worker run separately. Simulated delivery lets me test retries without sending email.",
    },
  },
  {
    slug: "php-octane-realtime-platform",
    name: "Real-time PHP",
    stack: "PHP, Swoole, Redis",
    summary: {
      pt: "Duas pessoas entram no mesmo chat por servidores diferentes. O Redis faz a mensagem chegar ao outro lado.",
      en: "Two people can join the same chat through different servers. Redis carries messages between them.",
    },
    details: {
      pt: "O código também trata presença e limites por usuário. São componentes para integrar ao Laravel 11.",
      en: "The Laravel 11 components also track presence and enforce per-user limits.",
    },
  },
  {
    slug: "observability-stack-demo",
    name: "Latency lab",
    stack: "Go, Prometheus, Jaeger",
    summary: {
      pt: "Uma resposta rápida, outra lenta e um erro. São os três cenários que uso para investigar uma API em Go.",
      en: "I gave a Go API three paths to trace. One returns quickly, one stalls and one fails.",
    },
    details: {
      pt: "Comparo as métricas do Prometheus com o trace no Jaeger e os logs no Loki. O ambiente sobe com Docker Compose.",
      en: "I compare Prometheus metrics with a Jaeger trace and Loki logs in a local Docker Compose setup.",
    },
  },
  {
    slug: "graphql-ecommerce-api",
    name: "Commerce API",
    stack: "GraphQL, Prisma, PostgreSQL",
    summary: {
      pt: "Vários pedidos podem ter o mesmo comprador. Agrupei as buscas para evitar uma ida ao banco por pedido.",
      en: "When several orders share a customer, a single batched lookup can replace a query per order.",
    },
    details: {
      pt: "Cada requisição GraphQL tem seus próprios DataLoaders para usuários e produtos.",
      en: "Each GraphQL request gets its own DataLoaders for users and products.",
    },
  },
  {
    slug: "nextjs-fullstack-app",
    name: "Task manager",
    stack: "Next.js, Prisma",
    summary: {
      pt: "Escolhi uma lista de tarefas para testar até onde dava para ir só com formulários e Server Actions.",
      en: "I used a task list to explore how much of an app I could build with forms and Server Actions.",
    },
    details: {
      pt: "As alterações passam pelas ações no servidor e o Prisma grava as tarefas.",
      en: "Server Actions handle edits and Prisma persists the tasks.",
    },
  },
  {
    slug: "typescript-testing-examples",
    name: "Testing orders",
    stack: "TypeScript, Vitest",
    summary: {
      pt: "Cancelar antes do envio ou depois dele muda o que acontece com o estoque. Os testes registram essa diferença.",
      en: "A cancellation changes inventory differently before and after shipping. These tests pin down the difference.",
    },
    details: {
      pt: "Também usei fábricas de dados no Vitest para reproduzir falta de estoque e cadastros com e-mail repetido.",
      en: "Vitest data factories also reproduce stock shortages and duplicate email registrations.",
    },
  },
  {
    slug: "batch-clubes",
    name: "Batch Clubes",
    stack: "PHP, JSONL, CSV",
    summary: {
      pt: "Cada linha do arquivo de entrada contém um clube em JSON. O resultado é um CSV pronto para abrir na planilha.",
      en: "Club records arrive as one JSON object per line. This PHP tool turns them into a CSV for spreadsheets.",
    },
  },
  {
    slug: "nestjs-rest-api",
    name: "NestJS REST API",
    stack: "NestJS, TypeScript, JWT",
    summary: {
      pt: "Do login à primeira rota protegida, dá para seguir o caminho do token dentro do NestJS.",
      en: "Follow a JWT from sign-in to the first authenticated request in NestJS.",
    },
  },
  {
    slug: "go-redis-cache-service",
    name: "Redis cache",
    stack: "Go, Redis",
    summary: {
      pt: "Na primeira consulta, o serviço precisa buscar os dados. Na próxima, pode encontrar a resposta no Redis.",
      en: "A first request fetches the data. A repeat request can take a shorter path through Redis.",
    },
  },
  {
    slug: "go-microservices-demo",
    name: "Go microservices",
    stack: "Go, gRPC",
    summary: {
      pt: "O cliente fala com o gateway. Por trás dele, o serviço de usuários atende as chamadas por gRPC.",
      en: "The gateway accepts client requests and calls a separate user service over gRPC.",
    },
  },
  {
    slug: "realtime-chat-app",
    name: "Live chat",
    stack: "Next.js, Socket.IO",
    summary: {
      pt: "Ainda em construção. Estou testando a troca de mensagens entre duas sessões abertas no navegador.",
      en: "Work in progress. I’m testing message delivery between two browser sessions.",
    },
    details: {
      pt: "A interface usa Next.js. A conexão do Socket.IO fica em um servidor separado.",
      en: "The Next.js interface talks to a separate Socket.IO server.",
    },
  },
];
