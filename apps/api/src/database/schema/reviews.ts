import { index, integer, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { businesses } from "./businesses";
import { createdAtColumn, deletedAtColumn, updatedAtColumn } from "./columns";
import { reviewStatusEnum } from "./enums";
import { users } from "./users";

export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    rating: integer("rating").notNull(),
    content: text("content").notNull(),
    status: reviewStatusEnum("status").default("published").notNull(),
    createdAt: createdAtColumn,
    updatedAt: updatedAtColumn,
    deletedAt: deletedAtColumn,
  },
  (table) => [
    index("reviews_business_id_idx").on(table.businessId),
    index("reviews_user_id_idx").on(table.userId),
    index("reviews_status_idx").on(table.status),
  ],
);

export type Review = typeof reviews.$inferSelect;
export type NewReview = typeof reviews.$inferInsert;
