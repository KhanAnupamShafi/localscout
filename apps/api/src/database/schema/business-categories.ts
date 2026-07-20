import { index, pgTable, primaryKey, uuid } from "drizzle-orm/pg-core";
import { businesses } from "./businesses";
import { categories } from "./categories";
import { createdAtColumn } from "./columns";

export const businessCategories = pgTable(
  "business_categories",
  {
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    categoryId: uuid("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "cascade" }),
    createdAt: createdAtColumn,
  },
  (table) => [
    primaryKey({ columns: [table.businessId, table.categoryId] }),
    index("business_categories_business_id_idx").on(table.businessId),
    index("business_categories_category_id_idx").on(table.categoryId),
  ],
);

export type BusinessCategory = typeof businessCategories.$inferSelect;
export type NewBusinessCategory = typeof businessCategories.$inferInsert;
