# Gabriel de Oliveira

Bilingual React portfolio with a live GitHub project list and three interactive experiments in applied AI.

Open index.html in a browser. The build bundles React and CSS, so the demos work offline. Public repository metadata refreshes every 15 minutes while the page is visible. If GitHub is unreachable, the page uses its last successful response or a curated list. Featured projects are excluded from pagination.

## Try the demos

- [Venue RAG](https://github.com/gecinco/venue-rag) retrieves policy excerpts using BM25. Compare a refund request with a question about Wi-Fi.
- [Ops Agent](https://github.com/gecinco/ops-agent) simulates read-only order checks. Compare EV-101 and EV-102, then request a cancellation.
- [Prompt Bench](https://github.com/gecinco/prompt-bench) compares two routing rules on 12 examples. Browser scores describe rules, not LLM performance.

## Optional local inference

Clone the three linked repositories alongside this repository, keeping their original folder names. Use Python 3.11+ and a running Ollama instance. Run the following from this directory.

~~~sh
ollama pull qwen3:4b
python serve_ai.py
~~~

Visit http://127.0.0.1:8050 and enable Ollama. The server only binds to loopback. Keep it local. The benchmark makes 26 sequential model calls. All examples are fictional.

## Development

Use Node.js 22+ and run the following in this directory.

~~~sh
npm install
node test.mjs
node test-integrations.mjs
npm run build
~~~

The build regenerates index.html. Keep the offline fixtures in lab.mjs in sync with the Python projects.
