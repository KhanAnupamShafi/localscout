import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { businesses } from "./businesses";
import { createdAtColumn, updatedAtColumn } from "./columns";
import { ownershipClaimStatusEnum } from "./enums";
import { users } from "./users";

export const ownershipClaims = pgTable(
  "ownership_claims",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    status: ownershipClaimStatusEnum("status").default("pending").notNull(),
    message: text("message"),
    reviewedById: uuid("reviewed_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    reviewedAt: timestamp("reviewed_at", {
      withTimezone: true,
      mode: "date",
    }),
    createdAt: createdAtColumn,
    updatedAt: updatedAtColumn,
  },
  (table) => [
    index("ownership_claims_business_id_idx").on(table.businessId),
    index("ownership_claims_user_id_idx").on(table.userId),
    index("ownership_claims_status_idx").on(table.status),
  ],
);

export type OwnershipClaim = typeof ownershipClaims.$inferSelect;
export type NewOwnershipClaim = typeof ownershipClaims.$inferInsert;
