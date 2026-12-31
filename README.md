<a id="readme-top"></a>

[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]

<br />
<div align="center">
  <a href="https://github.com/khgngx/University-Field-Survey-PWA-Capacitor">
    <img src="public/icons/icon-192.png" alt="Logo" width="80" height="80">
  </a>

  <h3 align="center">VKU Field Survey (PWA + Capacitor)</h3>

  <p align="center">
    An offline-first Progressive Web App & Android APK for collecting campus facility surveys in basements and remote buildings without Wi-Fi or 4G.
    <br />
    <a href="https://github.com/khgngx/University-Field-Survey-PWA-Capacitor"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://github.com/khgngx/University-Field-Survey-PWA-Capacitor/tree/main/docs/screenshots">View Screenshots</a>
    &middot;
    <a href="https://github.com/khgngx/University-Field-Survey-PWA-Capacitor/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/khgngx/University-Field-Survey-PWA-Capacitor/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#how-it-works">How It Works</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#deploy">Deploy</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#collaborators">Collaborators</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About The Project

[![Survey Wizard Screenshot][product-screenshot]](docs/screenshots/01-wizard-location.jpg)

**VKU Field Survey** (Mini-Project 1.1, Cross-platform Programming) is an offline-first PWA packaged as an Android APK with Capacitor 8. It enables field surveyors to inspect classrooms, projectors, AC, and electrical systems even with zero connectivity, then automatically syncs when back online.

### How It Works

* **IndexedDB is the source of truth:** The UI only reads/writes locally via Dexie; the server is strictly a sync target.
* **Drafts autosave:** 500 ms debounce survives page refreshes. Submitting queues the survey as `PENDING_SYNC` with a UUID and timestamp.
* **Sync engine (`src/sync/queue.js`):** Sends surveys strictly one at a time, oldest first, with exponential backoff (`min(2^n × 5 s, 5 min)`, max 5 retries). Triggers include Capacitor `Network` listener, `window.online`, Service Worker Background Sync (Chromium), a 30 s poll, and manual triggers. A Web Lock prevents race conditions between the main thread and Service Worker.
* **Idempotent server:** `POST /api/surveys` upserts by UUID, making retries and duplicate sends safe.
* **Room QR codes & Extras:** Scan or upload room QR codes (`building|floor|room`, e.g. `A|3|A305`) or generate printable QR PNGs on **Tạo QR**, 24 h duplicate detection with survey versions, offline Chart.js dashboard, local "synced N surveys" notifications, and GPS stamping.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

### Built With

* [![React][React-shield]][React-url]
* [![Vite][Vite-shield]][Vite-url]
* [![Tailwind CSS][Tailwind-shield]][Tailwind-url]
* [![Capacitor][Capacitor-shield]][Capacitor-url]
* [![Supabase][Supabase-shield]][Supabase-url]
* [![Vercel][Vercel-shield]][Vercel-url]

### Project Structure

```text
University-Field-Survey-PWA-Capacitor/
├── src/                          # React/Vite PWA source code
├── api/                          # Serverless API endpoints
├── supabase/                     # Supabase schema & config
├── android/                      # Capacitor Android project
├── public/                       # Static assets
├── scripts/                      # Helper scripts
├── docs/                         # Documentation
├── capacitor.config.json         # Capacitor configuration
├── vite.config.js                # Vite configuration
├── vercel.json                   # Vercel deployment config
└── .github/assets/               # README collaborator cards and icons
```

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Getting Started

### Prerequisites

| Tool | Version | Needed for |
|---|---|---|
| Node.js | 22+ (developed on 24) | Everything |
| JDK | **21** (not 25 — Gradle 8.14 / AGP 8.13 reject it) | Android build |
| Android SDK | platform 36, build-tools 36.0.0, platform-tools | Android build |

> `scripts/build-apk.sh` picks JDK 21 automatically (`brew install openjdk@21`) and reads the SDK from `$ANDROID_HOME` (default `~/Library/Android/sdk`).

### Installation

1. Clone the repository
   ```sh
   git clone https://github.com/khgngx/University-Field-Survey-PWA-Capacitor.git
   cd University-Field-Survey-PWA-Capacitor
   ```
2. Install packages and configure environment
   ```sh
   npm install
   cp .env.example .env   # see comments inside
   ```
3. Run the dev server
   ```sh
   npm run dev            # service worker registered; use `npm run preview` to test offline reloads
   ```

