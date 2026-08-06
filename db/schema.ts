import { index, integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const donations = sqliteTable("donations", {
  id: text("id").primaryKey(),
  emoji: text("emoji").notNull().default("🍲"),
  title: text("title").notNull(),
  category: text("category").notNull(),
  donor: text("donor").notNull(),
  distance: real("distance").notNull().default(0),
  quantity: text("quantity").notNull(),
  expires: text("expires").notNull(),
  pickup: text("pickup").notNull(),
  conservation: text("conservation").notNull(),
  verified: integer("verified", { mode: "boolean" }).notNull().default(false),
  urgency: text("urgency").notNull().default("Média"),
  status: text("status").notNull().default("Disponível"),
  createdAt: text("created_at").notNull(),
}, (table) => [
  index("donations_status_idx").on(table.status),
  index("donations_category_idx").on(table.category),
  index("donations_distance_idx").on(table.distance),
  index("donations_created_at_idx").on(table.createdAt),
]);

export const messages = sqliteTable("messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  thread: text("thread").notNull(),
  sender: text("sender").notNull(),
  body: text("body").notNull(),
  createdAt: text("created_at").notNull(),
}, (table) => [
  index("messages_thread_created_idx").on(table.thread, table.createdAt),
]);

export const reviews = sqliteTable("reviews", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  donationId: text("donation_id").notNull(),
  partner: text("partner").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull().default(""),
  createdAt: text("created_at").notNull(),
});

export const profiles = sqliteTable("profiles", {
  email: text("email").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  phone: text("phone").notNull().default(""),
  document: text("document").notNull().default(""),
  createdAt: text("created_at").notNull(),
});
