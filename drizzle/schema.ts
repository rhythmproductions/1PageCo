import { integer, sqliteTable, text, real } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 */
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  openId: text("openId").notNull().unique(),
  name: text("name"),
  email: text("email"),
  loginMethod: text("loginMethod"),
  role: text("role", { enum: ["user", "admin", "client"] }).default("client").notNull(),
  createdAt: text("createdAt").default(sql`(datetime('now'))`).notNull(),
  updatedAt: text("updatedAt").default(sql`(datetime('now'))`).notNull(),
  lastSignedIn: text("lastSignedIn").default(sql`(datetime('now'))`).notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Discount codes for promotions and testing
 */
export const discountCodes = sqliteTable("discount_codes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),
  discountPercent: integer("discount_percent").notNull(),
  isActive: integer("is_active").default(1).notNull(),
  expiresAt: text("expires_at"),
  createdAt: text("created_at").default(sql`(datetime('now'))`).notNull(),
});

export type DiscountCode = typeof discountCodes.$inferSelect;
export type InsertDiscountCode = typeof discountCodes.$inferInsert;

/**
 * Clients - extends user table with business-specific data
 */
export const clients = sqliteTable("clients", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  businessName: text("businessName").notNull(),
  subdomain: text("subdomain").notNull().unique(),
  planType: text("planType", { enum: ["basic", "plus"] }).notNull(),
  billingCycle: text("billingCycle", { enum: ["monthly", "annual"] }).notNull(),
  status: text("status", { enum: ["active", "cancelled", "suspended", "pending"] }).default("pending").notNull(),
  stripeCustomerId: text("stripeCustomerId"),
  stripeSubscriptionId: text("stripeSubscriptionId"),
  createdAt: text("createdAt").default(sql`(datetime('now'))`).notNull(),
  updatedAt: text("updatedAt").default(sql`(datetime('now'))`).notNull(),
});

export type Client = typeof clients.$inferSelect;
export type InsertClient = typeof clients.$inferInsert;

/**
 * Website data - stores all information for client websites
 */
export const websites = sqliteTable("websites", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  clientId: integer("clientId").notNull().references(() => clients.id, { onDelete: "cascade" }),
  templateId: integer("templateId").notNull(),
  status: text("status", { enum: ["draft", "pending_approval", "published"] }).default("draft").notNull(),

  // Business information
  businessName: text("businessName").notNull(),
  businessDescription: text("businessDescription"),
  valueStory: text("valueStory"),
  industry: text("industry"),
  tagline: text("tagline"),

  // Contact information
  email: text("email"),
  phone: text("phone"),
  address: text("address"),
  city: text("city"),
  state: text("state"),
  zip: text("zip"),
  country: text("country"),

  // Business hours (JSON stored as text)
  businessHours: text("businessHours", { mode: "json" }),

  // Social media
  facebookUrl: text("facebookUrl"),
  instagramUrl: text("instagramUrl"),
  twitterUrl: text("twitterUrl"),
  linkedinUrl: text("linkedinUrl"),
  youtubeUrl: text("youtubeUrl"),
  tiktokUrl: text("tiktokUrl"),
  otherSocialMedia: text("otherSocialMedia", { mode: "json" }),

  // Call to action
  ctaText: text("ctaText"),
  ctaButtonText: text("ctaButtonText"),

  // Design colors
  primaryColor: text("primaryColor"),
  secondaryColor: text("secondaryColor"),
  backgroundColor: text("backgroundColor"),
  fontFamily: text("fontFamily"),

  // SEO
  metaTitle: text("metaTitle"),
  metaDescription: text("metaDescription"),
  customTrackingCode: text("customTrackingCode"),

  // Contact form settings
  contactFormEnabled: integer("contactFormEnabled", { mode: "boolean" }).default(false),
  contactFormEmail: text("contactFormEmail"),

  // Map settings
  googleMapEnabled: integer("googleMapEnabled", { mode: "boolean" }).default(false),

  // Widgets
  instagramWidgetEnabled: integer("instagramWidgetEnabled", { mode: "boolean" }).default(false),
  instagramHandle: text("instagramHandle"),
  reviewWidgetEnabled: integer("reviewWidgetEnabled", { mode: "boolean" }).default(false),
  reviewWidgetCode: text("reviewWidgetCode"),

  // Analytics
  googleAnalyticsId: text("googleAnalyticsId"),

  // Timestamps
  publishedAt: text("publishedAt"),
  createdAt: text("createdAt").default(sql`(datetime('now'))`).notNull(),
  updatedAt: text("updatedAt").default(sql`(datetime('now'))`).notNull(),
});

export type Website = typeof websites.$inferSelect;
export type InsertWebsite = typeof websites.$inferInsert;

/**
 * Website images
 */
