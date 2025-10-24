import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertContactInquirySchema, 
  insertNewsletterSubscriptionSchema, 
  insertAuditRequestSchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactInquirySchema.parse(req.body);
      const inquiry = await storage.createContactInquiry(validatedData);
      res.json({ success: true, data: inquiry });
    } catch (error: any) {
      res.status(400).json({ 
        success: false, 
        error: error.message || "Failed to submit contact inquiry" 
      });
    }
  });

  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const validatedData = insertNewsletterSubscriptionSchema.parse(req.body);
      const subscription = await storage.createNewsletterSubscription(validatedData);
      res.json({ success: true, data: subscription });
    } catch (error: any) {
      res.status(400).json({ 
        success: false, 
        error: error.message || "Failed to subscribe to newsletter" 
      });
    }
  });

  app.post("/api/audit-request", async (req, res) => {
    try {
      const validatedData = insertAuditRequestSchema.parse(req.body);
      const auditRequest = await storage.createAuditRequest(validatedData);
      res.json({ success: true, data: auditRequest });
    } catch (error: any) {
      res.status(400).json({ 
        success: false, 
        error: error.message || "Failed to submit audit request" 
      });
    }
  });

  app.get("/api/admin/contact-inquiries", async (req, res) => {
    try {
      const inquiries = await storage.getAllContactInquiries();
      res.json({ success: true, data: inquiries });
    } catch (error: any) {
      res.status(500).json({ 
        success: false, 
        error: error.message || "Failed to fetch contact inquiries" 
      });
    }
  });

  app.get("/api/admin/newsletter-subscriptions", async (req, res) => {
    try {
      const subscriptions = await storage.getAllNewsletterSubscriptions();
      res.json({ success: true, data: subscriptions });
    } catch (error: any) {
      res.status(500).json({ 
        success: false, 
        error: error.message || "Failed to fetch newsletter subscriptions" 
      });
    }
  });

  app.get("/api/admin/audit-requests", async (req, res) => {
    try {
      const requests = await storage.getAllAuditRequests();
      res.json({ success: true, data: requests });
    } catch (error: any) {
      res.status(500).json({ 
        success: false, 
        error: error.message || "Failed to fetch audit requests" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
