CREATE SCHEMA IF NOT EXISTS "app";--> statement-breakpoint
CREATE OR REPLACE FUNCTION "app"."rls_bypass"() RETURNS boolean
LANGUAGE sql
STABLE
AS $$
  SELECT coalesce(current_setting('app.bypass_rls', true), 'false') = 'true';
$$;--> statement-breakpoint
CREATE OR REPLACE FUNCTION "app"."current_user_id"() RETURNS uuid
LANGUAGE sql
STABLE
AS $$
  SELECT nullif(current_setting('app.current_user_id', true), '')::uuid;
$$;--> statement-breakpoint
ALTER TABLE "reviews" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "reviews" FORCE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY "reviews_select_policy" ON "reviews"
  AS PERMISSIVE
  FOR SELECT
  TO PUBLIC
  USING (
    "app"."rls_bypass"()
    OR "user_id" = "app"."current_user_id"()
    OR ("status" = 'published' AND "deleted_at" IS NULL)
  );--> statement-breakpoint
CREATE POLICY "reviews_insert_policy" ON "reviews"
  AS PERMISSIVE
  FOR INSERT
  TO PUBLIC
  WITH CHECK (
    "app"."rls_bypass"()
    OR "user_id" = "app"."current_user_id"()
  );--> statement-breakpoint
CREATE POLICY "reviews_update_policy" ON "reviews"
  AS PERMISSIVE
  FOR UPDATE
  TO PUBLIC
  USING (
    "app"."rls_bypass"()
    OR "user_id" = "app"."current_user_id"()
  )
  WITH CHECK (
    "app"."rls_bypass"()
    OR "user_id" = "app"."current_user_id"()
  );--> statement-breakpoint
CREATE POLICY "reviews_delete_policy" ON "reviews"
  AS PERMISSIVE
  FOR DELETE
  TO PUBLIC
  USING (
    "app"."rls_bypass"()
    OR "user_id" = "app"."current_user_id"()
  );--> statement-breakpoint
ALTER TABLE "businesses" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "businesses" FORCE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY "businesses_select_policy" ON "businesses"
  AS PERMISSIVE
  FOR SELECT
  TO PUBLIC
  USING (
    "app"."rls_bypass"()
    OR "owner_id" = "app"."current_user_id"()
    OR ("is_active" = true AND "deleted_at" IS NULL)
  );--> statement-breakpoint
CREATE POLICY "businesses_insert_policy" ON "businesses"
  AS PERMISSIVE
  FOR INSERT
  TO PUBLIC
  WITH CHECK ("app"."rls_bypass"());--> statement-breakpoint
CREATE POLICY "businesses_update_policy" ON "businesses"
  AS PERMISSIVE
  FOR UPDATE
  TO PUBLIC
  USING (
    "app"."rls_bypass"()
    OR "owner_id" = "app"."current_user_id"()
  )
  WITH CHECK (
    "app"."rls_bypass"()
    OR "owner_id" = "app"."current_user_id"()
  );--> statement-breakpoint
CREATE POLICY "businesses_delete_policy" ON "businesses"
  AS PERMISSIVE
  FOR DELETE
  TO PUBLIC
  USING (
    "app"."rls_bypass"()
    OR "owner_id" = "app"."current_user_id"()
  );--> statement-breakpoint
ALTER TABLE "ownership_claims" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "ownership_claims" FORCE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY "ownership_claims_select_policy" ON "ownership_claims"
  AS PERMISSIVE
  FOR SELECT
  TO PUBLIC
  USING (
    "app"."rls_bypass"()
    OR "user_id" = "app"."current_user_id"()
  );--> statement-breakpoint
CREATE POLICY "ownership_claims_insert_policy" ON "ownership_claims"
  AS PERMISSIVE
  FOR INSERT
  TO PUBLIC
  WITH CHECK (
    "app"."rls_bypass"()
    OR "user_id" = "app"."current_user_id"()
  );--> statement-breakpoint
CREATE POLICY "ownership_claims_update_policy" ON "ownership_claims"
  AS PERMISSIVE
  FOR UPDATE
  TO PUBLIC
  USING (
    "app"."rls_bypass"()
    OR "user_id" = "app"."current_user_id"()
  )
  WITH CHECK (
    "app"."rls_bypass"()
    OR "user_id" = "app"."current_user_id"()
  );--> statement-breakpoint
CREATE POLICY "ownership_claims_delete_policy" ON "ownership_claims"
  AS PERMISSIVE
  FOR DELETE
  TO PUBLIC
  USING (
    "app"."rls_bypass"()
    OR "user_id" = "app"."current_user_id"()
  );
