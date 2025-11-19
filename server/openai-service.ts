import OpenAI from "openai";
import { JobSeeker, JobRole, LearningRoadmap, LearningStep, JobListing } from "@shared/schema";

// Lazily create OpenAI client so environment variables (like from dotenv) are
// available before the client is constructed. This avoids initialization order
// problems during module import in production builds.
function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set. Set it in your environment or in a .env file.");
  }
  return new OpenAI({ apiKey });
}

const JOB_ROLES_DATABASE = [
  {
    id: "delivery-driver",
    title: "Delivery Driver",
    category: "logistics",
    description: "Deliver packages and goods to customers across the city",
    requiredSkills: ["Valid driving license", "Navigation skills", "Time management", "Customer service"],
    optionalSkills: ["Smartphone usage", "Basic English", "Vehicle maintenance"],
    salaryRange: { min: 15000, max: 25000 },
    educationLevel: "10th pass or above"
  },
  {
    id: "warehouse-associate",
    title: "Warehouse Associate",
    category: "logistics",
    description: "Handle inventory and warehouse operations",
    requiredSkills: ["Physical fitness", "Basic math", "Attention to detail", "Safety awareness"],
    optionalSkills: ["Computer skills", "Forklift operation", "Inventory management"],
    salaryRange: { min: 12000, max: 20000 },
    educationLevel: "8th pass or above"
  },
  {
    id: "sales-executive",
    title: "Sales Executive",
    category: "sales",
    description: "Sell products or services to customers",
    requiredSkills: ["Communication", "Customer service", "Persuasion", "Product knowledge"],
    optionalSkills: ["English speaking", "Computer skills", "CRM software"],
    salaryRange: { min: 18000, max: 35000 },
    educationLevel: "12th pass or graduate"
  },
  {
    id: "security-guard",
    title: "Security Guard",
    category: "security",
    description: "Protect property and people",
    requiredSkills: ["Alertness", "Physical fitness", "Responsibility", "Communication"],
    optionalSkills: ["First aid", "Fire safety", "CCTV monitoring"],
    salaryRange: { min: 12000, max: 18000 },
    educationLevel: "8th pass or above"
  },
  {
    id: "electrician",
    title: "Electrician",
    category: "skilled-trade",
    description: "Install and repair electrical systems",
    requiredSkills: ["Technical knowledge", "Problem solving", "Safety awareness", "Manual dexterity"],
    optionalSkills: ["ITI certification", "Blueprint reading", "Advanced troubleshooting"],
    salaryRange: { min: 15000, max: 30000 },
    educationLevel: "10th pass + ITI preferred"
  },
  {
    id: "plumber",
    title: "Plumber",
    category: "skilled-trade",
    description: "Install and repair plumbing systems",
    requiredSkills: ["Technical skills", "Problem solving", "Physical fitness", "Tool handling"],
    optionalSkills: ["ITI certification", "Gas line installation", "Advanced plumbing"],
    salaryRange: { min: 14000, max: 28000 },
    educationLevel: "8th pass or above"
  }
];

