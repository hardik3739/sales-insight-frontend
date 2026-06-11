# Sales Insight Automator — Frontend

> Next.js 14 · Vercel · Dark-mode SPA

---

## Live URL

🔗 **https://sales-insight-frontend-theta.vercel.app/**

---

## Running Locally

```bash
git clone https://github.com/hardik3739/sales-insight-frontend
cd sales-insight-frontend

# Install deps
npm install

# Copy env
cp .env.local.example .env.local
# Edit NEXT_PUBLIC_API_URL if running backend locally

npm run dev
# → http://localhost:3000
```

## Running via Docker

```bash
docker build -t sales-insight-frontend .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=https://sales-insight-backend.onrender.com \
  sales-insight-frontend
```

---

## Features

- 🗂 **Drag-and-drop file upload** (CSV / XLSX, max 5 MB)
- 🤖 **Rotating loading messages** during AI processing
- 📄 **AI summary displayed inline** + one-click **PDF download**
- 📊 **Key metrics grid**: Revenue, Units, Top Region, Top Category
- 🔒 Client-side validation before hitting the API
- 🌐 Links to live Swagger API docs

---

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Full URL of the FastAPI backend |

See `.env.local.example`.

---

## Tech Stack

- **Next.js 14** App Router
- **TypeScript**
- **Vanilla CSS** — custom dark-theme design system
- **lucide-react** — icon set
- **Vercel** — zero-config deployment