#### Available Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve production build (use this to test offline reloads) |
| `npm test` | Run Vitest + `fake-indexeddb` unit tests (client & API) |
| `npm run lint` | Lint with `oxlint` |
| `npm run build:apk` | Web build → `cap sync` → `gradlew assembleDebug` → `app-debug.apk` |

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Usage

### Local Demo (No Supabase Needed)

Run the app and a local stand-in API in two terminals:

```sh
npm run dev:api   # http://localhost:3001 — real handler, in-memory storage
npm run dev       # http://localhost:5173 — /api proxied to the stand-in
```

Open `http://localhost:5173`, fill a survey, and inspect received data at `http://localhost:3001/__dev/surveys`. To test offline queueing, enable Airplane Mode or DevTools → **Application → Service Workers → Offline**, submit surveys, then reconnect to watch them drain one by one.

In dev mode, the browser console also exposes `await seedSurveys(100)`, `await requeueSurveys()`, and `await resetSurveys()`.

### Room QR Codes

A room QR is plain text `building|floor|room` (3 non-empty parts, max 50 chars each, no `|` inside). Duplicate detection compares values exact-case (`A305` ≠ `a305`).

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Deploy

* **Vercel (Frontend + `/api`):** Import the repo (Vite), set `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, optional `ALLOWED_ORIGINS`, and `SUPABASE_BUCKET` (never prefix with `VITE_`). Run `supabase/schema.sql` once in Supabase SQL Editor.
* **GitHub Pages (Frontend only):** Set **Settings → Pages → Source: GitHub Actions** and add Actions variable `VITE_API_URL=https://<your-app>.vercel.app/api`.
* **Android APK:**
  ```sh
  VITE_API_URL=https://<your-app>.vercel.app/api npm run build:apk
  ```

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Roadmap

- [x] Offline-first IndexedDB storage & autosaving drafts
- [x] Sequential sync queue with exponential backoff & Web Lock
- [x] Room QR generator & camera/image scanner
- [x] Offline Chart.js analytics dashboard
- [x] Capacitor 8 Android APK packaging
- [ ] Add Supabase Auth or per-user token for production API protection

See the [open issues](https://github.com/khgngx/University-Field-Survey-PWA-Capacitor/issues) for a full list of proposed features and known issues.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Contributing

Contributions are welcome!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request


<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## License

No explicit license file is currently included in this repository. Contact the author for usage permissions.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Contact

Nguyen Van Khang - [@khgngx](https://github.com/khgngx)

Project Link: [https://github.com/khgngx/University-Field-Survey-PWA-Capacitor](https://github.com/khgngx/University-Field-Survey-PWA-Capacitor)

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Collaborators

<p>
  <a href="https://github.com/khgngx"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/khgngx-dark.png"><img src=".github/assets/khgngx-light.png" width="140" alt="Khang (@khgngx)"></picture></a>&nbsp;&nbsp;&nbsp;<a href="https://antigravity.google/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/anti-dark.png"><img src=".github/assets/anti-light.png" width="140" alt="Anti (Antigravity)"></picture></a>&nbsp;&nbsp;&nbsp;<a href="https://claude.ai/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/claude-dark.png"><img src=".github/assets/claude-light.png" width="140" alt="Claude (Claude Code)"></picture></a>
</p>

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Acknowledgments

* [Dexie.js](https://dexie.org/)
* [Workbox](https://developer.chrome.com/docs/workbox)
* [Capacitor](https://capacitorjs.com/)
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

[forks-shield]: https://img.shields.io/github/forks/khgngx/University-Field-Survey-PWA-Capacitor.svg?style=for-the-badge
[forks-url]: https://github.com/khgngx/University-Field-Survey-PWA-Capacitor/network/members
[stars-shield]: https://img.shields.io/github/stars/khgngx/University-Field-Survey-PWA-Capacitor.svg?style=for-the-badge
[stars-url]: https://github.com/khgngx/University-Field-Survey-PWA-Capacitor/stargazers
[issues-shield]: https://img.shields.io/github/issues/khgngx/University-Field-Survey-PWA-Capacitor.svg?style=for-the-badge
[issues-url]: https://github.com/khgngx/University-Field-Survey-PWA-Capacitor/issues
[product-screenshot]: docs/screenshots/01-wizard-location.jpg
[React-shield]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[Vite-shield]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev/
[Tailwind-shield]: https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[Capacitor-shield]: https://img.shields.io/badge/Capacitor-119EFF?style=for-the-badge&logo=capacitor&logoColor=white
[Capacitor-url]: https://capacitorjs.com/
[Supabase-shield]: https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white
[Supabase-url]: https://supabase.com/
[Vercel-shield]: https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white
[Vercel-url]: https://vercel.com/
