# Vercel Deployment Guide for Lexis AI

This project is fully configured for seamless deployment to **Vercel** with a zero-config setup supporting both the Vite React frontend and the Express/Node.js Serverless API.

---

## 1. Architecture Overview

- **Frontend**: Built with Vite and React into static files in `dist/`.
- **Backend API**: Powered by an Express application hosted as a Vercel Serverless Function under `api/index.ts`.
- **Routing (`vercel.json`)**:
  - `/api/*` requests route directly to the `api/index.ts` serverless handler.
  - Client-side navigation (`/*`) rewrites to `/index.html` for single-page app (SPA) routing.
  - Serverless function duration is configured to 60s with 1024MB RAM to allow generous time for AI synthesis and document processing.

---

## 2. Option A: Deploy via GitHub (Recommended)

1. **Push your repository** to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your repository.
4. In the project configuration:
   - **Framework Preset**: `Vite` (automatically detected)
   - **Root Directory**: `./` (leave default)
   - **Build Command**: `vite build` (or leave default, defined in `vercel.json`)
   - **Output Directory**: `dist` (defined in `vercel.json`)
5. Under **Environment Variables**, add:
   - `GEMINI_API_KEY`: Your Google Gemini API key.
6. Click **Deploy**.

---

## 3. Option B: Deploy via Vercel CLI

1. Install the Vercel CLI if you haven't already:
   ```bash
   npm i -g vercel
   ```
2. Log in to Vercel:
   ```bash
   vercel login
   ```
3. Deploy the project:
   ```bash
   vercel
   ```
4. Set the environment variable:
   ```bash
   vercel env add GEMINI_API_KEY
   ```
5. Deploy to production:
   ```bash
   vercel --prod
   ```

---

## 4. Key Configuration Files

- **`vercel.json`**:
  ```json
  {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "framework": "vite",
    "buildCommand": "vite build",
    "outputDirectory": "dist",
    "functions": {
      "api/index.ts": {
        "maxDuration": 60,
        "memory": 1024
      }
    },
    "rewrites": [
      {
        "source": "/api/(.*)",
        "destination": "/api"
      },
      {
        "source": "/(.*)",
        "destination": "/index.html"
      }
    ]
  }
  ```

- **`api/index.ts`**:
  Exports the modular Express application so Vercel can run it as a serverless function with built-in CORS, RAG extraction, and study studio generation endpoints.

- **`.vercelignore`**:
  Excludes `node_modules`, `.git`, and local `.env` files from build uploads for fast deployments.
