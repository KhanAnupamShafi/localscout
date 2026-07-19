import { Injectable, type OnModuleDestroy } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import type { Env } from "../config/env.schema";
import type { DrizzleDatabase } from "./drizzle";
import * as schema from "./schema";

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  readonly pool: Pool;
  readonly db: DrizzleDatabase;

  constructor(config: ConfigService<Env, true>) {
    this.pool = new Pool({
      connectionString: config.getOrThrow("DATABASE_URL", { infer: true }),
    });

    this.db = drizzle(this.pool, {
      schema,
      casing: "snake_case",
    });
  }

  onModuleDestroy(): void {
    void this.pool.end();
  }
}
