import { serverEnv } from "@/data/server-env";
import { relations } from "@/db/relations";
import { drizzle } from "drizzle-orm/neon-http";

export const db = drizzle(serverEnv.DATABASE_URL, { relations });
