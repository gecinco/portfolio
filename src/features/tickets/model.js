const samples = {
  Billing: [
    "charged twice duplicate payment refund",
    "invoice billing payment card receipt",
    "cobrança duplicada reembolso pagamento cartão",
    "fatura boleto nota fiscal pagamento",
  ],
  Access: [
    "login password reset account locked",
    "sign in verification code access denied",
    "senha acesso conta bloqueada login",
    "entrar código verificação recuperar senha",
  ],
  Streaming: [
    "video stream frozen buffering playback",
    "audio microphone sound speaker muted",
    "vídeo transmissão travando congelada",
    "som áudio microfone mudo transmissão",
  ],
  Registration: [
    "register registration ticket attendee confirmation",
    "event badge invite registration attendee",
    "inscrição ingresso confirmação participante",
    "credencial evento cadastro convite inscrição",
  ],
};
function words(s) {
  return [
    ...new Set(
      s
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .match(/[a-z]{3,}/g) || [],
    ),
  ];
}
const docs = Object.entries(samples).flatMap(([team, rows]) =>
  rows.map((row) => ({ team, tokens: words(row) })),
);
const idf = new Map();
for (const { tokens } of docs)
  for (const t of tokens) idf.set(t, (idf.get(t) || 0) + 1);
for (const [t, n] of idf) idf.set(t, Math.log((docs.length + 1) / (n + 1)) + 1);
function norm(ts) {
  return Math.hypot(...ts.map((t) => idf.get(t)));
}
function classify(text) {
  const query = words(text).filter((t) => idf.has(t));
  const ranking = Object.keys(samples)
    .map((team) => {
      let best = 0;
      const matches = new Set();
      for (const doc of docs.filter((d) => d.team === team)) {
        const shared = query.filter((t) => doc.tokens.includes(t));
        shared.forEach((t) => matches.add(t));
        if (shared.length)
          best = Math.max(
            best,
            shared.reduce((s, t) => s + idf.get(t) ** 2, 0) /
              (norm(query) * norm(doc.tokens)),
          );
      }
      return { team, score: Math.min(1, best), matches: [...matches] };
    })
    .sort((a, b) => b.score - a.score);
  const [first, second] = ranking;
  let reason = "";
  if (!query.length) reason = "No known terms. Add a little more detail.";
  else if (first.score - second.score < 0.12)
    reason = "Two teams have similar scores.";
  else if (first.matches.length < 2 || first.score < 0.35)
    reason = "Too little supporting evidence.";
  return { team: reason ? "Human review" : first.team, ranking, reason };
}

export { classify };
