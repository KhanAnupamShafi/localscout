CREATE TABLE "amenities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" varchar(64) NOT NULL,
	"label" varchar(120) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "amenities_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "business_amenities" (
	"business_id" uuid NOT NULL,
	"amenity_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "business_amenities_business_id_amenity_id_pk" PRIMARY KEY("business_id","amenity_id")
);
--> statement-breakpoint
CREATE TABLE "business_categories" (
	"business_id" uuid NOT NULL,
	"category_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "business_categories_business_id_category_id_pk" PRIMARY KEY("business_id","category_id")
);
--> statement-breakpoint
CREATE TABLE "categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" varchar(64) NOT NULL,
	"label" varchar(120) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "categories_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
DROP INDEX "businesses_category_idx";--> statement-breakpoint
ALTER TABLE "business_amenities" ADD CONSTRAINT "business_amenities_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "business_amenities" ADD CONSTRAINT "business_amenities_amenity_id_amenities_id_fk" FOREIGN KEY ("amenity_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "business_categories" ADD CONSTRAINT "business_categories_business_id_businesses_id_fk" FOREIGN KEY ("business_id") REFERENCES "public"."businesses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "business_categories" ADD CONSTRAINT "business_categories_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "amenities_slug_idx" ON "amenities" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "business_amenities_business_id_idx" ON "business_amenities" USING btree ("business_id");--> statement-breakpoint
CREATE INDEX "business_amenities_amenity_id_idx" ON "business_amenities" USING btree ("amenity_id");--> statement-breakpoint
CREATE INDEX "business_categories_business_id_idx" ON "business_categories" USING btree ("business_id");--> statement-breakpoint
CREATE INDEX "business_categories_category_id_idx" ON "business_categories" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");--> statement-breakpoint
ALTER TABLE "businesses" DROP COLUMN "category";--> statement-breakpoint
INSERT INTO "amenities" ("slug", "label") VALUES
  ('wifi', 'Wi-Fi'),
  ('parking', 'Parking'),
  ('outdoor_seating', 'Outdoor seating'),
  ('quiet_atmosphere', 'Quiet atmosphere'),
  ('pet_friendly', 'Pet friendly'),
  ('power_outlets', 'Power outlets'),
  ('reservations', 'Reservations'),
  ('live_music', 'Live music'),
  ('family_friendly', 'Family friendly'),
  ('vegetarian_options', 'Vegetarian options'),
  ('private_seating', 'Private seating'),
  ('remote_work_friendly', 'Remote-work friendly');--> statement-breakpoint
INSERT INTO "categories" ("slug", "label") VALUES
  ('coffee_shop', 'Coffee Shop'),
  ('cafe', 'Café'),
  ('restaurant', 'Restaurant'),
  ('bar', 'Bar'),
  ('bakery', 'Bakery'),
  ('brunch_spot', 'Brunch Spot'),
  ('fast_food', 'Fast Food'),
  ('fine_dining', 'Fine Dining');