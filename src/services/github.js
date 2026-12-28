const key = "gecinco.repos.v3";
export const ttl = 15 * 60 * 1000;
export function valid(r) {
  return (
    r &&
    r.private === false &&
    !r.fork &&
    !r.archived &&
    !r.disabled &&
    r.owner?.login?.toLowerCase() === "gecinco" &&
    /^[a-z0-9_.-]+$/i.test(r.name) &&
    ![
      ".",
      "..",
      "gecinco",
      "venue-rag",
      "ops-agent",
      "prompt-bench",
      "portfolio",
    ].includes(r.name.toLowerCase())
  );
}
export async function loadRepos(request = fetch, signal) {
  const all = new Map();
  for (let page = 1; page <= 100; page++) {
    const url =
      "https://api.github.com/users/gecinco/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=" +
      page;
    const response = await request(url, {
      signal,
      credentials: "omit",
      cache: "no-store",
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) throw new Error("GitHub " + response.status);
    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error("Invalid data");
    for (const r of batch.filter(valid)) {
      const { name, language, description, pushed_at } = r;
      all.set(name, { name, language, description, pushed_at });
    }
    if (batch.length < 100) return [...all.values()];
  }
  throw new Error("Incomplete pagination");
}
export function readCache() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (
      Number.isFinite(data?.at) &&
      Array.isArray(data.items) &&
      data.items.every(
        (r) => typeof r?.name === "string" && /^[a-z0-9_.-]+$/i.test(r.name),
      )
    )
      return data;
  } catch {}
  return null;
}
export function saveCache(data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {}
}
export function merge(items, curated) {
  const existing = new Map(curated.map((p) => [p.slug, p]));
  const extras = [],
    known = [];
  for (const r of items) {
    if (existing.has(r.name)) known.push(existing.get(r.name));
    else
      extras.push({
        slug: r.name,
        name: r.name.replace(/[-_]/g, " "),
        stack: r.language || "GitHub",
        summary: {
          pt: r.description || "Abrir no GitHub",
          en: r.description || "View on GitHub",
        },
      });
  }
  return [
    ...extras,
    ...known.sort((a, b) => curated.indexOf(a) - curated.indexOf(b)),
  ];
}
