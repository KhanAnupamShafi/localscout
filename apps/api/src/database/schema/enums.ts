import { pgEnum } from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["user", "business_owner", "administrator"]);

export const ownershipClaimStatusEnum = pgEnum("ownership_claim_status", [
  "pending",
  "approved",
  "rejected",
]);

export const reviewStatusEnum = pgEnum("review_status", ["published", "hidden", "pending"]);
