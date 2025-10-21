import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Admin users table for authentication
export const adminUsers = pgTable("admin_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
});

// Client submissions table
export const submissions = pgTable("submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  
  // Template selection
  templateId: text("template_id").notNull(),
  templateName: text("template_name").notNull(),
  
  // Business information
  businessName: text("business_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  
  // Domain
  domainName: text("domain_name").notNull(),
  
  // Logo
  logoUrl: text("logo_url"),
  needsLogoDesign: boolean("needs_logo_design").default(false),
  
  // Pricing selections
  includeMaintenance: boolean("include_maintenance").default(false),
  includeSeo: boolean("include_seo").default(false),
  includeLeadGen: boolean("include_lead_gen").default(false),
  includeGoogleBusiness: boolean("include_google_business").default(false),
  includeSocialMedia: boolean("include_social_media").default(false),
  includeReviewManagement: boolean("include_review_management").default(false),
  
  // Calculated totals
  monthlyTotal: integer("monthly_total").notNull(),
  oneTimeTotal: integer("one_time_total").default(0),
  
  // Status
  status: text("status").notNull().default("pending"),
  
  // Timestamps
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Insert schemas
export const insertAdminUserSchema = createInsertSchema(adminUsers).pick({
  email: true,
  password: true,
});

export const insertSubmissionSchema = createInsertSchema(submissions).omit({
  id: true,
  createdAt: true,
  status: true,
}).extend({
  businessName: z.string().min(1, "Business name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(1, "Phone number is required"),
  address: z.string().min(1, "Address is required"),
  domainName: z.string().min(1, "Domain name is required"),
  templateId: z.string().min(1, "Template selection is required"),
  templateName: z.string().min(1),
  monthlyTotal: z.number().min(60, "Invalid pricing calculation"),
  oneTimeTotal: z.number().min(0),
});

// Types
export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;

export type Submission = typeof submissions.$inferSelect;
export type InsertSubmission = z.infer<typeof insertSubmissionSchema>;
