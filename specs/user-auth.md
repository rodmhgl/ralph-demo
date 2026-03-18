# Feature Spec: User Authentication API

## Overview

A REST API providing user registration, login, and token-based authentication using Express.js with an in-memory store.

## Endpoints

### POST /auth/register

Register a new user account.

**Request body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Success response (201):**
```json
{
  "id": "uuid",
  "email": "user@example.com"
}
```

**Error responses:**
- `400` — Missing or invalid email/password
- `409` — Email already registered

**Validation rules:**
- Email must be a valid email format.
- Password must be at least 8 characters.
- Password is hashed with bcrypt (salt rounds: 10) before storage.

### POST /auth/login

Authenticate a user and receive a JWT token.

**Request body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Success response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Error responses:**
- `400` — Missing email or password
- `401` — Invalid credentials

**Token payload:**
```json
{
  "userId": "uuid",
  "email": "user@example.com"
}
```

**Token config:**
- Algorithm: HS256
- Secret: `JWT_SECRET` env var (default: `"dev-secret"`)
- Expiry: 1 hour

### GET /auth/me (Task 5)

Return the authenticated user's profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Success response (200):**
```json
{
  "id": "uuid",
  "email": "user@example.com"
}
```

**Error responses:**
- `401` — Missing or invalid token

### POST /auth/forgot-password (Task 6)

Initiate a password reset.

**Request body:**
```json
{
  "email": "user@example.com"
}
```

**Success response (200):**
```json
{
  "message": "If the email exists, a reset token has been generated.",
  "resetToken": "uuid"
}
```

### POST /auth/reset-password (Task 6)

Reset password using a reset token.

**Request body:**
```json
{
  "resetToken": "uuid",
  "newPassword": "newsecurepassword123"
}
```

**Success response (200):**
```json
{
  "message": "Password reset successful."
}
```

## Data Model

```typescript
interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}
```

## Storage

- In-memory `Map<string, User>` keyed by user ID.
- `findByEmail(email: string)` helper for lookups.
- `clearUsers()` function for test isolation.

## Middleware (Tasks 4-5)

### Input Validation (Task 4)
- Validate request body before route handlers.
- Return `400` with `{ error: string }` for invalid input.
- Validate email format and password length.

### JWT Authentication (Task 5)
- Extract token from `Authorization: Bearer <token>` header.
- Verify token and attach `req.user` with decoded payload.
- Return `401` for missing or invalid tokens.

## Rate Limiting (Task 7)
- Limit auth endpoints to 10 requests per minute per IP.
- Return `429` with `{ error: "Too many requests" }`.
