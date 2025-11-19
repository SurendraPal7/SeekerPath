**SeekerPath**

- **Purpose**: A job-seeker onboarding app with a chat-style wizard, language selection (English / Hindi), TTS/STT support, and role discovery powered by an OpenAI-backed server.

**Table of Contents**
- **Overview**
- **Features**
- **Prerequisites**
- **Setup**
- **Environment**
- **Development**
- **Build & Production**
- **Front-end Notes**
- **Back-end Notes**
- **Local Storage & Data**
- **Troubleshooting**
- **Contributing**

**Overview**

SeekerPath is a single-repository full-stack TypeScript app using Vite for the client and a small Node/Express server. The app provides a chat-style onboarding flow that asks language, name, age, qualification and skills. The server integrates with the OpenAI API for advanced role-matching and guidance (requires an API key).

**Features**
- Chat-style onboarding UI with bilingual messages (English + Hindi).
- Speech-to-text (STT) and text-to-speech (TTS) support in the browser.
- Per-message audio playback controls (play button on bot messages).
- Profile modal with avatar/photo upload (stored locally as base64) and editable fields.
- Server-side OpenAI integration (lazy-initialized to respect dotenv loading).

**Prerequisites**
- Node.js v18+ (tested with Node 20.x)
- npm (bundled with Node)
- A browser that supports the Web Speech API for STT (Chrome/Edge are recommended).

**Setup**
1. Open PowerShell and change to the project inner folder (this repository uses a nested project root):

```powershell
Set-Location -LiteralPath 'C:\Users\<you>\Downloads\SeekerPath\SeekerPath'
```

2. Install packages:

```powershell
npm install
```

3. Copy environment example and set your OpenAI key:

```powershell
copy .env.example .env
# Edit .env and set OPENAI_API_KEY and PORT (optional). Do NOT commit .env.
```

**Environment variables**
- `OPENAI_API_KEY` — required for any server actions that call OpenAI.
- `PORT` — (optional) server port for production builds. Defaults are handled by the server.

The project loads environment variables via `dotenv`. The server calls `dotenv.config()` early and the OpenAI client is created lazily to avoid missing-key errors.

**Development**
- Start the full-stack dev server (tsx/ts-node style server + Vite client):

```powershell
npm run dev
```

- Open `http://localhost:5173` (or the Vite-specified port) and navigate to the chat onboarding page (`/chat`) or click "Start Your Journey" on the home page.

Notes for Windows (PowerShell):
- The project uses `cross-env` in `package.json` so the `NODE_ENV` settings are cross-platform — no extra changes required.

**Build & Production**
- Create a production build:

```powershell
npm run build
```

- Start the built server (from project root):

```powershell
npm start
```

The `start` script uses `cross-env NODE_ENV=production node dist/index.js` so it works on Windows PowerShell.

**Front-end Notes**
- Chat onboarding page: `client/src/pages/chat-onboarding.tsx`.
  - Initial screen shows only the welcome message and two language buttons.
  - After language selection the text input and mic/send controls appear.
  - Qualification selection step offers a grid of common qualifications and a custom input.
  - Skill selection is shown only after qualification is submitted.
- TTS: Uses `speechSynthesis` (play per-message on demand).
- STT: Uses `SpeechRecognition` / `webkitSpeechRecognition` when available; if not present the mic button will alert the user.

**Back-end Notes**
- Server entry: `server/index.ts` — loads `dotenv` early and starts the express server.
- OpenAI integration: `server/openai-service.ts` — the OpenAI client is created by `getOpenAIClient()` at call time so `.env` must be present when the server starts.

**Local Storage & Data**
- User profile is stored in `localStorage` under the key `jobSeekerProfile` as JSON. It includes `name`, `age`, `qualification`, and `skills`.
- Uploaded avatar photos are stored as base64 strings in the same profile object.

**Troubleshooting**
- Error: "Missing credentials" from OpenAI
  - Ensure `.env` contains `OPENAI_API_KEY` and restart the server. The server uses a lazy OpenAI client, but the env must still be present when requests are made.

- Error: `NODE_ENV` not recognized on Windows
  - We use `cross-env` in scripts. If you modified scripts, restore `cross-env NODE_ENV=...` or run via `npm run dev`/`npm start`.

- If the chat area still shows scrollbars when short:
  - The messages container is set to only allow scrolling when content overflows. Make sure you are running the latest code and clear browser cache.

- Git push error: "unable to look up <host> (No such host is known)"
  - This is a network/remote configuration issue. Verify your remote URL (`git remote -v`) and your network/DNS. If you use a private remote alias (example: `gitsafe`), ensure it resolves or replace with a full HTTPS/SSH URL.

**Contributing**
- Format: TypeScript + Tailwind + Vite. Keep changes scoped and run the dev server locally.
- Add tests or manual verification steps for UI changes (especially speech features which rely on browser APIs).

**Contact / Next steps**
- If you want, I can:
  - Run the dev server here and verify UI behavior for you.
  - Add responsive tweaks for specific breakpoints.
  - Implement server persistence for profiles instead of `localStorage`.

Enjoy building SeekerPath!
