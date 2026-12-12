# 🐛 Bug Squash

[![Live Demo on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://bug-squash-devfest.vercel.app/)
[![Powered by Gemini](https://img.shields.io/badge/AI-Google%20Gemini%202.5%20Flash-4285F4?style=for-the-badge&logo=google)](https://aistudio.google.com/)
[![Built with Pure Vanilla JS](https://img.shields.io/badge/Stack-Vanilla%20JS%20%7C%20HTML5%20%7C%20CSS3-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Web Audio API](https://img.shields.io/badge/Audio-Web%20Audio%20Synthesis-FF6B6B?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![License: MIT](https://img.shields.io/badge/License-MIT-34A853?style=for-the-badge)](LICENSE.txt)

> **Live Game:** [bug-squash-devfest.vercel.app](https://bug-squash-devfest.vercel.app/)

**Bug Squash** is a fast-paced, responsive browser arcade game where you protect a friendly guardian robot from descending waves of software bugs during a high-stakes 45-second production sprint. Built with zero frontend dependencies, procedural Web Audio synthesis, and an AI-driven senior developer code review powered by Google Gemini.

---

## 🎮 Live Demo

Play the deployed version immediately in your browser:
👉 **[https://bug-squash-devfest.vercel.app/](https://bug-squash-devfest.vercel.app/)**

---

## 🌟 Key Features

### ⏱️ 45-Second Production Sprint
- Fast, punchy gameplay loop designed for quick sessions.
- Dynamic spawn rates and falling speeds that escalate as the sprint clock ticks down.

### 🎯 Combo Multipliers & Scoring
- Chain squashes within a short window to build up combo multipliers up to **5x**.
- Visual combo badges and ascending pentatonic audio chimes celebrate your streaks.

### 🎚️ 3 Difficulty Modes
- **Easy**: Relaxed spawn rates, slower bug velocity, generous combo window, and frequent golden bugs.
- **Normal**: The standard production sprint experience with balanced speed and ramp-up.
- **Hard**: Faster swarms, tight combo timing, rare golden bugs, and a **2-point penalty for every bug that slips past defense**.

### 🐞 4 Unique Bug Archetypes
| Bug Type | Color | Points | Behavior & Characteristics |
| :--- | :--- | :---: | :--- |
| **Golden Bug** 🌟 | Gold (`#FBBC05`) | **10** | Rare, fast-moving high-value target with sparkling arpeggio sound FX |
| **Small Bug** 🔴 | Red (`#EA4335`) | **2** | Rapid descent, small hitbox representing critical hotfix bugs |
| **Medium Bug** 🔵 | Blue (`#4285F4`) | **1** | Standard speed and size representing regular feature bugs |
| **Large Bug** 🟢 | Green (`#34A853`) | **1** | Slow-moving tank with a large hit area representing legacy technical debt |

### 🤖 Gemini AI Senior Dev Code Review
- At the end of every round, the game analyzes your sprint performance (score, best combo, bugs squashed, bugs missed) and requests a custom, humorous code review comment from **Google Gemini (`gemini-2.5-flash`)**.
- **Secure Serverless Architecture**: Uses a Vercel serverless function (`/api/review`) that reads the `GEMINI_API_KEY` from environment variables, ensuring your API key is **never exposed to the client browser**.
- **Built-in Offline Fallback**: If no API key is configured or when playing offline, the game automatically falls back to 10 witty pre-configured senior developer reviews with zero delay.

### 🎵 100% Procedural Web Audio Engine
- No external audio files or MP3 downloads required.
- Real-time synthesizer generating kick drums, noise-filtered hi-hats, a walking bassline, and lead arpeggios.
- Music tempo accelerates dynamically during the final 10 seconds of the sprint.
- Audio toggle button with saved preference in `localStorage`.

### 📱 Responsive & Accessible Design
- Touch-friendly controls optimized for mobile, tablet, and desktop screens.
- Animated guardian robot with contextual eye movements and antenna pulses.
- Floating code glyph backdrop (`{ }`, `</>`, `git`, `404`, `fn`, `=>`).
- One-click score sharing to clipboard with fallback.
- High scores tracked independently per difficulty level in `localStorage`.

---

## 🏗️ Project Architecture

```
Bug-Squash/
├── .env.example          # Template for environment variables
├── .env                  # Local environment file (git-ignored)
├── .gitignore            # Git ignore rules for keys and dependencies
├── index.html            # Complete standalone single-page game (HTML, CSS, JS)
├── package.json          # Node scripts for local development
├── server.js             # Zero-dependency local dev server with .env loading
├── api/
│   └── review.js         # Vercel serverless function for Gemini AI code review
├── config.example.js     # Optional fallback config template for offline client key
├── LICENSE.txt           # MIT License
└── README.md             # Project documentation
```

---

## 🔑 Environment Variables Setup

The Gemini AI code review uses Google's Gemini API. You can obtain a free API key from [Google AI Studio](https://aistudio.google.com/).

### 1. Local Environment File
Create or edit `.env` in the root folder:

```bash
# Copy the example file
cp .env.example .env
```

Set your API key inside `.env`:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

> [!NOTE]
> `.env` and `.env.local` are included in `.gitignore` to prevent committing secret keys to source control.

---

## 🚀 How to Run Locally

### Option 1: Local Node Server (Recommended)
This runs the lightweight server that automatically loads `.env` and serves the `/api/review` endpoint:

```bash
# Start the local server
npm start
# or: node server.js
```

Open your browser and navigate to:
```
http://localhost:3000
```

### Option 2: Direct Browser / Static File (Zero Setup)
No build step, backend, or package manager is required to play the game:
1. Double-click `index.html` to open it directly in any modern browser, or use any static file server (e.g., Live Server, `npx serve`, `python -m http.server`).
2. The game will run with complete audio, gameplay, animations, and built-in senior dev review quotes.
3. *(Optional client key)*: If you want direct Gemini calls without a server, copy `config.example.js` to `config.js` and set `window.GEMINI_API_KEY = "YOUR_KEY"`.

---

## ☁️ Deployment on Vercel

The project is configured for seamless deployment on [Vercel](https://vercel.com):

1. Push your repository to GitHub.
2. Import the repository in your [Vercel Dashboard](https://vercel.com/new).
3. In **Project Settings > Environment Variables**, add:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** `your_gemini_api_key_here`
4. Click **Deploy**. Vercel will automatically host the static game at root and configure `/api/review` as a serverless API route!

Live production deployment:
**[https://bug-squash-devfest.vercel.app/](https://bug-squash-devfest.vercel.app/)**

---

## 🛠️ Tech Stack

- **Frontend:** Vanilla JavaScript (ES6+), HTML5 Canvas/DOM, CSS3 Custom Properties & Animations
- **Sound:** Web Audio API (OscillatorNode, BiquadFilterNode, AudioBufferSourceNode)
- **AI Integration:** Google Gemini API (`gemini-2.5-flash`)
- **Backend / Serverless:** Node.js Vercel Serverless Function
- **Hosting:** [Vercel](https://vercel.com)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE.txt) - see the LICENSE file for details.
