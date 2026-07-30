import { relations } from "drizzle-orm";
import { amenities } from "./amenities";
import { businessAmenities } from "./business-amenities";
import { businessCategories } from "./business-categories";
import { businessEmbeddings } from "./business-embeddings";
import { businesses } from "./businesses";
import { categories } from "./categories";
import { ownershipClaims } from "./ownership-claims";
import { refreshTokens } from "./refresh-tokens";
import { reviewReplies } from "./review-replies";
import { reviews } from "./reviews";
import { searchLogs } from "./search-logs";
import { users } from "./users";

export const amenitiesRelations = relations(amenities, ({ many }) => ({
  businessAmenities: many(businessAmenities),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  businessCategories: many(businessCategories),
}));

export const businessAmenitiesRelations = relations(businessAmenities, ({ one }) => ({
  business: one(businesses, {
    fields: [businessAmenities.businessId],
    references: [businesses.id],
  }),
  amenity: one(amenities, {
    fields: [businessAmenities.amenityId],
    references: [amenities.id],
  }),
}));

export const businessCategoriesRelations = relations(businessCategories, ({ one }) => ({
  business: one(businesses, {
    fields: [businessCategories.businessId],
    references: [businesses.id],
  }),
  category: one(categories, {
    fields: [businessCategories.categoryId],
    references: [categories.id],
  }),
}));

export const usersRelations = relations(users, ({ many }) => ({
  ownedBusinesses: many(businesses),
  ownershipClaims: many(ownershipClaims, { relationName: "claimant" }),
  reviewedOwnershipClaims: many(ownershipClaims, { relationName: "reviewer" }),
  refreshTokens: many(refreshTokens),
  reviews: many(reviews),
  reviewReplies: many(reviewReplies),
  searchLogs: many(searchLogs),
}));

export const refreshTokensRelations = relations(refreshTokens, ({ one }) => ({
  user: one(users, {
    fields: [refreshTokens.userId],
    references: [users.id],
  }),
}));

export const businessesRelations = relations(businesses, ({ one, many }) => ({
  owner: one(users, {
    fields: [businesses.ownerId],
    references: [users.id],
  }),
  embedding: one(businessEmbeddings, {
    fields: [businesses.id],
    references: [businessEmbeddings.businessId],
  }),
  businessAmenities: many(businessAmenities),
  businessCategories: many(businessCategories),
  ownershipClaims: many(ownershipClaims),
  reviews: many(reviews),
  searchLogs: many(searchLogs),
}));

export const businessEmbeddingsRelations = relations(businessEmbeddings, ({ one }) => ({
  business: one(businesses, {
    fields: [businessEmbeddings.businessId],
    references: [businesses.id],
  }),
}));

export const ownershipClaimsRelations = relations(ownershipClaims, ({ one }) => ({
  business: one(businesses, {
    fields: [ownershipClaims.businessId],
    references: [businesses.id],
  }),
  user: one(users, {
    fields: [ownershipClaims.userId],
    references: [users.id],
    relationName: "claimant",
  }),
  reviewedBy: one(users, {
    fields: [ownershipClaims.reviewedById],
    references: [users.id],
    relationName: "reviewer",
  }),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  business: one(businesses, {
    fields: [reviews.businessId],
    references: [businesses.id],
  }),
  user: one(users, {
    fields: [reviews.userId],
    references: [users.id],
  }),
  reply: one(reviewReplies, {
    fields: [reviews.id],
    references: [reviewReplies.reviewId],
  }),
}));

export const reviewRepliesRelations = relations(reviewReplies, ({ one }) => ({
  review: one(reviews, {
    fields: [reviewReplies.reviewId],
    references: [reviews.id],
  }),
  user: one(users, {
    fields: [reviewReplies.userId],
    references: [users.id],
  }),
}));

export const searchLogsRelations = relations(searchLogs, ({ one }) => ({
  user: one(users, {
    fields: [searchLogs.userId],
    references: [users.id],
  }),
  clickedBusiness: one(businesses, {
    fields: [searchLogs.clickedBusinessId],
    references: [businesses.id],
  }),
}));
