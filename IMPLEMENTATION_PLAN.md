# Implementation Plan

**Project:** User Authentication API
**Spec:** [specs/user-auth.md](specs/user-auth.md)

## Tasks

### Task 1 — Project Scaffolding & Types
- **Status:** pending
- **Files:** `package.json`, `tsconfig.json`, `vitest.config.ts`, `src/types.ts`, `src/store.ts`
- **Description:** Initialize the Node.js project with TypeScript, Vitest, and Express dependencies. Define the `User` interface and implement the in-memory store with `addUser`, `findByEmail`, `findById`, and `clearUsers` functions.

### Task 2 — User Registration Endpoint
- **Status:** pending
- **Files:** `src/routes/auth.ts`, `src/app.ts`, `src/index.ts`, `tests/register.test.ts`
- **Description:** Implement `POST /auth/register` — validate email/password, hash password with bcrypt, store user, return 201 with user ID and email. Write tests covering success, duplicate email (409), and missing fields (400).

### Task 3 — User Login Endpoint
- **Status:** pending
- **Files:** `src/routes/auth.ts` (updated), `tests/login.test.ts`
- **Description:** Implement `POST /auth/login` — verify credentials against the store, compare password with bcrypt, return a signed JWT on success. Write tests covering success (200), wrong password (401), nonexistent user (401), and missing fields (400).

### Task 4 — Input Validation Middleware
- **Status:** pending
- **Files:** `src/middleware/validate.ts`, `tests/validation.test.ts`
- **Description:** Extract validation logic into reusable middleware. Validate email format with regex, enforce password minimum length (8 chars). Apply to register and login routes. Write tests covering all validation edge cases.

### Task 5 — JWT Verification & /auth/me
- **Status:** pending
- **Files:** `src/middleware/authenticate.ts`, `tests/token.test.ts`
- **Description:** Implement JWT verification middleware that extracts the Bearer token, verifies it, and attaches `req.user`. Add `GET /auth/me` endpoint returning the authenticated user's profile. Write tests for valid token, expired token, missing token, and malformed token.

### Task 6 — Password Reset Endpoints
- **Status:** pending
- **Files:** `src/routes/auth.ts` (updated), `tests/password-reset.test.ts`
- **Description:** Implement `POST /auth/forgot-password` (generates a reset token stored in-memory) and `POST /auth/reset-password` (validates the token and updates the password hash). Write tests covering the full reset flow, invalid tokens, and expired tokens.

### Task 7 — Rate Limiting & Error Handling
- **Status:** pending
- **Files:** `src/middleware/rate-limit.ts`, `tests/rate-limit.test.ts`
- **Description:** Implement a per-IP rate limiter (10 requests/minute) for auth endpoints. Add global error handling middleware that catches unhandled errors and returns consistent `{ error: string }` responses. Write tests verifying rate limit triggers at threshold.
