import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
import app from "../src/app.js";
import { clearUsers } from "../src/store.js";

const TEST_USER = { email: "login@example.com", password: "password123" };

describe("POST /auth/login", () => {
  beforeEach(async () => {
    clearUsers();
    await request(app).post("/auth/register").send(TEST_USER);
  });

  it("should return a JWT token on valid credentials", async () => {
    const res = await request(app).post("/auth/login").send(TEST_USER);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");

    const decoded = jwt.verify(res.body.token, "dev-secret") as Record<
      string,
      unknown
    >;
    expect(decoded.email).toBe(TEST_USER.email);
    expect(decoded.userId).toBeDefined();
  });

  it("should return 401 for wrong password", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: TEST_USER.email, password: "wrongpassword" });

    expect(res.status).toBe(401);
    expect(res.body.error).toContain("Invalid credentials");
  });

  it("should return 401 for nonexistent user", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "nobody@example.com", password: "password123" });

    expect(res.status).toBe(401);
    expect(res.body.error).toContain("Invalid credentials");
  });

  it("should return 400 when email is missing", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ password: "password123" });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it("should return 400 when password is missing", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: TEST_USER.email });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});
