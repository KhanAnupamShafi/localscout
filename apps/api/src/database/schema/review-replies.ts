import { index, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { createdAtColumn, deletedAtColumn, updatedAtColumn } from "./columns";
import { reviews } from "./reviews";
import { users } from "./users";

export const reviewReplies = pgTable(
  "review_replies",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    reviewId: uuid("review_id")
      .notNull()
      .unique()
      .references(() => reviews.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    content: text("content").notNull(),
    createdAt: createdAtColumn,
    updatedAt: updatedAtColumn,
    deletedAt: deletedAtColumn,
  },
  (table) => [
    index("review_replies_review_id_idx").on(table.reviewId),
    index("review_replies_user_id_idx").on(table.userId),
  ],
);

export type ReviewReply = typeof reviewReplies.$inferSelect;
export type NewReviewReply = typeof reviewReplies.$inferInsert;
