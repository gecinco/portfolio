// Pages serves the repository root. Keep the Vite source and generated files separate.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
mkdirSync("assets", { recursive: true });
let html = readFileSync("dist/index.html", "utf8");
for (const ext of ["css", "js"]) {
  const file = "assets/site." + ext;
  copyFileSync("dist/" + file, file);
  const version = createHash("sha256")
    .update(readFileSync(file))
    .digest("hex")
    .slice(0, 12);
  html = html.replace(file, file + "?v=" + version);
}
writeFileSync("index.html", html);
