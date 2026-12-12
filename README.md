# Bug Squash

**Bug Squash** is a fast-paced, zero-dependency browser arcade game where you protect a friendly green robot from waves of falling software bugs before the 45-second sprint timer runs out.

## How to Run Locally
No build step, backend, or package manager is required:
1. Double-click `index.html` to open it directly in any modern browser, or serve the folder with any static file server.

## Gemini Code Review Integration (Optional)
At the end of every round, the game requests a witty one-line code review of your performance from `gemini-2.5-flash`.
1. Open `config.js` (or copy `config.example.js` to `config.js`).
2. Replace `"PASTE_KEY_HERE"` with your Gemini API key:
   ```js
   window.GEMINI_API_KEY = "YOUR_ACTUAL_GEMINI_API_KEY";
   ```
3. If `config.js` is missing, the key is left as `"PASTE_KEY_HERE"`, or the network request times out, the game automatically falls back to built-in witty code review comments.

## How to Deploy on Netlify Drop
1. Make sure `config.js` contains your desired configuration (or remove/keep the placeholder if you want offline fallback mode).
2. Go to [Netlify Drop](https://app.netlify.com/drop).
3. Drag and drop the `Bug-Squash` project folder directly onto the page. Your site will be live immediately!
