# Gabriel de Oliveira

[Open the portfolio](https://gecinco.github.io/portfolio/) · [LinkedIn](https://www.linkedin.com/in/gabrieloliveir/)

I built this site to let people try my projects before reading the code. Start with the missing ticket in Ops Agent, or ask Venue RAG for a Wi-Fi password that is missing from the guide.

## Local development

Use Node.js 22+ and npm.

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

## Where things live

- [src/App.jsx](src/App.jsx) composes the page and manages the language.
- [src/features](src/features) groups the AI demos, project browser and ticket classifier by feature.
- [src/data](src/data) holds profile links and bilingual project copy. [src/services/github.js](src/services/github.js) loads the public repository list. The browser keeps a 15-minute cache and a fallback list.
- [src/styles](src/styles) contains the responsive layout. [tests](tests) covers the classifiers, search and GitHub integration.
- [scripts](scripts) contains the Pages export and the optional Python bridge.

## Publishing

GitHub Pages serves main at the repository root. Edit src/index.html and the React source. Run npm run build and commit the generated index.html and assets/ with your changes. Vite writes its intermediate build to dist/. The exported files use relative URLs with content-based versions.

## Optional local inference

The public demos run in the browser. Venue RAG uses BM25, Ops Agent simulates read-only calls, and Prompt Bench scores routing rules on 12 tickets. These scores measure the rules only.

Clone [venue-rag](https://github.com/gecinco/venue-rag), [ops-agent](https://github.com/gecinco/ops-agent) and [prompt-bench](https://github.com/gecinco/prompt-bench) beside this folder. Use the package-based versions of all three. With Python 3.11+ and Ollama running locally, run the following from the portfolio directory.

```sh
ollama pull qwen3:4b
python scripts/serve_ai.py
```

At http://127.0.0.1:8050 enable Ollama to use the Python implementations. Prompt Bench makes 26 sequential model calls. Keep this server local. All event and support data is fictional.
