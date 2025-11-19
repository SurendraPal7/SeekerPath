import { useState } from "react";
import { useLocation, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, MapPin, Briefcase, DollarSign, Clock, Search, Building2 } from "lucide-react";
import type { JobListing } from "@shared/schema";
import emptyStateImage from "@assets/generated_images/Empty_jobs_state_f3797857.png";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salaryRange: { min: number; max: number };
  jobType: string;
  postedDate: string;
  requiredSkills: string[];
}

const JOB_LISTINGS: Record<string, Job[]> = {
  "delivery-driver": [
    {
      id: "1",
      title: "Delivery Partner - Two Wheeler",
      company: "Swiggy",
      location: "Mumbai, Maharashtra",
      salaryRange: { min: 18000, max: 25000 },
      jobType: "Full-time",
      postedDate: "2 days ago",
      requiredSkills: ["Valid DL", "Own vehicle", "Smartphone"]
    },
    {
      id: "2",
      title: "Delivery Executive",
      company: "Zomato",
      location: "Delhi NCR",
      salaryRange: { min: 16000, max: 24000 },
      jobType: "Full-time",
      postedDate: "1 week ago",
      requiredSkills: ["Driving license", "Navigation skills"]
    },
    {
      id: "3",
      title: "Delivery Driver - E-commerce",
      company: "Amazon",
      location: "Bangalore, Karnataka",
      salaryRange: { min: 20000, max: 28000 },
      jobType: "Full-time",
      postedDate: "3 days ago",
      requiredSkills: ["Valid license", "Good behavior", "Punctual"]
    }
  ],
  "warehouse-associate": [
    {
      id: "1",
      title: "Warehouse Associate",
      company: "Flipkart",
      location: "Pune, Maharashtra",
      salaryRange: { min: 14000, max: 18000 },
      jobType: "Full-time",
      postedDate: "1 day ago",
      requiredSkills: ["Physical fitness", "Shift work", "Team player"]
    },
    {
      id: "2",
      title: "Warehouse Helper",
      company: "Amazon Logistics",
      location: "Hyderabad, Telangana",
      salaryRange: { min: 12000, max: 16000 },
      jobType: "Full-time",
      postedDate: "4 days ago",
      requiredSkills: ["Basic math", "Safety awareness"]
    }
  ],
  "sales-executive": [
    {
      id: "1",
      title: "Sales Executive - Retail",
      company: "Reliance Retail",
      location: "Mumbai, Maharashtra",
      salaryRange: { min: 20000, max: 35000 },
      jobType: "Full-time",
      postedDate: "1 day ago",
      requiredSkills: ["Communication", "Customer service", "12th pass"]
    },
    {
      id: "2",
      title: "Field Sales Representative",
      company: "Asian Paints",
      location: "Chennai, Tamil Nadu",
      salaryRange: { min: 18000, max: 30000 },
      jobType: "Full-time",
      postedDate: "5 days ago",
      requiredSkills: ["Sales experience", "Two-wheeler", "Local language"]
    }
  ],
  "security-guard": [
    {
      id: "1",
      title: "Security Guard",
      company: "G4S India",
      location: "Delhi NCR",
      salaryRange: { min: 12000, max: 16000 },
      jobType: "Full-time",
      postedDate: "2 days ago",
      requiredSkills: ["Alert", "Physical fitness", "Night shift"]
    },
    {
      id: "2",
      title: "Security Officer",
      company: "SIS India",
      location: "Bangalore, Karnataka",
      salaryRange: { min: 13000, max: 18000 },
      jobType: "Full-time",
      postedDate: "1 week ago",
      requiredSkills: ["Security training", "CCTV monitoring"]
    }
  ],
  "electrician": [
    {
      id: "1",
      title: "Electrician - Residential",
      company: "UrbanClap",
      location: "Mumbai, Maharashtra",
      salaryRange: { min: 18000, max: 28000 },
      jobType: "Contract",
      postedDate: "3 days ago",
      requiredSkills: ["ITI certificate", "Experience", "Tools"]
    },
    {
      id: "2",
      title: "Junior Electrician",
      company: "L&T Construction",
      location: "Pune, Maharashtra",
      salaryRange: { min: 15000, max: 25000 },
      jobType: "Full-time",
      postedDate: "1 week ago",
      requiredSkills: ["Basic electrical knowledge", "Safety awareness"]
    }
  ],
  "plumber": [
    {
      id: "1",
      title: "Plumber",
      company: "UrbanClap",
      location: "Delhi NCR",
      salaryRange: { min: 16000, max: 26000 },
      jobType: "Contract",
      postedDate: "2 days ago",
      requiredSkills: ["Plumbing experience", "Own tools", "Customer service"]
    },
    {
      id: "2",
      title: "Plumbing Technician",
      company: "Sulekha Services",
      location: "Bangalore, Karnataka",
      salaryRange: { min: 14000, max: 24000 },
      jobType: "Full-time",
      postedDate: "5 days ago",
      requiredSkills: ["Basic plumbing", "Problem solving"]
    }
  ]
};

