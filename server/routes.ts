import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body || {};
      if (!name || !email || !message) {
        return res.status(400).json({ message: "Name, email, and message are required." });
      }

      const response = await fetch("https://formsubmit.co/ajax/darshanborimalla@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: subject || `Portfolio Contact from ${name}`,
          message,
          _template: "table",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        return res.status(502).json({ message: "Upstream email relay failed", details: data });
      }

      return res.status(200).json({ success: true, data });
    } catch (error: any) {
      return res.status(500).json({ message: error?.message || "Failed to send message" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
