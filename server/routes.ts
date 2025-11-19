import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJobSeekerSchema } from "@shared/schema";
import { matchRolesToSeeker, generateLearningRoadmap, getRecommendedJobs } from "./openai-service";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/profile", async (req, res) => {
    try {
      const validatedData = insertJobSeekerSchema.parse(req.body);
      const seeker = await storage.createJobSeeker(validatedData);
      res.json(seeker);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/profile/:id", async (req, res) => {
    try {
      const seeker = await storage.getJobSeeker(req.params.id);
      if (!seeker) {
        return res.status(404).json({ error: "Profile not found" });
      }
      res.json(seeker);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/profile/:id", async (req, res) => {
    try {
      const updated = await storage.updateJobSeeker(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: "Profile not found" });
      }
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/roles/match", async (req, res) => {
    try {
      const seekerData = req.body;
      const roles = await matchRolesToSeeker(seekerData);
      res.json(roles);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/roadmap/:roleId", async (req, res) => {
    try {
      const { roleId } = req.params;
      const roleTitle = req.query.roleTitle as string || roleId;
      const roadmap = await generateLearningRoadmap(roleId, roleTitle);
      res.json(roadmap);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/jobs/:roleCategory", async (req, res) => {
    try {
      const { roleCategory } = req.params;
      const location = req.query.location as string;
      const minSalary = req.query.minSalary ? parseInt(req.query.minSalary as string) : undefined;
      
      const jobs = await getRecommendedJobs(roleCategory, location, minSalary);
      res.json(jobs);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
