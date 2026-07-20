import {
  boolean,
  index,
  integer,
  numeric,
  pgTable,
  text,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { createdAtColumn, deletedAtColumn, updatedAtColumn } from "./columns";
import { geometryPoint } from "./geometry";
import { users } from "./users";

export const businesses = pgTable(
  "businesses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").references(() => users.id, {
      onDelete: "set null",
    }),
    name: varchar("name", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    description: text("description"),
    addressLine1: varchar("address_line1", { length: 255 }),
    addressLine2: varchar("address_line2", { length: 255 }),
    city: varchar("city", { length: 120 }),
    state: varchar("state", { length: 120 }),
    postalCode: varchar("postal_code", { length: 32 }),
    country: varchar("country", { length: 2 }).default("US").notNull(),
    location: geometryPoint("location"),
    phone: varchar("phone", { length: 32 }),
    website: varchar("website", { length: 512 }),
    averageRating: numeric("average_rating", { precision: 2, scale: 1 }).default("0.0").notNull(),
    reviewCount: integer("review_count").default(0).notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: createdAtColumn,
    updatedAt: updatedAtColumn,
    deletedAt: deletedAtColumn,
  },
  (table) => [
    index("businesses_owner_id_idx").on(table.ownerId),
    index("businesses_city_idx").on(table.city),
    index("businesses_is_active_idx").on(table.isActive),
    index("businesses_location_idx").using("gist", table.location),
  ],
);

export type Business = typeof businesses.$inferSelect;
export type NewBusiness = typeof businesses.$inferInsert;
