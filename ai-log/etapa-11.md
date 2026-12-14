# Stage 11: AI log

## Tools
- Gemini

## Conversations
- <https://share.gemini.google/y5oKWYsN1XHl>

## Key requests

### 1. User Accounts, Bcrypt Password Hashing, JWT Middleware, and Protected Routes
- Asked: Guide the implementation of Stage 11 for MotoLog: add user registration and login with bcrypt and JWT, protect backend routes with ownership enforcement, and add AuthContext, ProtectedRoute, LoginPage, and RegisterPage in React.
- Got: `backend/src/routes/auth.js`, `backend/src/middleware/auth.js`, `JWT_SECRET` startup check in `server.js`, `req.user.id` ownership filtering in `interventii.js`, demo users with bcrypt hashes in `database/schema.sql`, token handling in `api.js`, `AuthContext.jsx`, `ProtectedRoute.jsx`, `LoginPage.jsx`, `RegisterPage.jsx`, and updated `Layout.jsx`.
- Changed or rejected: -

## What I learned / what did not work
- Learned how to hash passwords with `bcryptjs` (`cost = 10`) and verify them without storing plaintext passwords, returning generic 401 messages on failed login attempts.
- Implemented JWT signing (`jwt.sign`) and middleware verification (`requireAuth`) so `user_id` always comes from the verified token (`req.user.id`) rather than client input.
- Built `AuthContext` and `ProtectedRoute` in React to persist sessions via `/auth/me`, redirect unauthenticated visitors to `/login`, and restore the requested URL after login.