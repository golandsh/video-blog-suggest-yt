import { serverEnv } from "@/data/server-env";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
    out: "./src/db/migrations",
    schema: "./src/db/schemas.ts",
    dialect: "postgresql",
    dbCredentials: {
        url: serverEnv.DATABASE_URL,
    },
});
