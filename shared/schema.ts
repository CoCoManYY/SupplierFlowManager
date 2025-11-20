import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const suppliers = pgTable("suppliers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  creditCode: text("credit_code").notNull(),
  address: text("address").notNull(),
  contactName: text("contact_name").notNull(),
  contactPhone: text("contact_phone").notNull(),
  contactEmail: text("contact_email").notNull(),
  category: text("category").notNull(),
  status: text("status").notNull().default("pending"),
  qualifications: text("qualifications").array().default(sql`ARRAY[]::text[]`),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertSupplierSchema = createInsertSchema(suppliers).omit({
  id: true,
  createdAt: true,
}).extend({
  name: z.string().min(1, "公司名称不能为空"),
  creditCode: z.string().min(1, "统一社会信用代码不能为空"),
  address: z.string().min(1, "注册地址不能为空"),
  contactName: z.string().min(1, "联系人不能为空"),
  contactPhone: z.string().min(1, "联系电话不能为空"),
  contactEmail: z.string().email("请输入有效的邮箱地址"),
  category: z.string().min(1, "请选择供应商类别"),
  status: z.enum(["pending", "approved", "rejected"]).default("pending"),
  qualifications: z.array(z.string()).default([]),
});

export type InsertSupplier = z.infer<typeof insertSupplierSchema>;
export type Supplier = typeof suppliers.$inferSelect;

export const contracts = pgTable("contracts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  supplierId: varchar("supplier_id").notNull(),
  title: text("title").notNull(),
  contractNumber: text("contract_number").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  amount: integer("amount").notNull(),
  status: text("status").notNull().default("active"),
  description: text("description"),
  attachments: text("attachments").array().default(sql`ARRAY[]::text[]`),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertContractSchema = createInsertSchema(contracts).omit({
  id: true,
  createdAt: true,
}).extend({
  supplierId: z.string().min(1, "请选择供应商"),
  title: z.string().min(1, "合同标题不能为空"),
  contractNumber: z.string().min(1, "合同编号不能为空"),
  startDate: z.string().min(1, "请选择开始日期"),
  endDate: z.string().min(1, "请选择结束日期"),
  amount: z.number().min(0, "合同金额必须大于0"),
  status: z.enum(["active", "expiring", "expired"]).default("active"),
  description: z.string().optional(),
  attachments: z.array(z.string()).default([]),
});

export type InsertContract = z.infer<typeof insertContractSchema>;
export type Contract = typeof contracts.$inferSelect;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
