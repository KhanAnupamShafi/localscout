import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

export type DrizzleDatabase = NodePgDatabase<typeof schema>;

/**
 * Common database executor accepted by repositories.
 *
 * This is the root Drizzle client as of today and is also used for
 * transaction callbacks. Keeping the alias allows repository
 * signatures to remain stable if Drizzle introduces distinct
 * transaction types in the future.
 */
export type DbExecutor = DrizzleDatabase;
