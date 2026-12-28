export const manual = [
  [
    "Credenciamento",
    "O credenciamento acontece no portão B, das 8h às 17h. Apresente o QR code da inscrição e um documento com foto.",
  ],
  [
    "Reembolso",
    "O pedido de reembolso do ingresso pode ser feito até 7 dias antes do evento. Abra a área Meus ingressos e selecione Solicitar reembolso.",
  ],
  [
    "Troca de titular",
    "A transferência do ingresso para outra pessoa é permitida uma única vez, até 48 horas antes do evento. Em Meus ingressos, selecione Trocar titular.",
  ],
  [
    "Certificados",
    "O certificado de participação fica disponível na área do participante 3 dias úteis após o encerramento. É necessário ter registrado a entrada.",
  ],
  [
    "Acessibilidade",
    "Há acesso por rampa na entrada leste. O auditório principal tem intérprete de Libras e lugares reservados para cadeiras de rodas.",
  ],
  [
    "Transmissão",
    "As palestras ao vivo ficam na aba Palco virtual. As gravações estarão disponíveis para inscritos por 30 dias após o evento.",
  ],
  [
    "Estacionamento",
    "O estacionamento fica na rua lateral e custa R$ 25 por dia. Não há reserva antecipada de vagas.",
  ],
  [
    "Alimentação",
    "O almoço não está incluído no ingresso. A praça de alimentação tem opções veganas e abre às 11h.",
  ],
];
export function clean(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
const aliases = {
  reembolsar: "reembolso",
  devolver: "reembolso",
  devolucao: "reembolso",
  refund: "reembolso",
  refunds: "reembolso",
  certificados: "certificado",
  certificate: "certificado",
  parking: "estacionamento",
  estacionar: "estacionamento",
  almocar: "almoco",
  lunch: "almoco",
  transferir: "transferencia",
  transfer: "transferencia",
  recordings: "gravacoes",
  stream: "transmissao",
  acessivel: "acessibilidade",
  checkin: "credenciamento",
  accessibility: "acessibilidade",
  badge: "credenciamento",
};
const stop = new Set(
  "a as o os e de do da dos das um uma em para no na com que como qual onde quando posso ate fica tem evento meu minha por quanto valor prazo the is for can i what how when where".split(
    " ",
  ),
);
const words = (s) =>
  (clean(s).match(/[a-z0-9]+/g) || [])
    .filter((t) => !stop.has(t))
    .map((t) => aliases[t] || t);
export function search(text) {
  const docs = manual.map(([title, body]) => ({
    title,
    body,
    tokens: words(title + " " + body),
  }));
  const avg = docs.reduce((s, d) => s + d.tokens.length, 0) / docs.length;
  const terms = new Set(words(text));
  return docs
    .map(({ title, body, tokens }) => {
      let score = 0;
      for (const t of terms) {
        const count = tokens.filter((x) => x === t).length;
        const df = docs.filter((d) => d.tokens.includes(t)).length;
        score +=
          (Math.log(1 + (docs.length - df + 0.5) / (df + 0.5)) * count * 2.2) /
          (count + 1.2 * (0.25 + (0.75 * tokens.length) / avg));
      }
      return { title, body, score };
    })
    .filter((d) => d.score >= 1.25)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
export function investigate(text, en = false) {
  const ids = [...new Set(text.toUpperCase().match(/\bEV-\d+\b/g) || [])];
  const id = ids[0],
    trace = [];
  if (ids.length !== 1 || !["EV-101", "EV-102", "EV-103"].includes(id))
    return {
      trace,
      answer: en ? "Select one test order." : "Informe um pedido de teste.",
    };
  if (/cancel|estorn|reembols|reenvi|alter|refund|resend|change/i.test(text))
    return {
      trace,
      answer: en
        ? "Read only. Ask a human to review changes."
        : "Somente leitura. Alterações precisam de revisão humana.",
    };
  const paid = id !== "EV-102";
  trace.push({
    tool: "check_payment",
    order: id,
    result: paid ? (en ? "approved" : "aprovado") : en ? "pending" : "pendente",
  });
  if (!paid)
    return {
      trace,
      answer: en
        ? "Wait for payment confirmation."
        : "Aguarde a confirmação do pagamento.",
    };
  const sent = id === "EV-103";
  trace.push({
    tool: "check_delivery",
    order: id,
    result: sent ? (en ? "delivered" : "entregue") : en ? "failed" : "falha",
  });
  return {
    trace,
    answer: sent
      ? en
        ? "Ticket delivered."
        : "Ingresso entregue."
      : en
        ? "Delivery failed. Request a manual review."
        : "Falha na entrega. Solicite uma revisão do envio.",
  };
}
const cases = [
  ["Quero reembolso", 0],
  ["Cobrança duplicada", 0],
  ["Cadê minha nota fiscal?", 0],
  ["Esqueci a senha", 1],
  ["Erro no login", 1],
  ["Minha conta foi bloqueada", 1],
  ["Vídeo travando", 2],
  ["Estou sem som", 2],
  ["O áudio está mudo", 2],
  ["Quero uma camiseta", 3],
  ["Senha e reembolso", 3],
  ["Preciso de ajuda", 3],
];
export function compare(text, en = false) {
  const labels = en
    ? ["Billing", "Access", "Stream", "Review"]
    : ["Financeiro", "Acesso", "Transmissão", "Revisão"];
  function predict(s, b) {
    const base = [
      /reembolso|cobranca|refund|charge/,
      /senha|login|password/,
      /video|som|sound/,
    ];
    const extra = [/nota fiscal|invoice/, /bloqueada|locked/, /audio/];
    const found = base.map(
      (r, i) => r.test(clean(s)) || (b && extra[i].test(clean(s))),
    );
    return (
      labels[found.filter(Boolean).length > 1 && b ? 3 : found.indexOf(true)] ||
      labels[3]
    );
  }
  const rows = cases.map(([s, n]) => ({
    text: s,
    expected: labels[n],
    A: predict(s, false),
    B: predict(s, true),
  }));
  return {
    rows,
    answer: "A: " + predict(text, false) + " · B: " + predict(text, true),
  };
}
