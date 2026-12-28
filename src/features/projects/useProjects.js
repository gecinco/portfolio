import { useEffect, useState } from "react";
import {
  ttl,
  merge,
  readCache,
  saveCache,
  loadRepos,
} from "../../services/github.js";
export function useProjects(curated) {
  const [data, setData] = useState(readCache);
  const [state, setState] = useState("loading");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let disposed = false,
      busy = false,
      controller;
    async function refresh(force = false) {
      if (busy || disposed) return;
      const saved = readCache();
      if (!force && saved && Date.now() - saved.at < ttl) {
        setData(saved);
        setState("cached");
        return;
      }
      busy = true;
      setState("loading");
      controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);
      try {
        const items = await loadRepos(fetch, controller.signal);
        if (disposed) return;
        const next = { items, at: Date.now() };
        saveCache(next);
        setData(next);
        setState("live");
      } catch {
        if (!disposed) setState("error");
      } finally {
        clearTimeout(timeout);
        busy = false;
      }
    }
    refresh(retry > 0);
    const timer = setInterval(() => {
      if (!document.hidden) refresh();
    }, ttl);
    function resume() {
      if (!document.hidden) refresh();
    }
    document.addEventListener("visibilitychange", resume);
    return () => {
      disposed = true;
      controller?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [retry]);
  return {
    items: data ? merge(data.items, curated) : curated,
    state,
    at: data?.at,
    reload: () => setRetry((n) => n + 1),
  };
}