export const websiteImages = sqliteTable("websiteImages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  websiteId: integer("websiteId").notNull().references(() => websites.id, { onDelete: "cascade" }),
  imageType: text("imageType", { enum: ["logo", "hero", "gallery"] }).notNull(),
  fileUrl: text("fileUrl").notNull(),
  fileName: text("fileName"),
  fileSize: integer("fileSize"),
  displayOrder: integer("displayOrder"),
  createdAt: text("createdAt").default(sql`(datetime('now'))`).notNull(),
});

export type WebsiteImage = typeof websiteImages.$inferSelect;
export type InsertWebsiteImage = typeof websiteImages.$inferInsert;

/**
 * Onboarding responses
 */
export const onboardingResponses = sqliteTable("onboardingResponses", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  clientId: integer("clientId").notNull().references(() => clients.id, { onDelete: "cascade" }),
  responses: text("responses", { mode: "json" }).notNull(),
  completedAt: text("completedAt"),
  createdAt: text("createdAt").default(sql`(datetime('now'))`).notNull(),
});

export type OnboardingResponse = typeof onboardingResponses.$inferSelect;
export type InsertOnboardingResponse = typeof onboardingResponses.$inferInsert;

/**
 * Support tickets
 */
export const supportTickets = sqliteTable("supportTickets", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  clientId: integer("clientId").notNull().references(() => clients.id, { onDelete: "cascade" }),
  subject: text("subject").notNull(),
  description: text("description").notNull(),
  status: text("status", { enum: ["open", "in_progress", "resolved", "closed"] }).default("open").notNull(),
  priority: text("priority", { enum: ["low", "normal", "high"] }).default("normal").notNull(),
  createdAt: text("createdAt").default(sql`(datetime('now'))`).notNull(),
  updatedAt: text("updatedAt").default(sql`(datetime('now'))`).notNull(),
  resolvedAt: text("resolvedAt"),
});

export type SupportTicket = typeof supportTickets.$inferSelect;
export type InsertSupportTicket = typeof supportTickets.$inferInsert;

/**
 * Support ticket messages
 */
export const ticketMessages = sqliteTable("ticketMessages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  ticketId: integer("ticketId").notNull().references(() => supportTickets.id, { onDelete: "cascade" }),
  userId: integer("userId").notNull().references(() => users.id),
  message: text("message").notNull(),
  isAdmin: integer("isAdmin", { mode: "boolean" }).default(false),
  createdAt: text("createdAt").default(sql`(datetime('now'))`).notNull(),
});

export type TicketMessage = typeof ticketMessages.$inferSelect;
export type InsertTicketMessage = typeof ticketMessages.$inferInsert;

/**
 * Payments and invoices
 */
export const payments = sqliteTable("payments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  clientId: integer("clientId").notNull().references(() => clients.id, { onDelete: "cascade" }),
  stripePaymentIntentId: text("stripePaymentIntentId"),
  amount: integer("amount").notNull(),
  currency: text("currency").default("USD"),
  paymentType: text("paymentType", { enum: ["setup_fee", "monthly", "annual"] }).notNull(),
  status: text("status", { enum: ["pending", "succeeded", "failed"] }).notNull(),
  invoiceUrl: text("invoiceUrl"),
  createdAt: text("createdAt").default(sql`(datetime('now'))`).notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;

/**
 * Website analytics
 */
export const websiteAnalytics = sqliteTable("websiteAnalytics", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  websiteId: integer("websiteId").notNull().references(() => websites.id, { onDelete: "cascade" }),
  date: text("date").notNull(),
  pageViews: integer("pageViews").default(0),
  uniqueVisitors: integer("uniqueVisitors").default(0),
  ctaClicks: integer("ctaClicks").default(0),
  createdAt: text("createdAt").default(sql`(datetime('now'))`).notNull(),
});

export type WebsiteAnalytic = typeof websiteAnalytics.$inferSelect;
export type InsertWebsiteAnalytic = typeof websiteAnalytics.$inferInsert;

/**
 * Contact form submissions
 */
export const contactSubmissions = sqliteTable("contactSubmissions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  websiteId: integer("websiteId").notNull().references(() => websites.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message").notNull(),
  createdAt: text("createdAt").default(sql`(datetime('now'))`).notNull(),
});

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = typeof contactSubmissions.$inferInsert;

/**
 * Admin settings
 */
export const adminSettings = sqliteTable("adminSettings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  settingKey: text("settingKey").notNull().unique(),
  settingValue: text("settingValue"),
  updatedAt: text("updatedAt").default(sql`(datetime('now'))`).notNull(),
});

export type AdminSetting = typeof adminSettings.$inferSelect;
export type InsertAdminSetting = typeof adminSettings.$inferInsert;
