# Vaibhav Rathod - Full Stack Portfolio

React + Vite frontend and Node.js + Express backend.

## Fixed in this version
- Removed the `lucide-react` dependency that could cause the GitHub/icon import to break the React app.
- GitHub, LinkedIn, mail and other icons are now built into the app as inline SVGs.
- Frontend now has local fallback profile/projects/skills data, so a stopped backend does **not** produce a blank white page.
- Professional profile photo is included at `client/public/vaibhav-profile.png`.
- Contact form still uses the Express backend when it is running.

## Run
Open the project root in VS Code terminal:

```bash
npm run install-all
npm run dev
```

Then open:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

If you only want to test the frontend, run:

```bash
cd client
npm install
npm run dev
```

The portfolio will still display even if the backend is not running.
"# vaibhav-2-portfolio" 
