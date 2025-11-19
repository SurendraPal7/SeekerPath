import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const jobSeekers = pgTable("job_seekers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name"),
  currentStep: integer("current_step").default(0),
  profileCompleted: integer("profile_completed").default(0),
  
  skills: text("skills").array(),
  interests: text("interests").array(),
  pastExperience: text("past_experience"),
  yearsOfExperience: integer("years_of_experience"),
  
  location: text("location"),
  preferredLocations: text("preferred_locations").array(),
  
  education: text("education"),
  languagesSpoken: text("languages_spoken").array(),
  
  minSalary: integer("min_salary"),
  maxSalary: integer("max_salary"),
  
  hasVehicle: text("has_vehicle"),
  willingToTravel: text("willing_to_travel"),
  preferredWorkTiming: text("preferred_work_timing"),
  
  selectedRoleId: text("selected_role_id"),
  roadmapProgress: jsonb("roadmap_progress").$type<Record<string, number>>().default({}),
});

export const insertJobSeekerSchema = createInsertSchema(jobSeekers).omit({
  id: true,
});

export type InsertJobSeeker = z.infer<typeof insertJobSeekerSchema>;
export type JobSeeker = typeof jobSeekers.$inferSelect;

export interface JobRole {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  matchReasons: string[];
  matchScore?: number;
  salaryRange: {
    min: number;
    max: number;
  };
  requiredSkills: string[];
  optionalSkills: string[];
  typicalDuties: string[];
  growthPotential: string;
  educationLevel: string;
}

export interface LearningStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  resources: string[];
  completed?: boolean;
}

export interface LearningRoadmap {
  roleId: string;
  roleTitle: string;
  totalDuration: string;
  steps: LearningStep[];
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  salaryRange: {
    min: number;
    max: number;
  };
  requiredSkills: string[];
  jobType: string;
  description: string;
  postedDate: string;
  roleCategory: string;
}
