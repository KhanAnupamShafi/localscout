import "dotenv/config";
import { defineConfig } from "drizzle-kit";
import { envSchema } from "./src/config/env.schema";

const env = envSchema.parse(process.env);

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/database/schema/index.ts",
  out: "./drizzle",
  dbCredentials: {
    url: env.DATABASE_URL,
  },
  strict: true,
  verbose: true,
});
