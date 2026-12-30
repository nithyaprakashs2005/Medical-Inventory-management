import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { registerRoutes } from "./routes.js";

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "2mb" }));
registerRoutes(app);

app.use("/api", (_req, res) => res.status(404).json({ error: "API endpoint not found." }));

const buildDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "../dist");
const indexFile = resolve(buildDirectory, "index.html");
if (existsSync(indexFile)) {
  app.use(express.static(buildDirectory));
  app.use((req, res, next) => {
    if (req.method === "GET" && !req.path.startsWith("/api")) return res.sendFile(indexFile);
    next();
  });
}

app.use((error, _req, res, _next) => {
  console.error(error);
  const status =
    Number.isInteger(error.status) && error.status >= 400 && error.status < 500 ? error.status : 500;
  res.status(status).json({
    error: status === 500 ? "The server could not complete the request." : "Invalid request.",
  });
});

const port = Number(process.env.PORT || 3001);
const host = process.env.HOST || "127.0.0.1";
const listener = app.listen(port, host, () => {
  console.log(`MediStock API listening at http://${host}:${listener.address().port}`);
});
