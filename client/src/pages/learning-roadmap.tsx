import { useState } from "react";
import { useLocation, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, CheckCircle2, Circle, Clock, BookOpen, Briefcase } from "lucide-react";
import type { LearningRoadmap } from "@shared/schema";

const ROADMAP_DATA: Record<string, any> = {
  "delivery-driver": {
    title: "Delivery Driver",
    totalDuration: "2-4 weeks",
    steps: [
      {
        id: "1",
        title: "Get a Valid Driving License",
        description: "Apply for and obtain a valid two-wheeler or four-wheeler driving license from RTO",
        duration: "1-2 weeks",
        resources: ["Visit nearest RTO office", "Complete driving test", "Collect license"]
      },
      {
        id: "2",
        title: "Learn Smartphone Navigation",
        description: "Get comfortable using Google Maps and other navigation apps",
        duration: "2-3 days",
        resources: ["Install Google Maps", "Practice finding routes", "Learn to use GPS"]
      },
      {
        id: "3",
        title: "Customer Service Basics",
        description: "Learn how to interact professionally with customers",
        duration: "3 days",
        resources: ["Polite communication", "Handling complaints", "Professional behavior"]
      },
      {
        id: "4",
        title: "Join a Delivery Platform",
        description: "Sign up with delivery companies and complete their onboarding",
        duration: "1 week",
        resources: ["Register with Swiggy/Zomato/Amazon", "Attend orientation", "Start trial deliveries"]
      }
    ]
  },
  "warehouse-associate": {
    title: "Warehouse Associate",
    totalDuration: "3-4 weeks",
    steps: [
      {
        id: "1",
        title: "Learn Basic Safety Procedures",
        description: "Understand warehouse safety rules and equipment handling",
        duration: "3 days",
        resources: ["Safety equipment usage", "Emergency procedures", "Hazard identification"]
      },
      {
        id: "2",
        title: "Inventory Management Basics",
        description: "Learn how to track and organize inventory",
        duration: "1 week",
        resources: ["Stock counting methods", "Barcode scanning", "Storage organization"]
      },
      {
        id: "3",
        title: "Equipment Operation Training",
        description: "Get trained on forklifts and other warehouse equipment",
        duration: "1-2 weeks",
        resources: ["Forklift operation basics", "Pallet jack usage", "Safety certification"]
      },
      {
        id: "4",
        title: "Apply to Warehouses",
        description: "Submit applications to warehouses and distribution centers",
        duration: "1 week",
        resources: ["Prepare resume", "Apply to Amazon/Flipkart/local warehouses", "Attend interviews"]
      }
    ]
  },
  "sales-executive": {
    title: "Sales Executive",
    totalDuration: "3-5 weeks",
    steps: [
      {
        id: "1",
        title: "Improve Communication Skills",
        description: "Practice clear and persuasive communication",
        duration: "1 week",
        resources: ["Speaking practice", "Active listening", "Body language"]
      },
      {
        id: "2",
        title: "Learn Sales Techniques",
        description: "Understand basic sales methods and customer psychology",
        duration: "1 week",
        resources: ["Product presentation", "Handling objections", "Closing techniques"]
      },
      {
        id: "3",
        title: "Product Knowledge Training",
        description: "Study the products or services you'll be selling",
        duration: "1 week",
        resources: ["Research company products", "Understand features and benefits", "Know competitors"]
      },
      {
        id: "4",
        title: "Apply to Companies",
        description: "Look for sales positions in retail, FMCG, or B2B companies",
        duration: "1-2 weeks",
        resources: ["Create professional resume", "Apply online and offline", "Prepare for interviews"]
      }
    ]
  },
  "security-guard": {
    title: "Security Guard",
    totalDuration: "2-3 weeks",
    steps: [
      {
        id: "1",
        title: "Physical Fitness Training",
        description: "Build stamina for long standing and patrolling duties",
        duration: "1 week",
        resources: ["Regular exercise", "Walking/running practice", "Healthy diet"]
      },
      {
        id: "2",
        title: "Security Training Course",
        description: "Complete basic security guard training",
        duration: "1 week",
        resources: ["Enroll in local security training", "Learn surveillance techniques", "Emergency response"]
      },
      {
        id: "3",
        title: "First Aid Certification",
        description: "Get basic first aid and emergency response training",
        duration: "2-3 days",
        resources: ["First aid course", "CPR training", "Emergency protocols"]
      },
      {
        id: "4",
        title: "Apply to Security Agencies",
        description: "Register with security service companies",
        duration: "3-5 days",
        resources: ["G4S, SIS, or local agencies", "Submit documents", "Complete background check"]
      }
    ]
  },
  "electrician": {
    title: "Electrician",
    totalDuration: "6-12 months",
    steps: [
      {
        id: "1",
        title: "Complete ITI Electrician Course",
        description: "Enroll in and complete ITI electrician training program",
        duration: "6-12 months",
        resources: ["Find nearest ITI center", "Complete theoretical training", "Practical workshops"]
      },
      {
        id: "2",
        title: "Electrical Safety Training",
        description: "Learn safety procedures and protective equipment use",
        duration: "1 week",
        resources: ["Safety equipment usage", "Electrical hazard identification", "Emergency procedures"]
      },
      {
        id: "3",
        title: "Hands-on Practice",
        description: "Get practical experience through internship or helper role",
        duration: "2-3 months",
        resources: ["Apprenticeship with electrician", "Work on real projects", "Build skill confidence"]
      },
      {
        id: "4",
        title: "Get Licensed & Find Work",
        description: "Obtain electrical license and start job hunting",
        duration: "2-4 weeks",
        resources: ["Apply for electrician license", "Create portfolio", "Apply to contractors"]
      }
    ]
  },
  "plumber": {
    title: "Plumber",
    totalDuration: "4-8 months",
    steps: [
      {
        id: "1",
        title: "Learn Plumbing Basics",
        description: "Understand pipes, fittings, and basic plumbing systems",
        duration: "2-3 months",
        resources: ["ITI plumber course or apprenticeship", "Learn about different pipes", "Tool identification"]
      },
      {
        id: "2",
        title: "Practice Common Repairs",
        description: "Master fixing leaks, blockages, and installations",
        duration: "1-2 months",
        resources: ["Work with experienced plumber", "Fix common problems", "Install fixtures"]
      },
      {
        id: "3",
        title: "Tool Proficiency",
        description: "Become skilled with all essential plumbing tools",
        duration: "1 month",
        resources: ["Wrench usage", "Pipe cutting and threading", "Measurement tools"]
      },
      {
        id: "4",
        title: "Build Client Base",
        description: "Start taking independent plumbing jobs",
        duration: "1-2 months",
        resources: ["Join UrbanClap/local services", "Word-of-mouth marketing", "Build reputation"]
      }
    ]
  }
};

