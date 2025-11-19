import { type JobSeeker, type InsertJobSeeker, type JobRole, type LearningRoadmap, type JobListing } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getJobSeeker(id: string): Promise<JobSeeker | undefined>;
  createJobSeeker(seeker: InsertJobSeeker): Promise<JobSeeker>;
  updateJobSeeker(id: string, updates: Partial<JobSeeker>): Promise<JobSeeker | undefined>;
  
  getMatchingRoles(seekerId: string): Promise<JobRole[]>;
  getRoleById(roleId: string): Promise<JobRole | undefined>;
  
  getLearningRoadmap(roleId: string): Promise<LearningRoadmap | undefined>;
  
  getJobListings(roleCategory: string): Promise<JobListing[]>;
}

export class MemStorage implements IStorage {
  private jobSeekers: Map<string, JobSeeker>;

  constructor() {
    this.jobSeekers = new Map();
  }

  async getJobSeeker(id: string): Promise<JobSeeker | undefined> {
    return this.jobSeekers.get(id);
  }

  async createJobSeeker(insertSeeker: InsertJobSeeker): Promise<JobSeeker> {
    const id = randomUUID();
    const seeker: JobSeeker = {
      id,
      name: insertSeeker.name || null,
      currentStep: insertSeeker.currentStep || 0,
      profileCompleted: insertSeeker.profileCompleted || 0,
      skills: insertSeeker.skills || [],
      interests: insertSeeker.interests || [],
      pastExperience: insertSeeker.pastExperience || null,
      yearsOfExperience: insertSeeker.yearsOfExperience || null,
      location: insertSeeker.location || null,
      preferredLocations: insertSeeker.preferredLocations || [],
      education: insertSeeker.education || null,
      languagesSpoken: insertSeeker.languagesSpoken || [],
      minSalary: insertSeeker.minSalary || null,
      maxSalary: insertSeeker.maxSalary || null,
      hasVehicle: insertSeeker.hasVehicle || null,
      willingToTravel: insertSeeker.willingToTravel || null,
      preferredWorkTiming: insertSeeker.preferredWorkTiming || null,
      selectedRoleId: insertSeeker.selectedRoleId || null,
      roadmapProgress: insertSeeker.roadmapProgress || {},
    };
    this.jobSeekers.set(id, seeker);
    return seeker;
  }

  async updateJobSeeker(id: string, updates: Partial<JobSeeker>): Promise<JobSeeker | undefined> {
    const seeker = this.jobSeekers.get(id);
    if (!seeker) return undefined;
    
    const updated = { ...seeker, ...updates };
    this.jobSeekers.set(id, updated);
    return updated;
  }

  async getMatchingRoles(seekerId: string): Promise<JobRole[]> {
    const seeker = this.jobSeekers.get(seekerId);
    if (!seeker) return [];
    
    const { matchRolesToSeeker } = await import("./openai-service");
    return matchRolesToSeeker(seeker);
  }

  async getRoleById(roleId: string): Promise<JobRole | undefined> {
    return undefined;
  }

  async getLearningRoadmap(roleId: string): Promise<LearningRoadmap | undefined> {
    return undefined;
  }

  async getJobListings(roleCategory: string): Promise<JobListing[]> {
    const { getRecommendedJobs } = await import("./openai-service");
    return getRecommendedJobs(roleCategory);
  }
}

export const storage = new MemStorage();
