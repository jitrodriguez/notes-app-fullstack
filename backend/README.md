# Backend — Notes App

This is the backend of the Notes App, built with **NestJS + Prisma**.

## 🚀 Tech Stack

- NestJS
- Prisma ORM
- PostgreSQL 16
- Node.js 20.x, npm 10.x

## ▶️ Development

To run locally (without Docker):

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run start:dev
```

The API will start at: `http://localhost:4000`

## ▶️ Environment Variables

Example `.env`:

```
PORT=4000
DATABASE_URL=postgresql://notes_user:notes_pass@localhost:5432/notes_db?schema=public
CORS_ORIGIN=http://localhost:5173,http://localhost:8080
```

## ▶️ API Endpoints

Base URL: `http://localhost:4000/api`

- `POST /notes` → create note
- `GET /notes` → list notes (filter: `?archived=true|false`)
- `PATCH /notes/:id` → update
- `DELETE /notes/:id` → delete
- `PATCH /notes/:id/archive` → archive
- `PATCH /notes/:id/unarchive` → unarchive

### Categories (Phase 2)
- `POST /categories` → create category
- `GET /categories` → list categories
- `POST /notes/:id/categories/:categoryId` → add category to note
- `DELETE /notes/:id/categories/:categoryId` → remove category
- `GET /notes?categoryIds=1,2` → filter notes by categories

## ▶️ Healthcheck

- `GET /health` → `{ "status": "ok" }`

This endpoint is used by the Docker healthcheck.

---

## 🧪 Testing

- Unit & e2e tests with Jest + Supertest:
```bash
npm run test
npm run test:e2e
```
