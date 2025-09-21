# Orion Vercel MVP (Eden + OpenAI, 2 keys)
No Zapier. No webhooks. Next.js app for your Social Media Studio.

## ENV (Vercel → Project → Settings → Environment Variables)
- `EDEN_API_KEY` (required)
- `OPENAI_API_KEY` (required)
- `ALLOWED_ORIGINS` = `https://flowsonline.wixstudio.com,https://www.flowsonline.com` (optional)
- `ORION_SHARED_SECRET` (optional; if you later gate Wix→Vercel)

## Deploy
1) Create a GitHub repo and upload this folder, or drag-and-drop on Vercel.
2) Import to Vercel → Framework: Next.js → Deploy.
3) Add env vars above → **Redeploy**.
4) Visit `/api/health` → `{ok:true}`.

## API
- `POST /api/voiceover`  → {script, copyVariants[], hashtags[]}
- `POST /api/render`     → starts Eden job → {jobId, status}
- `GET  /api/status?id=` → Eden job status

## UI
Centered Orion, typewriter prompt, glowing elastic monitor, phone preview shell.
Steps 1–9 in your v10+ order. Wire uploads and stock later.
