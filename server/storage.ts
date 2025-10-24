import { 
  type User, 
  type InsertUser, 
  type ContactInquiry,
  type InsertContactInquiry,
  type NewsletterSubscription,
  type InsertNewsletterSubscription,
  type AuditRequest,
  type InsertAuditRequest,
  users,
  contactInquiries,
  newsletterSubscriptions,
  auditRequests
} from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
  getAllContactInquiries(): Promise<ContactInquiry[]>;
  
  createNewsletterSubscription(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription>;
  getAllNewsletterSubscriptions(): Promise<NewsletterSubscription[]>;
  
  createAuditRequest(request: InsertAuditRequest): Promise<AuditRequest>;
  getAllAuditRequests(): Promise<AuditRequest[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contactInquiries: Map<string, ContactInquiry>;
  private newsletterSubscriptions: Map<string, NewsletterSubscription>;
  private auditRequests: Map<string, AuditRequest>;

  constructor() {
    this.users = new Map();
    this.contactInquiries = new Map();
    this.newsletterSubscriptions = new Map();
    this.auditRequests = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const id = randomUUID();
    const contactInquiry: ContactInquiry = {
      id,
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone ?? null,
      subject: inquiry.subject ?? null,
      message: inquiry.message,
      createdAt: new Date(),
    };
    this.contactInquiries.set(id, contactInquiry);
    return contactInquiry;
  }

  async getAllContactInquiries(): Promise<ContactInquiry[]> {
    return Array.from(this.contactInquiries.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createNewsletterSubscription(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription> {
    const existingSubscription = Array.from(this.newsletterSubscriptions.values()).find(
      (sub) => sub.email === subscription.email
    );
    
    if (existingSubscription) {
      throw new Error("Email already subscribed");
    }

    const id = randomUUID();
    const newsletterSubscription: NewsletterSubscription = {
      id,
      ...subscription,
      createdAt: new Date(),
    };
    this.newsletterSubscriptions.set(id, newsletterSubscription);
    return newsletterSubscription;
  }

  async getAllNewsletterSubscriptions(): Promise<NewsletterSubscription[]> {
    return Array.from(this.newsletterSubscriptions.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createAuditRequest(request: InsertAuditRequest): Promise<AuditRequest> {
    const id = randomUUID();
    const auditRequest: AuditRequest = {
      id,
      name: request.name,
      email: request.email,
      website: request.website,
      phone: request.phone ?? null,
      createdAt: new Date(),
    };
    this.auditRequests.set(id, auditRequest);
    return auditRequest;
  }

  async getAllAuditRequests(): Promise<AuditRequest[]> {
    return Array.from(this.auditRequests.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }
}

export class DBStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const result = await db.insert(contactInquiries).values(inquiry).returning();
    return result[0];
  }

  async getAllContactInquiries(): Promise<ContactInquiry[]> {
    return await db.select().from(contactInquiries).orderBy(desc(contactInquiries.createdAt));
  }

  async createNewsletterSubscription(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription> {
    const existing = await db.select().from(newsletterSubscriptions).where(eq(newsletterSubscriptions.email, subscription.email));
    
    if (existing.length > 0) {
      throw new Error("Email already subscribed");
    }

    const result = await db.insert(newsletterSubscriptions).values(subscription).returning();
    return result[0];
  }

  async getAllNewsletterSubscriptions(): Promise<NewsletterSubscription[]> {
    return await db.select().from(newsletterSubscriptions).orderBy(desc(newsletterSubscriptions.createdAt));
  }

  async createAuditRequest(request: InsertAuditRequest): Promise<AuditRequest> {
    const result = await db.insert(auditRequests).values(request).returning();
    return result[0];
  }

  async getAllAuditRequests(): Promise<AuditRequest[]> {
    return await db.select().from(auditRequests).orderBy(desc(auditRequests.createdAt));
  }
}

export const storage = new DBStorage();