export async function matchRolesToSeeker(seeker: JobSeeker): Promise<JobRole[]> {
  const prompt = `You are a career counselor for blue-collar and grey-collar workers in India. 

Analyze this job seeker's profile and match them with suitable roles from the available options.

Job Seeker Profile:
- Skills: ${seeker.skills?.join(", ") || "None specified"}
- Interests: ${seeker.interests?.join(", ") || "None specified"}
- Past Experience: ${seeker.pastExperience || "None"}
- Years of Experience: ${seeker.yearsOfExperience || 0}
- Education: ${seeker.education || "Not specified"}
- Location: ${seeker.location || "Any"}
- Has Vehicle: ${seeker.hasVehicle || "Not specified"}
- Willing to Travel: ${seeker.willingToTravel || "Not specified"}
- Salary Expectations: ₹${seeker.minSalary || 0} - ₹${seeker.maxSalary || 0}

Available Roles:
${JOB_ROLES_DATABASE.map(role => `- ${role.title} (${role.category}): Requires ${role.requiredSkills.join(", ")}`).join("\n")}

For each role, provide:
1. A match score (0-100) based on skills, interests, and experience
2. 3-4 specific reasons why this role is a good match for the seeker
3. Only include roles with match score above 60

Respond in JSON format:
{
  "matches": [
    {
      "roleId": "role-id",
      "matchScore": 85,
      "matchReasons": ["reason 1", "reason 2", "reason 3"]
    }
  ]
}`;

  try {
    const openai = getOpenAIClient();
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert career counselor specializing in blue-collar and grey-collar jobs in India. Provide practical, actionable career advice."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 2048
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    const matches = result.matches || [];

    const enrichedRoles: JobRole[] = matches
      .map((match: any) => {
        const roleData = JOB_ROLES_DATABASE.find(r => r.id === match.roleId);
        if (!roleData) return null;

        return {
          id: roleData.id,
          title: roleData.title,
          description: roleData.description,
          category: roleData.category,
          icon: roleData.id,
          matchScore: match.matchScore,
          matchReasons: match.matchReasons || [],
          salaryRange: roleData.salaryRange,
          requiredSkills: roleData.requiredSkills,
          optionalSkills: roleData.optionalSkills,
          typicalDuties: [],
          growthPotential: "",
          educationLevel: roleData.educationLevel
        };
      })
      .filter((role): role is JobRole => role !== null)
      .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));

    return enrichedRoles;
  } catch (error) {
    console.error("Error matching roles:", error);
    return JOB_ROLES_DATABASE.slice(0, 3).map(role => ({
      id: role.id,
      title: role.title,
      description: role.description,
      category: role.category,
      icon: role.id,
      matchScore: 75,
      matchReasons: ["Good fit for your skills", "Matches your interests", "Suitable salary range"],
      salaryRange: role.salaryRange,
      requiredSkills: role.requiredSkills,
      optionalSkills: role.optionalSkills,
      typicalDuties: [],
      growthPotential: "",
      educationLevel: role.educationLevel
    }));
  }
}

export async function generateLearningRoadmap(roleId: string, roleTitle: string): Promise<LearningRoadmap> {
  const prompt = `Create a detailed learning roadmap for someone who wants to become a ${roleTitle} in India.

The roadmap should:
- Be practical and achievable for blue-collar/grey-collar workers
- Include 4-6 steps
- Each step should have a clear title, description, duration estimate, and specific resources/actions
- Be tailored to Indian context (mention specific platforms, agencies, or certifications available in India)
- Progress from beginner to job-ready

Respond in JSON format:
{
  "totalDuration": "estimated total time like '2-4 weeks'",
  "steps": [
    {
      "id": "1",
      "title": "Step title",
      "description": "What to do in this step",
      "duration": "time needed like '1 week'",
      "resources": ["specific action 1", "specific action 2", "specific action 3"]
    }
  ]
}`;

  try {
    const openai = getOpenAIClient();
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a career development expert creating practical learning roadmaps for blue-collar and grey-collar workers in India."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 2048
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");

    return {
      roleId,
      roleTitle,
      totalDuration: result.totalDuration || "4-8 weeks",
      steps: result.steps || []
    };
  } catch (error) {
    console.error("Error generating roadmap:", error);
    return {
      roleId,
      roleTitle,
      totalDuration: "4-8 weeks",
      steps: [
        {
          id: "1",
          title: "Build Basic Skills",
          description: "Develop fundamental skills needed for this role",
          duration: "2 weeks",
          resources: ["Practice daily", "Learn from experienced workers", "Study online resources"]
        },
        {
          id: "2",
          title: "Get Certified",
          description: "Obtain necessary certifications or training",
          duration: "2-4 weeks",
          resources: ["Enroll in training program", "Complete coursework", "Pass assessments"]
        },
        {
          id: "3",
          title: "Gain Experience",
          description: "Get hands-on practice through internships or entry-level work",
          duration: "1-2 months",
          resources: ["Find apprenticeship", "Work with mentor", "Build portfolio"]
        },
        {
          id: "4",
          title: "Start Job Search",
          description: "Apply for positions and attend interviews",
          duration: "2-4 weeks",
          resources: ["Create resume", "Apply to companies", "Prepare for interviews"]
        }
      ]
    };
  }
}

