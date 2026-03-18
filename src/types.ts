export interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface UserResponse {
  id: string;
  email: string;
}

export interface TokenPayload {
  userId: string;
  email: string;
}

export interface ErrorResponse {
  error: string;
}
