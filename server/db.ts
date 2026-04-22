import { eq, and, desc, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import path from "path";
import {
  InsertUser, users,
  discountCodes, InsertDiscountCode,
  clients, InsertClient, Client,
  websites, InsertWebsite, Website,
  websiteImages, InsertWebsiteImage,
  onboardingResponses, InsertOnboardingResponse,
  supportTickets, InsertSupportTicket,
  ticketMessages, InsertTicketMessage,
  payments, InsertPayment,
  websiteAnalytics, InsertWebsiteAnalytic,
  contactSubmissions, InsertContactSubmission,
  adminSettings, InsertAdminSetting
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export function getDb() {
  if (!_db) {
    try {
      const dbPath = process.env.DATABASE_URL?.replace("file:", "") || path.resolve(process.cwd(), "local.db");
      const sqlite = new Database(dbPath);
      sqlite.pragma("journal_mode = WAL");
      sqlite.pragma("foreign_keys = ON");
      _db = drizzle(sqlite);
      // Run migrations inline
      runMigrations(sqlite);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

function runMigrations(sqlite: Database.Database) {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      openId TEXT NOT NULL UNIQUE,
      name TEXT,
      email TEXT,
      loginMethod TEXT,
      role TEXT NOT NULL DEFAULT 'client',
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
      lastSignedIn TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS discount_codes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      discount_percent INTEGER NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      expires_at TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS clients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      businessName TEXT NOT NULL,
      subdomain TEXT NOT NULL UNIQUE,
      planType TEXT NOT NULL,
      billingCycle TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      stripeCustomerId TEXT,
      stripeSubscriptionId TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS websites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      clientId INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
      templateId INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'draft',
      businessName TEXT NOT NULL,
      businessDescription TEXT,
      valueStory TEXT,
      industry TEXT,
      tagline TEXT,
      email TEXT,
      phone TEXT,
      address TEXT,
      city TEXT,
      state TEXT,
      zip TEXT,
      country TEXT,
      businessHours TEXT,
      facebookUrl TEXT,
      instagramUrl TEXT,
      twitterUrl TEXT,
      linkedinUrl TEXT,
      youtubeUrl TEXT,
      tiktokUrl TEXT,
      otherSocialMedia TEXT,
      ctaText TEXT,
      ctaButtonText TEXT,
      primaryColor TEXT,
      secondaryColor TEXT,
      backgroundColor TEXT,
      fontFamily TEXT,
      metaTitle TEXT,
      metaDescription TEXT,
      customTrackingCode TEXT,
      contactFormEnabled INTEGER DEFAULT 0,
      contactFormEmail TEXT,
      googleMapEnabled INTEGER DEFAULT 0,
      instagramWidgetEnabled INTEGER DEFAULT 0,
      instagramHandle TEXT,
      reviewWidgetEnabled INTEGER DEFAULT 0,
      reviewWidgetCode TEXT,
      googleAnalyticsId TEXT,
      publishedAt TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS websiteImages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      websiteId INTEGER NOT NULL REFERENCES websites(id) ON DELETE CASCADE,
      imageType TEXT NOT NULL,
      fileUrl TEXT NOT NULL,
      fileName TEXT,
      fileSize INTEGER,
      displayOrder INTEGER,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS onboardingResponses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      clientId INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
      responses TEXT NOT NULL,
      completedAt TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS supportTickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      clientId INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
      subject TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'open',
      priority TEXT NOT NULL DEFAULT 'normal',
      createdAt TEXT NOT NULL DEFAULT (datetime('now')),
      updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
      resolvedAt TEXT
    );

    CREATE TABLE IF NOT EXISTS ticketMessages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticketId INTEGER NOT NULL REFERENCES supportTickets(id) ON DELETE CASCADE,
      userId INTEGER NOT NULL REFERENCES users(id),
      message TEXT NOT NULL,
      isAdmin INTEGER DEFAULT 0,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      clientId INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
      stripePaymentIntentId TEXT,
      amount INTEGER NOT NULL,
      currency TEXT DEFAULT 'USD',
      paymentType TEXT NOT NULL,
      status TEXT NOT NULL,
      invoiceUrl TEXT,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS websiteAnalytics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      websiteId INTEGER NOT NULL REFERENCES websites(id) ON DELETE CASCADE,
      date TEXT NOT NULL,
      pageViews INTEGER DEFAULT 0,
      uniqueVisitors INTEGER DEFAULT 0,
      ctaClicks INTEGER DEFAULT 0,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contactSubmissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      websiteId INTEGER NOT NULL REFERENCES websites(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      message TEXT NOT NULL,
      createdAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS adminSettings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      settingKey TEXT NOT NULL UNIQUE,
      settingValue TEXT,
      updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
    );

    INSERT OR IGNORE INTO discount_codes (code, discount_percent, is_active) VALUES ('test', 100, 1);
  `);
  console.log("[Database] SQLite database ready");
}

// ============ USER FUNCTIONS ============

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = getDb();
  if (!db) { console.warn("[Database] Cannot upsert user: database not available"); return; }

  try {
    const existing = await getUserByOpenId(user.openId);
    if (existing) {
      await db.update(users).set({
        name: user.name ?? existing.name,
        email: user.email ?? existing.email,
        loginMethod: user.loginMethod ?? existing.loginMethod,
        lastSignedIn: user.lastSignedIn ? user.lastSignedIn.toISOString() : new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }).where(eq(users.openId, user.openId));
    } else {
      const role = user.openId === ENV.ownerOpenId ? 'admin' : (user.role ?? 'client');
      await db.insert(users).values({
        openId: user.openId,
        name: user.name ?? null,
        email: user.email ?? null,
        loginMethod: user.loginMethod ?? null,
        role,
        lastSignedIn: user.lastSignedIn ? user.lastSignedIn.toISOString() : new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============ CLIENT FUNCTIONS ============

export async function createClient(data: InsertClient) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(clients).values(data);
}

export async function getClientByUserId(userId: number) {
  const db = getDb();
  if (!db) return undefined;
  const result = await db.select().from(clients).where(eq(clients.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getClientById(id: number) {
  const db = getDb();
  if (!db) return undefined;
  const result = await db.select().from(clients).where(eq(clients.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getClientBySubdomain(subdomain: string) {
  const db = getDb();
  if (!db) return undefined;
  const result = await db.select().from(clients).where(eq(clients.subdomain, subdomain)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllClients() {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(clients).orderBy(desc(clients.createdAt));
}

export async function updateClient(id: number, data: Partial<Client>) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  await db.update(clients).set({ ...data, updatedAt: new Date().toISOString() }).where(eq(clients.id, id));
}

// ============ WEBSITE FUNCTIONS ============

export async function createWebsite(data: InsertWebsite) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(websites).values(data);
}

export async function getWebsiteByClientId(clientId: number) {
  const db = getDb();
  if (!db) return null;
  const result = await db.select().from(websites).where(eq(websites.clientId, clientId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getWebsiteById(id: number) {
  const db = getDb();
  if (!db) return undefined;
  const result = await db.select().from(websites).where(eq(websites.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getWebsiteBySubdomain(subdomain: string) {
  const db = getDb();
  if (!db) return undefined;
  const client = await getClientBySubdomain(subdomain);
  if (!client) return undefined;
  const result = await db.select().from(websites).where(eq(websites.clientId, client.id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getWebsitesByStatus(status: string) {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(websites).where(eq(websites.status, status as any)).orderBy(desc(websites.createdAt));
}

export async function getAllWebsites() {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(websites).orderBy(desc(websites.createdAt));
}

export async function updateWebsite(id: number, data: Partial<Website>) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  await db.update(websites).set({ ...data, updatedAt: new Date().toISOString() }).where(eq(websites.id, id));
}

// ============ WEBSITE IMAGE FUNCTIONS ============

export async function createWebsiteImage(data: InsertWebsiteImage) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(websiteImages).values(data);
}

export async function getWebsiteImages(websiteId: number) {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(websiteImages).where(eq(websiteImages.websiteId, websiteId)).orderBy(websiteImages.displayOrder);
}

export async function deleteWebsiteImage(id: number) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(websiteImages).where(eq(websiteImages.id, id));
}

// ============ ONBOARDING FUNCTIONS ============

export async function createOnboardingResponse(data: InsertOnboardingResponse) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(onboardingResponses).values(data);
}

export async function getOnboardingResponseByClientId(clientId: number) {
  const db = getDb();
  if (!db) return undefined;
  const result = await db.select().from(onboardingResponses).where(eq(onboardingResponses.clientId, clientId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============ SUPPORT TICKET FUNCTIONS ============

export async function createSupportTicket(data: InsertSupportTicket) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(supportTickets).values(data);
}

export async function getSupportTicketById(id: number) {
  const db = getDb();
  if (!db) return undefined;
  const result = await db.select().from(supportTickets).where(eq(supportTickets.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getSupportTicketsByClientId(clientId: number) {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(supportTickets).where(eq(supportTickets.clientId, clientId)).orderBy(desc(supportTickets.createdAt));
}

export async function getAllSupportTickets() {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(supportTickets).orderBy(desc(supportTickets.createdAt));
}

export async function updateSupportTicket(id: number, data: Partial<InsertSupportTicket>) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  await db.update(supportTickets).set({ ...data, updatedAt: new Date().toISOString() }).where(eq(supportTickets.id, id));
}

// ============ TICKET MESSAGE FUNCTIONS ============

export async function createTicketMessage(data: InsertTicketMessage) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(ticketMessages).values(data);
}

export async function getTicketMessages(ticketId: number) {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(ticketMessages).where(eq(ticketMessages.ticketId, ticketId)).orderBy(ticketMessages.createdAt);
}

// ============ PAYMENT FUNCTIONS ============

export async function createPayment(data: InsertPayment) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(payments).values(data);
}

export async function getPaymentsByClientId(clientId: number) {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(payments).where(eq(payments.clientId, clientId)).orderBy(desc(payments.createdAt));
}

export async function updatePayment(id: number, data: Partial<InsertPayment>) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  await db.update(payments).set(data).where(eq(payments.id, id));
}

// ============ ANALYTICS FUNCTIONS ============

export async function trackPageView(websiteId: number) {
  const db = getDb();
  if (!db) return;
  const today = new Date().toISOString().split('T')[0];
  const existing = await db.select().from(websiteAnalytics)
    .where(and(eq(websiteAnalytics.websiteId, websiteId), eq(websiteAnalytics.date, today)))
    .limit(1);
  if (existing.length > 0) {
    await db.update(websiteAnalytics)
      .set({ pageViews: (existing[0].pageViews ?? 0) + 1 })
      .where(eq(websiteAnalytics.id, existing[0].id));
  } else {
    await db.insert(websiteAnalytics).values({ websiteId, date: today, pageViews: 1, uniqueVisitors: 1, ctaClicks: 0 });
  }
}

export async function getAnalyticsByWebsiteId(websiteId: number) {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(websiteAnalytics).where(eq(websiteAnalytics.websiteId, websiteId)).orderBy(desc(websiteAnalytics.date));
}

// ============ CONTACT SUBMISSION FUNCTIONS ============

export async function createContactSubmission(data: InsertContactSubmission) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(contactSubmissions).values(data);
}

export async function getContactSubmissionsByWebsiteId(websiteId: number) {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(contactSubmissions).where(eq(contactSubmissions.websiteId, websiteId)).orderBy(desc(contactSubmissions.createdAt));
}

// ============ ADMIN SETTINGS FUNCTIONS ============

export async function getAdminSetting(key: string) {
  const db = getDb();
  if (!db) return undefined;
  const result = await db.select().from(adminSettings).where(eq(adminSettings.settingKey, key)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function setAdminSetting(key: string, value: string) {
  const db = getDb();
  if (!db) throw new Error("Database not available");
  const existing = await getAdminSetting(key);
  if (existing) {
    await db.update(adminSettings).set({ settingValue: value, updatedAt: new Date().toISOString() }).where(eq(adminSettings.settingKey, key));
  } else {
    await db.insert(adminSettings).values({ settingKey: key, settingValue: value, updatedAt: new Date().toISOString() });
  }
}

// ============ DISCOUNT CODE FUNCTIONS ============

export async function getDiscountCode(code: string) {
  const db = getDb();
  if (!db) return undefined;
  const result = await db.select().from(discountCodes).where(eq(discountCodes.code, code.toLowerCase())).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllDiscountCodes() {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(discountCodes);
}

// ============ STATS FUNCTIONS ============

export async function getTotalClientsCount(): Promise<number> {
  const db = getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql<number>`count(*)` }).from(clients);
  return result[0]?.count ?? 0;
}

export async function getActiveWebsitesCount(): Promise<number> {
  const db = getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql<number>`count(*)` }).from(websites).where(eq(websites.status, 'published'));
  return result[0]?.count ?? 0;
}

export async function getPendingWebsitesCount(): Promise<number> {
  const db = getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql<number>`count(*)` }).from(websites).where(eq(websites.status, 'pending_approval'));
  return result[0]?.count ?? 0;
}

export async function getRecentClients(limit: number = 5) {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(clients).orderBy(desc(clients.createdAt)).limit(limit);
}

export async function getTotalRevenue(): Promise<number> {
  const db = getDb();
  if (!db) return 0;
  const result = await db.select({ total: sql<number>`sum(amount)` }).from(payments).where(eq(payments.status, 'succeeded'));
  return result[0]?.total ?? 0;
}

export async function getRecentPayments(limit: number = 10) {
  const db = getDb();
  if (!db) return [];
  return await db.select().from(payments).orderBy(desc(payments.createdAt)).limit(limit);
}