export async function getRecommendedJobs(roleCategory: string, location?: string, minSalary?: number): Promise<JobListing[]> {
  const mockJobs: Record<string, JobListing[]> = {
    "delivery-driver": [
      {
        id: "1",
        title: "Delivery Partner - Two Wheeler",
        company: "Swiggy",
        location: location || "Mumbai, Maharashtra",
        salaryRange: { min: 18000, max: 25000 },
        requiredSkills: ["Valid DL", "Own vehicle", "Smartphone"],
        jobType: "Full-time",
        description: "Deliver food orders to customers",
        postedDate: "2 days ago",
        roleCategory: "delivery-driver"
      },
      {
        id: "2",
        title: "Delivery Executive",
        company: "Zomato",
        location: location || "Delhi NCR",
        salaryRange: { min: 16000, max: 24000 },
        requiredSkills: ["Driving license", "Navigation skills"],
        jobType: "Full-time",
        description: "Food delivery services",
        postedDate: "1 week ago",
        roleCategory: "delivery-driver"
      }
    ],
    "warehouse-associate": [
      {
        id: "1",
        title: "Warehouse Associate",
        company: "Flipkart",
        location: location || "Pune, Maharashtra",
        salaryRange: { min: 14000, max: 18000 },
        requiredSkills: ["Physical fitness", "Shift work", "Team player"],
        jobType: "Full-time",
        description: "Handle warehouse operations",
        postedDate: "1 day ago",
        roleCategory: "warehouse-associate"
      }
    ],
    "sales-executive": [
      {
        id: "1",
        title: "Sales Executive - Retail",
        company: "Reliance Retail",
        location: location || "Mumbai, Maharashtra",
        salaryRange: { min: 20000, max: 35000 },
        requiredSkills: ["Communication", "Customer service", "12th pass"],
        jobType: "Full-time",
        description: "Retail sales position",
        postedDate: "1 day ago",
        roleCategory: "sales-executive"
      }
    ],
    "security-guard": [
      {
        id: "1",
        title: "Security Guard",
        company: "G4S India",
        location: location || "Delhi NCR",
        salaryRange: { min: 12000, max: 16000 },
        requiredSkills: ["Alert", "Physical fitness", "Night shift"],
        jobType: "Full-time",
        description: "Security services",
        postedDate: "2 days ago",
        roleCategory: "security-guard"
      }
    ],
    "electrician": [
      {
        id: "1",
        title: "Electrician - Residential",
        company: "UrbanClap",
        location: location || "Mumbai, Maharashtra",
        salaryRange: { min: 18000, max: 28000 },
        requiredSkills: ["ITI certificate", "Experience", "Tools"],
        jobType: "Contract",
        description: "Residential electrical work",
        postedDate: "3 days ago",
        roleCategory: "electrician"
      }
    ],
    "plumber": [
      {
        id: "1",
        title: "Plumber",
        company: "UrbanClap",
        location: location || "Delhi NCR",
        salaryRange: { min: 16000, max: 26000 },
        requiredSkills: ["Plumbing experience", "Own tools", "Customer service"],
        jobType: "Contract",
        description: "Plumbing services",
        postedDate: "2 days ago",
        roleCategory: "plumber"
      }
    ]
  };

  let jobs = mockJobs[roleCategory] || [];

  if (minSalary) {
    jobs = jobs.filter(job => job.salaryRange.max >= minSalary);
  }

  return jobs;
}
