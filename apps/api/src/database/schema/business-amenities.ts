import { index, pgTable, primaryKey, uuid } from "drizzle-orm/pg-core";
import { amenities } from "./amenities";
import { businesses } from "./businesses";
import { createdAtColumn } from "./columns";

export const businessAmenities = pgTable(
  "business_amenities",
  {
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    amenityId: uuid("amenity_id")
      .notNull()
      .references(() => amenities.id, { onDelete: "cascade" }),
    createdAt: createdAtColumn,
  },
  (table) => [
    primaryKey({ columns: [table.businessId, table.amenityId] }),
    index("business_amenities_business_id_idx").on(table.businessId),
    index("business_amenities_amenity_id_idx").on(table.amenityId),
  ],
);

export type BusinessAmenity = typeof businessAmenities.$inferSelect;
export type NewBusinessAmenity = typeof businessAmenities.$inferInsert;
