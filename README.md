
# InsightAssist (Frontend)

Lightweight React frontend for InsightAssist — a team collaboration and reporting dashboard. This repository contains the UI-only client built with React, Tailwind CSS (dev), and React Router. It expects a running backend API (see Backend section).

**Quick Start**

Prerequisites:
- Node.js 18+ (recommended)
- npm 9+ or yarn

Install dependencies:

```bash
npm install
```

Run in development:

```bash
npm start
```

Build for production:

```bash
npm run build
```

Run tests:

```bash
npm test
```

**Environment**
Create a `.env` file in the project root (or use your host's environment). The frontend expects an API base URL variable. Example:

```
REACT_APP_API_BASE_URL=http://localhost:5000
```

Use the correct backend address/port matching your backend server.

**Backend**
This frontend is designed to work with the InsightAssist backend. Backend source and instructions are in the repository:

https://github.com/nimeshahendahewa/insightassist-backend.git

Clone and run the backend, then set `REACT_APP_API_BASE_URL` to the backend host so the frontend can communicate with it.

**Project Structure (important files)**
- `src/` — React source files
	- `components/` — UI components (Chatbot, Header, Sidebar, Dashboard pages, Team collaboration components)
	- `contexts/` — React contexts for auth, theme, notifications
	- `pages/` — `Dashboard`, `Login`, `Signup`
	- `services/` — API integration helpers (e.g., `reportService.js`, `teamCollaborationService.js`)
- `public/` — static public assets
- `build/` — production build output (generated)

**Key npm scripts**
- `start` — Runs the app in development mode (`react-scripts start`)
- `build` — Bundles the app for production (`react-scripts build`)
- `test` — Runs the test suite (`react-scripts test`)
- `eject` — Ejects CRA config (`react-scripts eject`)

**Dependencies**
This project uses React 19, React Router, Axios for HTTP, and Tailwind CSS (dev dependency). See `package.json` for full versions.

**Deployment**
1. Set `REACT_APP_API_BASE_URL` to the production backend URL.
2. Run `npm run build` and serve the generated `build/` folder using a static host (Netlify, Vercel, GitHub Pages with proper config, or a Node/static server).

**Contributing**
- Fork and open a PR with a clear description of changes.
- Keep UI changes small and include screenshots if the change is visual.

**Notes & Next Steps**
- Add a small `.env.example` file documenting required env variables.
- Add CI to run tests and build the app on push.

**License**
This project does not include a license file. Add a license (e.g., MIT) if you want to permit reuse.

