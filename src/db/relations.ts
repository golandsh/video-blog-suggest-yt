import * as schema from "./schemas";
import { defineRelations } from "drizzle-orm";

export const relations = defineRelations(schema);
