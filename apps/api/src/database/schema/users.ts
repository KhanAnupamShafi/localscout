import { index, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAtColumn, deletedAtColumn, updatedAtColumn } from "./columns";
import { userRoleEnum } from "./enums";

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    role: userRoleEnum("role").notNull().default("user"),
    createdAt: createdAtColumn,
    updatedAt: updatedAtColumn,
    deletedAt: deletedAtColumn,
  },
  (table) => [index("users_role_idx").on(table.role)],
);

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
