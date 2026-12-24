import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { resolve, join, normalize, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
const webRoot = resolve(fileURLToPath(new URL("../apps/web/", import.meta.url)));
const coreRoot = resolve(fileURLToPath(new URL("../packages/project-core/src/", import.meta.url)));
const coreFile = resolve(coreRoot, "project.js");
const mime = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8" };
createServer((req,res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname); }
  catch { res.writeHead(400).end("Bad request"); return; }
  const isCore = pathname === "/project-core.js";
  const root = isCore ? coreRoot : webRoot;
  const relative = pathname === "/" ? "index.html" : pathname.slice(1);
  const file = isCore ? coreFile : resolve(join(webRoot, normalize(relative)));
  if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403).end("Forbidden"); return; }
  try {
    if (!statSync(file).isFile()) throw new Error("Not a file");
    res.writeHead(200, { "Content-Type": mime[extname(file)] ?? "application/octet-stream", "Cache-Control":"no-store", "X-Content-Type-Options":"nosniff" });
    createReadStream(file).pipe(res);
  } catch { res.writeHead(404).end("Not found"); }
}).listen(Number(process.env.PORT ?? 4173), "127.0.0.1", () => console.log("DESIGN CUT http://127.0.0.1:4173"));
