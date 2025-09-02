# Frontend — Notes App

This is the frontend of the Notes App, built with **React + Vite**.

## 🚀 Tech Stack

- React 18
- Vite
- Material UI (if used)
- Node.js 20.x, npm 10.x

## ▶️ Development

To run locally (without Docker):

```bash
cd frontend
npm install
npm run dev
```

Default dev server: `http://localhost:5173`

The app expects the API base URL in an environment variable:

```
VITE_API_BASE=http://localhost:4000/api
```

## ▶️ Production (Docker)

The Dockerfile builds the app with Vite and serves it on port 80 (exposed as 8080 in `docker-compose.yml`).

```bash
docker build -t notes-frontend ./frontend
docker run -p 8080:80 notes-frontend
```

Then visit: `http://localhost:8080`

---

## 📖 Features

- Create, edit, delete notes
- Archive/unarchive notes
- List active/archived notes
- Add/remove categories and filter notes by category
