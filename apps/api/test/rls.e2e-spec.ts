import { type INestApplication } from "@nestjs/common";
import { Test, type TestingModule } from "@nestjs/testing";
import * as bcrypt from "bcrypt";
import { eq } from "drizzle-orm";
import type { App } from "supertest/types";
import { AppModule } from "../src/app.module";
import { DatabaseService } from "../src/database/database.service";
import { businesses } from "../src/database/schema/businesses";
import { users } from "../src/database/schema/users";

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

describe("Row-level security (e2e)", () => {
  let app: INestApplication<App>;
  let database: DatabaseService;

  beforeEach(async () => {
    applyTestEnv();

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    database = moduleFixture.get(DatabaseService);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it("blocks non-owners from updating businesses and allows owners", async () => {
    const passwordHash = await bcrypt.hash("SecurePass123!", 4);
    const suffix = Date.now();

    const [owner, otherUser] = await database.db
      .insert(users)
      .values([
        {
          email: `rls-owner-${suffix}@example.com`,
          passwordHash,
          role: "business_owner",
        },
        {
          email: `rls-other-${suffix}@example.com`,
          passwordHash,
          role: "user",
        },
      ])
      .returning();

    const business = await database.withRlsContext({ bypass: true }, async (tx) => {
      const [createdBusiness] = await tx
        .insert(businesses)
        .values({
          name: `RLS Test Cafe ${suffix}`,
          slug: `rls-test-cafe-${suffix}`,
          ownerId: owner.id,
          isActive: true,
        })
        .returning();

      return createdBusiness;
    });

    const blockedUpdate = await database.withRlsContext(
      { userId: otherUser.id, role: "user" },
      async (tx) =>
        tx
          .update(businesses)
          .set({ name: "Blocked Update" })
          .where(eq(businesses.id, business.id))
          .returning(),
    );

    expect(blockedUpdate).toHaveLength(0);

    const allowedUpdate = await database.withRlsContext(
      { userId: owner.id, role: "business_owner" },
      async (tx) =>
        tx
          .update(businesses)
          .set({ name: "Owner Update" })
          .where(eq(businesses.id, business.id))
          .returning(),
    );

    expect(allowedUpdate).toHaveLength(1);
    expect(allowedUpdate[0]?.name).toBe("Owner Update");

    await database.withRlsContext({ bypass: true }, async (tx) => {
      await tx.delete(businesses).where(eq(businesses.id, business.id));
      await tx.delete(users).where(eq(users.id, owner.id));
      await tx.delete(users).where(eq(users.id, otherUser.id));
    });
  });
});
