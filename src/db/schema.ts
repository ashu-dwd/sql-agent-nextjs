import { sql } from "drizzle-orm";
import { text, integer, real, sqliteTable } from "drizzle-orm/sqlite-core";

export const fooTable = sqliteTable("foo", {
  bar: text("bar").notNull().default("Hey!"),
});

export const product = sqliteTable("product", {
  id: integer("id").primaryKey(),
  name: text("name").notNull(),
  price: real("price").notNull().default(0),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export const sales = sqliteTable("sales", {
  id: integer("id").primaryKey(),
  productId: integer("product_id").notNull(),
  quantity: integer("quantity").notNull().default(1),
  totalPrice: real("total_price").notNull().default(0),
  soldAt: text("sold_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});
