/**
 * Vercel Serverless Function: POST /api/review
 *
 * Securely calls Google Gemini API using the GEMINI_API_KEY environment variable.
 * Kept on the server side so the API key is never exposed to the client browser.
 */

module.exports = async function handler(req, res) {
  // CORS support
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    if (typeof res.status === "function") {
      return res.status(200).end();
    }
    res.statusCode = 200;
    return res.end();
  }

  if (req.method !== "POST") {
    const errorMsg = { error: "Method Not Allowed. Use POST." };
    if (typeof res.status === "function") {
      return res.status(405).json(errorMsg);
    }
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify(errorMsg));
  }

  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey || apiKey === "PASTE_KEY_HERE") {
    const errorMsg = {
      error: "GEMINI_API_KEY is not configured in environment variables.",
      hint: "Set GEMINI_API_KEY in your .env file or Vercel Project Settings."
    };
    if (typeof res.status === "function") {
      return res.status(400).json(errorMsg);
    }
    res.statusCode = 400;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify(errorMsg));
  }

  // Parse request body
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (_) {
      body = {};
    }
  }
  const { score = 0, bestCombo = 1, squashed = 0, missed = 0 } = body || {};

  const promptText =
    "You are a witty senior developer doing a code review of a player's bug-squashing run. " +
    "Score: " + score + ", best combo: x" + bestCombo + ", squashed: " + squashed + ", missed: " + missed + ". " +
    "Reply with ONE short, funny line (max 20 words) styled like a code review comment. No emojis, no quotation marks.";

  const controller = new AbortController();
  const timeoutId = setTimeout(function () {
    controller.abort();
  }, 4000);

  try {
    const apiUrl =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
      encodeURIComponent(apiKey);

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: promptText }]
          }
        ]
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errDetails = await response.text();
      const errData = { error: "Gemini API error", status: response.status, details: errDetails };
      if (typeof res.status === "function") {
        return res.status(response.status).json(errData);
      }
      res.statusCode = response.status;
      res.setHeader("Content-Type", "application/json");
      return res.end(JSON.stringify(errData));
    }

    const data = await response.json();
    const candidateText =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts &&
      data.candidates[0].content.parts[0] &&
      data.candidates[0].content.parts[0].text;

    const result = { review: (candidateText || "").trim() };

    if (typeof res.status === "function") {
      return res.status(200).json(result);
    }
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify(result));
  } catch (err) {
    clearTimeout(timeoutId);
    const errData = {
      error: "Failed to generate review",
      message: err.name === "AbortError" ? "Request timed out" : err.message
    };
    if (typeof res.status === "function") {
      return res.status(500).json(errData);
    }
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify(errData));
  }
};
