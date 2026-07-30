import { Injectable, type OnModuleDestroy } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import type { Env } from "../config/env.schema";
import type { DbExecutor, DrizzleDatabase } from "./drizzle";
import type { RlsContext } from "./rls.context";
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

  /**
   * Runs work inside a transaction with PostgreSQL RLS session variables set.
   * Call only from services that touch RLS-protected tables (`reviews`, `businesses`, `ownership_claims`).
   * Auth and other non-RLS paths use `database.db` directly.
   */
  withRlsContext = async <T>(
    context: RlsContext,
    callback: (executor: DbExecutor) => Promise<T>,
  ): Promise<T> => {
    return this.db.transaction(async (tx) => {
      await this.applyRlsContext(tx, context);
      return callback(tx);
    });
  };

  private applyRlsContext = async (
    tx: DbExecutor,
    context: RlsContext,
  ): Promise<void> => {
    const bypass =
      context.bypass === true || context.role === "administrator"
        ? "true"
        : "false";
    await tx.execute(
      sql`select set_config('app.user_role', ${context.role ?? ""}, true)`,
    );
    await tx.execute(
      sql`select set_config('app.current_user_id', ${context.userId ?? ""}, true)`,
    );
    await tx.execute(sql`select set_config('app.bypass_rls', ${bypass}, true)`);
  };

  onModuleDestroy = (): void => {
    void this.pool.end();
  };
}
