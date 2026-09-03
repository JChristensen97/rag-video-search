import { integer, pgTable, snakeCase, varchar } from "drizzle-orm/pg-core";

export const testTable = snakeCase.table("test", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
});
