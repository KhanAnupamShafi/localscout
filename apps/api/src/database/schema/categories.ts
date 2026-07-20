import { index, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAtColumn, updatedAtColumn } from "./columns";

export const categories = pgTable(
  "categories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: varchar("slug", { length: 64 }).notNull().unique(),
    label: varchar("label", { length: 120 }).notNull(),
    createdAt: createdAtColumn,
    updatedAt: updatedAtColumn,
  },
  (table) => [index("categories_slug_idx").on(table.slug)],
);

export type Category = typeof categories.$inferSelect;
export type NewCategory = typeof categories.$inferInsert;
