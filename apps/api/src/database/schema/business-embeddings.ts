import { index, pgTable, uuid, varchar, vector } from "drizzle-orm/pg-core";
import { businesses } from "./businesses";
import { createdAtColumn, updatedAtColumn } from "./columns";

export const businessEmbeddings = pgTable(
  "business_embeddings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    businessId: uuid("business_id")
      .notNull()
      .unique()
      .references(() => businesses.id, { onDelete: "cascade" }),
    embedding: vector("embeddings", { dimensions: 1536 }).notNull(),
    model: varchar("model", { length: 64 })
      .default("text-embedding-3-small")
      .notNull(),
    createdAt: createdAtColumn,
    updatedAt: updatedAtColumn,
  },
  (table) => [
    index("business_embeddings_business_id_idx").on(table.businessId),
    index("business_embeddings_embedding_idx").using(
      "hnsw",
      table.embedding.op("vector_cosine_ops"),
    ),
  ],
);

export type BusinessEmbedding = typeof businessEmbeddings.$inferSelect;
export type NewBusinessEmbedding = typeof businessEmbeddings.$inferInsert;
