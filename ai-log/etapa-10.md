# Stage 10: AI log

## Tools
- Gemini

## Conversations
- <https://share.gemini.google/W8xevBQtCQue>

## Key requests

### 1. MariaDB Docker Setup, Parameterized Queries, JOIN, and Full CRUD
- Asked: Guide the implementation of Stage 10 for MotoLog by moving in-memory backend storage to MariaDB in Docker and adding full CRUD editing on the detail page.
- Got: `docker-compose.yml`, `.env.example`, `database/schema.sql`, `backend/src/db.js`, parameterized routes with `LEFT JOIN` in `interventii.js` and `categorii.js`, foreign key error handling in `app.js`, reusable `InterventieForm.jsx`, and full edit/delete flow in `InterventieDetaliuPage.jsx`.
- Changed or rejected: -

## What I learned / what did not work
- Configured MariaDB 11.4 via Docker Compose with persistent volumes, healthchecks, and automatic schema initialization (`SET NAMES utf8mb4`).
- Replaced in-memory arrays with `mysql2/promise` connection pools, parameterized queries (`?`) to prevent SQL injection, and `LEFT JOIN` to fetch category names alongside maintenance records.
- Reused `InterventieForm` for both creating and editing items on the detail page (`PATCH /interventii/:id`).