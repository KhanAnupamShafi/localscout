import { index, integer, jsonb, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { businesses } from "./businesses";
import { createdAtColumn } from "./columns";
import { users } from "./users";

export const searchLogs = pgTable(
  "search_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    query: text("query").notNull(),
    filters: jsonb("filters"),
    resultCount: integer("result_count").default(0).notNull(),
    clickedBusinessId: uuid("clicked_business_id").references(() => businesses.id, {
      onDelete: "set null",
    }),
    clickedPosition: integer("clicked_position"),
    latencyMs: integer("latency_ms"),
    createdAt: createdAtColumn,
  },
  (table) => [
    index("search_logs_user_id_idx").on(table.userId),
    index("search_logs_clicked_business_id_idx").on(table.clickedBusinessId),
    index("search_logs_created_at_idx").on(table.createdAt),
  ],
);

export type SearchLog = typeof searchLogs.$inferSelect;
export type NewSearchLog = typeof searchLogs.$inferInsert;
