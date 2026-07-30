import { type INestApplication, ValidationPipe } from "@nestjs/common";
import { Test, type TestingModule } from "@nestjs/testing";
import request from "supertest";
import type { App } from "supertest/types";
import { AppModule } from "../src/app.module";

const testEnv = {
  NODE_ENV: "test",
  PORT: "3001",
  DATABASE_URL: "postgresql://localscout:localscout@localhost:5434/localscout",
  REDIS_URL: "redis://localhost:6379",
  JWT_ACCESS_SECRET: "test-access-secret-minimum-32-characters",
  JWT_REFRESH_SECRET: "test-refresh-secret-minimum-32-characters",
  JWT_ACCESS_EXPIRES_IN: "15m",
  JWT_REFRESH_EXPIRES_IN: "7d",
} as const;

const applyTestEnv = (): void => {
  for (const [key, value] of Object.entries(testEnv)) {
    process.env[key] = value;
  }
};

describe("AuthController (e2e)", () => {
  let app: INestApplication<App>;
  const uniqueEmail = `auth-e2e-${Date.now()}@example.com`;
  const password = "SecurePass123!";

  beforeEach(async () => {
    applyTestEnv();

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix("api");
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it("registers, returns profile, refreshes tokens, and logs out", async () => {
    const registerResponse = await request(app.getHttpServer())
      .post("/api/auth/register")
      .send({ email: uniqueEmail, password })
      .expect(201);

    expect(registerResponse.body).toMatchObject({
      email: uniqueEmail,
      role: "user",
    });
    expect(typeof registerResponse.body.id).toBe("string");
    expect(typeof registerResponse.body.accessToken).toBe("string");
    expect(typeof registerResponse.body.refreshToken).toBe("string");

    const { accessToken, refreshToken } = registerResponse.body;

    const profileResponse = await request(app.getHttpServer())
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${accessToken}`)
      .expect(200);

    expect(profileResponse.body).toMatchObject({
      email: uniqueEmail,
      role: "user",
    });

    const refreshResponse = await request(app.getHttpServer())
      .post("/api/auth/refresh")
      .send({ refreshToken })
      .expect(200);

    expect(refreshResponse.body.email).toBe(uniqueEmail);
    expect(refreshResponse.body.refreshToken).not.toBe(refreshToken);

    await request(app.getHttpServer())
      .post("/api/auth/logout")
      .set("Authorization", `Bearer ${refreshResponse.body.accessToken}`)
      .expect(204);

    await request(app.getHttpServer())
      .post("/api/auth/refresh")
      .send({ refreshToken: refreshResponse.body.refreshToken })
      .expect(401);
  });

  it("rejects unauthenticated access to /api/auth/me", async () => {
    await request(app.getHttpServer()).get("/api/auth/me").expect(401);
  });
});