export default function LearningRoadmap() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/roadmap/:id");
  const roleId = params?.id || "delivery-driver";
  
  const { data: roadmap, isLoading } = useQuery<LearningRoadmap>({
    queryKey: ["/api/roadmap", roleId],
    queryFn: async () => {
      const roleTitle = ROADMAP_DATA[roleId]?.title || roleId;
      const response = await fetch(`/api/roadmap/${roleId}?roleTitle=${encodeURIComponent(roleTitle)}`);
      if (!response.ok) throw new Error("Failed to load roadmap");
      return response.json();
    }
  });
  
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const toggleStep = (stepId: string) => {
    setCompletedSteps(prev =>
      prev.includes(stepId)
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    );
  };

  const progressPercentage = roadmap ? (completedSteps.length / roadmap.steps.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setLocation(`/roles/${roleId}`)}
              data-testid="button-back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <span className="font-medium">Learning Roadmap</span>
            </div>
            <div className="w-10" />
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-3xl px-4 py-8">
        {isLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-full" />
            <div className="flex gap-4">
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-8 w-32" />
            </div>
            {[1, 2, 3, 4].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="mb-4 h-24 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : roadmap ? (
          <>
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-semibold">{roadmap.roleTitle}</h1>
          <p className="mb-4 text-lg text-muted-foreground">
            Follow this roadmap to become job-ready
          </p>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="text-sm">
              <Clock className="mr-1 h-3 w-3" />
              Total Duration: {roadmap.totalDuration}
            </Badge>
            <Badge variant="secondary" className="text-sm">
              {completedSteps.length} of {roadmap.steps.length} completed
            </Badge>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium">Your Progress</span>
              <span className="text-muted-foreground">{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-3" data-testid="progress-roadmap" />
          </CardContent>
        </Card>

        <div className="relative space-y-6">
          {roadmap.steps.map((step: any, index: number) => {
            const isCompleted = completedSteps.includes(step.id);
            const isLast = index === roadmap.steps.length - 1;

            return (
              <div key={step.id} className="relative">
                {!isLast && (
                  <div className="absolute left-6 top-14 h-full w-0.5 bg-border" />
                )}
                
                <Card 
                  className={`hover-elevate ${isCompleted ? 'border-primary/50 bg-primary/5' : ''}`}
                  data-testid={`card-step-${step.id}`}
                >
                  <CardContent className="flex gap-4 p-6">
                    <button
                      onClick={() => toggleStep(step.id)}
                      className="flex-shrink-0"
                      data-testid={`button-toggle-step-${step.id}`}
                    >
                      {isCompleted ? (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 bg-background text-lg font-semibold">
                          {step.id}
                        </div>
                      )}
                    </button>

                    <div className="flex-1">
                      <div className="mb-2 flex items-start justify-between gap-4">
                        <h3 className={`text-xl font-semibold ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>
                          {step.title}
                        </h3>
                        <Badge variant="outline" className="flex-shrink-0">
                          <Clock className="mr-1 h-3 w-3" />
                          {step.duration}
                        </Badge>
                      </div>
                      
                      <p className="mb-4 text-muted-foreground">{step.description}</p>
                      
                      <div className="space-y-2">
                        <div className="text-sm font-medium">Key Steps:</div>
                        <ul className="space-y-1">
                          {step.resources.map((resource: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                              {resource}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <Button 
            size="lg"
            className="h-14 rounded-full text-base font-medium"
            onClick={() => setLocation(`/jobs/${roleId}`)}
            data-testid="button-view-jobs"
          >
            <Briefcase className="mr-2 h-5 w-5" />
            View Matching Jobs
          </Button>
          
          {progressPercentage === 100 && (
            <Card className="bg-primary/10">
              <CardContent className="p-4 text-center">
                <CheckCircle2 className="mx-auto mb-2 h-8 w-8 text-primary" />
                <p className="font-medium text-primary">
                  Congratulations! You've completed the roadmap!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
        </>
        ) : (
          <Card className="p-12 text-center">
            <p className="mb-4 text-lg">Failed to load roadmap</p>
            <Button onClick={() => setLocation(`/roles/${roleId}`)}>Go Back</Button>
          </Card>
        )}
      </main>
    </div>
  );
}
