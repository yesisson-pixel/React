# React Sound Buttons

A tiny React app with buttons that play tones. Intended for deployment to Vercel or running locally.

Quick start (PowerShell):

```powershell
# Install dependencies
npm install

# Run development server
npm run dev

# Build production assets
npm run build

# Preview the production build locally (Vite preview)
npm run preview

# Start the Node server that serves the built files
npm run start
```

Deploy to Vercel:

1. (Optional) Install the Vercel CLI globally:

```powershell
npm i -g vercel
```

2. From the project root run:

```powershell
vercel
```

Notes:

- `server/index.js` listens on `process.env.PORT`, so Vercel or other hosts can set the port for you.
- The `api/ping.js` file is a Vercel Serverless function you can use to sanity-check the deployment at `/api/ping`.
- The Web Audio API requires a user gesture to unlock audio in browsers; this app triggers audio on button clicks.