function JobCard({ job }: { job: Job }) {
  return (
    <Card className="hover-elevate" data-testid={`card-job-${job.id}`}>
      <CardContent className="p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="mb-1 text-xl font-semibold">{job.title}</h3>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Building2 className="h-4 w-4" />
              <span>{job.company}</span>
            </div>
          </div>
          <Badge variant="secondary">
            <DollarSign className="mr-1 h-3 w-3" />
            ₹{job.salaryRange.min.toLocaleString()}-{job.salaryRange.max.toLocaleString()}
          </Badge>
        </div>

        <div className="mb-4 space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 flex-shrink-0" />
            <span>{job.jobType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span>Posted {job.postedDate}</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="mb-2 text-sm font-medium">Required Skills:</div>
          <div className="flex flex-wrap gap-2">
            {job.requiredSkills.map((skill, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <Button className="w-full rounded-full" data-testid={`button-apply-${job.id}`}>
          Apply Now
        </Button>
      </CardContent>
    </Card>
  );
}

export default function JobListings() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/jobs/:roleId");
  const roleId = params?.roleId || "delivery-driver";

  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");

  const { data: allJobs, isLoading } = useQuery<JobListing[]>({
    queryKey: ["/api/jobs", roleId],
    queryFn: async () => {
      const response = await fetch(`/api/jobs/${roleId}`);
      if (!response.ok) throw new Error("Failed to load jobs");
      return response.json();
    }
  });

  const filteredJobs = (allJobs || []).filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = locationFilter === "all" || job.location.includes(locationFilter);
    return matchesSearch && matchesLocation;
  });

  const locations = ["all", ...new Set((allJobs || []).map(job => job.location.split(",")[0]))];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setLocation(`/roadmap/${roleId}`)}
              data-testid="button-back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              <span className="font-medium">Job Openings</span>
            </div>
            <div className="w-10" />
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-semibold">Available Jobs</h1>
          <p className="text-lg text-muted-foreground">
            {filteredJobs.length} job openings match your profile
          </p>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search jobs or companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 pl-10"
              data-testid="input-search"
            />
          </div>
          <Select value={locationFilter} onValueChange={setLocationFilter}>
            <SelectTrigger className="h-12" data-testid="select-location">
              <SelectValue placeholder="Filter by location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc === "all" ? "All Locations" : loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="mb-4 h-6 w-3/4" />
                  <Skeleton className="mb-2 h-4 w-1/2" />
                  <Skeleton className="mb-4 h-4 w-2/3" />
                  <div className="mb-4 flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                  <Skeleton className="h-10 w-full rounded-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <img 
              src={emptyStateImage} 
              alt="No jobs found" 
              className="mx-auto mb-4 h-48 w-48 object-contain"
            />
            <h3 className="mb-2 text-xl font-semibold">No jobs found</h3>
            <p className="mb-4 text-muted-foreground">
              Try adjusting your search or filters
            </p>
            <Button 
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setLocationFilter("all");
              }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </Card>
        )}
      </main>
    </div>
  );
}
