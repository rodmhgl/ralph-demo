import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { clearUsers } from "../src/store.js";

describe("POST /auth/register", () => {
  beforeEach(() => {
    clearUsers();
  });

  it("should register a new user and return 201", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "test@example.com", password: "password123" });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.email).toBe("test@example.com");
  });

  it("should return 400 when email is missing", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ password: "password123" });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it("should return 400 when password is missing", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "test@example.com" });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it("should return 400 when password is too short", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "test@example.com", password: "short" });

    expect(res.status).toBe(400);
    expect(res.body.error).toContain("8 characters");
  });

  it("should return 400 when email format is invalid", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "not-an-email", password: "password123" });

    expect(res.status).toBe(400);
    expect(res.body.error).toContain("email");
  });

  it("should return 409 when email is already registered", async () => {
    await request(app)
      .post("/auth/register")
      .send({ email: "dupe@example.com", password: "password123" });

    const res = await request(app)
      .post("/auth/register")
      .send({ email: "dupe@example.com", password: "password456" });

    expect(res.status).toBe(409);
    expect(res.body.error).toContain("already registered");
  });
});
