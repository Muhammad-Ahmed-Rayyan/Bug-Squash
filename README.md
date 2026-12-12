<div align="center">

# 🐛 Bug Squash

*Protect the guardian robot. Squash the bugs. Ship the sprint.*

![Last Commit](https://img.shields.io/github/last-commit/Muhammad-Ahmed-Rayyan/Bug-Squash)
![languages](https://img.shields.io/github/languages/count/Muhammad-Ahmed-Rayyan/Bug-Squash)

<br>

Built with the tools and technologies:  
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 🧠 Project Summary

**Bug Squash** is a fast-paced, responsive browser arcade game where you protect a friendly guardian robot from descending waves of software bugs during a high-stakes **45-second production sprint**. It is built with zero frontend dependencies, a procedural **Web Audio** synthesizer, and an AI-driven senior developer code review powered by **Google Gemini**.

At the end of every round, the game sends your sprint stats (score, best combo, bugs squashed, bugs missed) to a secure serverless endpoint and gets back a custom, humorous code review comment.

**🔗 [Play it Live on Vercel](https://bug-squash-devfest.vercel.app/)**

---

## 🚀 Features

- ⏱️ **45-Second Production Sprint**  
  Punchy gameplay loop with spawn rates and falling speeds that escalate as the clock ticks down.

- 🎯 **Combo Multipliers & Scoring**  
  Chain squashes within a short window to build multipliers up to **5x**, with visual combo badges and ascending pentatonic chimes.

- 🎚️ **3 Difficulty Modes**
  - **Easy:** Relaxed spawns, slower bugs, generous combo window, frequent golden bugs.
  - **Normal:** The standard sprint with balanced speed and ramp-up.
  - **Hard:** Faster swarms, tight combo timing, rare golden bugs, and a **2-point penalty** for every bug that slips past.

- 🤖 **Gemini AI Senior Dev Code Review**  
  Uses `gemini-2.5-flash` through a Vercel serverless function (`/api/review`), so the `GEMINI_API_KEY` is **never exposed to the browser**.

- 📴 **Built-in Offline Fallback**  
  With no API key or no connection, the game instantly falls back to 10 witty pre-written senior developer reviews.

- 🎵 **100% Procedural Web Audio Engine**  
  No audio files. A real-time synth generates kick drums, noise-filtered hi-hats, a walking bassline, and lead arpeggios. Tempo speeds up in the final 10 seconds, and the audio toggle is saved in `localStorage`.

- 📱 **Responsive & Touch-Friendly**  
  Optimized for mobile, tablet, and desktop, with an animated guardian robot (eye movement, antenna pulses) and a floating code-glyph backdrop (`{ }`, `</>`, `git`, `404`, `fn`, `=>`).

- 🏆 **Per-Difficulty High Scores & Sharing**  
  High scores are tracked separately for each difficulty in `localStorage`, with one-click score sharing to the clipboard.

---

## 🐞 Bug Archetypes

| Bug Type | Color | Points | Behavior |
| :--- | :--- | :---: | :--- |
| **Golden Bug** 🌟 | Gold (`#FBBC05`) | **10** | Rare, fast, high-value target with a sparkling arpeggio sound effect |
| **Small Bug** 🔴 | Red (`#EA4335`) | **2** | Rapid descent and small hitbox, representing critical hotfix bugs |
| **Medium Bug** 🔵 | Blue (`#4285F4`) | **1** | Standard speed and size, representing regular feature bugs |
| **Large Bug** 🟢 | Green (`#34A853`) | **1** | Slow tank with a large hit area, representing legacy technical debt |

---

## 🗃️ Project Structure

```bash
Bug-Squash
├── api
│   └── review.js          # Vercel serverless function for the Gemini code review
├── .env.example           # Template for environment variables
├── .gitignore             # Ignores .env and other secrets
├── config.example.js      # Optional client-side key template (offline use)
├── index.html             # Complete single-page game (HTML, CSS, JS)
├── package.json           # Scripts for local development
└── server.js              # Zero-dependency local dev server with .env loading
```

---

## 🔧 Setup & Installation

> Make sure **Node.js** is installed on your system.

```bash
# Clone the repo
git clone https://github.com/Muhammad-Ahmed-Rayyan/Bug-Squash.git
cd Bug-Squash

# Create your environment file
copy .env.example .env
# On macOS/Linux: cp .env.example .env

# Start the local server
npm start
```

Then open `http://localhost:3000` in your browser.

**Zero-setup option:** open `index.html` directly in any modern browser (or use `npx serve` or `python -m http.server`). The game runs with full audio and gameplay, using the built-in offline reviews.

---

## 🔑 API Configuration

The Gemini code review needs a free API key from [Google AI Studio](https://aistudio.google.com/).

### ⚙️ 1. Environment Variables — Bug-Squash/.env

```env
GEMINI_API_KEY="YOUR-GEMINI-API-KEY"
```

> `.env` is git-ignored so your key is never committed.

### 🌐 2. Optional Client Key — Bug-Squash/config.js

To call Gemini directly without a server, copy `config.example.js` to `config.js` and set:

```js
window.GEMINI_API_KEY = "YOUR-GEMINI-API-KEY";
```

---

## ☁️ Deployment on Vercel

1. Push your repository to GitHub.
2. Import it in your [Vercel Dashboard](https://vercel.com/new).
3. Under **Project Settings → Environment Variables**, add `GEMINI_API_KEY` with your key.
4. Click **Deploy**. Vercel hosts the game at the root and exposes `/api/review` as a serverless route.

---

<div align="center">

⭐ Enjoyed squashing bugs? Drop a star on GitHub!

</div>
