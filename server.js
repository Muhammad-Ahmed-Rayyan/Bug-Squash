/**
 * Local Development Server for Bug Squash
 *
 * - Zero external dependencies (uses standard Node.js libraries).
 * - Automatically loads environment variables from .env.
 * - Serves static files (index.html, assets).
 * - Routes /api/review to api/review.js, mirroring Vercel serverless behavior.
 */

const http = require("http");
const fs = require("fs");
const path = require("path");

// Load .env file into process.env if present
function loadEnv() {
  const envPath = path.join(__dirname, ".env");
  if (fs.existsSync(envPath)) {
    try {
      const content = fs.readFileSync(envPath, "utf8");
      const lines = content.split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const eqIndex = trimmed.indexOf("=");
        if (eqIndex > 0) {
          const key = trimmed.slice(0, eqIndex).trim();
          let val = trimmed.slice(eqIndex + 1).trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          if (!process.env[key]) {
            process.env[key] = val;
          }
        }
      }
      console.log("[server] Loaded environment variables from .env");
    } catch (e) {
      console.warn("[server] Could not parse .env file:", e.message);
    }
  }
}

loadEnv();

const reviewHandler = require("./api/review.js");

const PORT = parseInt(process.env.PORT, 10) || 3000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

const server = http.createServer((req, res) => {
  const urlPath = req.url.split("?")[0];

  // API endpoint routing
  if (urlPath === "/api/review") {
    let rawBody = "";
    req.on("data", (chunk) => {
      rawBody += chunk;
    });

    req.on("end", async () => {
      try {
        req.body = rawBody ? JSON.parse(rawBody) : {};
      } catch (_) {
        req.body = {};
      }

      // Add Vercel-like helper methods to res
      res.status = function (code) {
        res.statusCode = code;
        return res;
      };
      res.json = function (obj) {
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify(obj));
        return res;
      };

      try {
        await reviewHandler(req, res);
      } catch (err) {
        if (!res.headersSent) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "Internal Server Error", message: err.message }));
        }
      }
    });
    return;
  }

  // Static file serving
  const safePath = path.normalize(urlPath).replace(/^(\.\.[\/\\])+/, "");
  let filePath = path.join(__dirname, safePath === "/" ? "index.html" : safePath);

  // Security check: ensure path stays within root directory
  if (!filePath.startsWith(__dirname)) {
    res.statusCode = 403;
    res.end("403 Forbidden");
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // If directory requested, look for index.html
      if (stats && stats.isDirectory()) {
        filePath = path.join(filePath, "index.html");
      } else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/plain");
        res.end("404 Not Found");
        return;
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.statusCode = 500;
        res.end("500 Internal Server Error");
        return;
      }
      res.statusCode = 200;
      res.setHeader("Content-Type", contentType);
      res.end(data);
    });
  });
});

server.listen(PORT, () => {
  console.log(`[server] Bug Squash running at http://localhost:${PORT}/`);
  if (!process.env.GEMINI_API_KEY) {
    console.log("[server] Note: GEMINI_API_KEY is not set in .env. Falling back to built-in code reviews.");
  } else {
    console.log("[server] GEMINI_API_KEY detected. AI reviews ready!");
  }
});
