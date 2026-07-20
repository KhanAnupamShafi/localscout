import { index, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAtColumn, updatedAtColumn } from "./columns";

export const amenities = pgTable(
  "amenities",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: varchar("slug", { length: 64 }).notNull().unique(),
    label: varchar("label", { length: 120 }).notNull(),
    createdAt: createdAtColumn,
    updatedAt: updatedAtColumn,
  },
  (table) => [index("amenities_slug_idx").on(table.slug)],
);

export type Amenity = typeof amenities.$inferSelect;
export type NewAmenity = typeof amenities.$inferInsert;
