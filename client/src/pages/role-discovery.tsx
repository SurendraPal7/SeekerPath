import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, CheckCircle2, TrendingUp, MapPin, Briefcase } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { JobRole } from "@shared/schema";
import deliveryIcon from "@assets/generated_images/Delivery_driver_icon_6da2fb76.png";
import warehouseIcon from "@assets/generated_images/Warehouse_worker_icon_9af0c2b7.png";
import salesIcon from "@assets/generated_images/Sales_executive_icon_48352df5.png";
import securityIcon from "@assets/generated_images/Security_guard_icon_c46798f4.png";
import electricianIcon from "@assets/generated_images/Electrician_icon_a3a40f6f.png";
import plumberIcon from "@assets/generated_images/Plumber_icon_5e14c172.png";

const ROLE_ICONS: Record<string, string> = {
  "delivery-driver": deliveryIcon,
  "warehouse-associate": warehouseIcon,
  "sales-executive": salesIcon,
  "security-guard": securityIcon,
  "electrician": electricianIcon,
  "plumber": plumberIcon
};

interface RoleCardProps {
  id: string;
  title: string;
  matchScore: number;
  matchReasons: string[];
  salaryRange: { min: number; max: number };
  icon: string;
}

function RoleCard({ id, title, matchScore, matchReasons, salaryRange, icon }: RoleCardProps) {
  const [, setLocation] = useLocation();

  return (
    <Card className="hover-elevate overflow-hidden" data-testid={`card-role-${id}`}>
      <CardContent className="p-6">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-primary/10">
            <img src={ROLE_ICONS[icon] || deliveryIcon} alt={title} className="h-16 w-16 object-contain" />
          </div>
          <Badge variant="secondary" className="text-sm font-medium">
            ₹{salaryRange.min.toLocaleString()}-{salaryRange.max.toLocaleString()}/mo
          </Badge>
        </div>
        
        <h3 className="mb-2 text-xl font-semibold">{title}</h3>
        
        <div className="mb-4 flex items-center gap-2">
          <div className="text-2xl font-bold text-primary">{matchScore}%</div>
          <div className="text-sm text-muted-foreground">Match Score</div>
        </div>
        
        <div className="mb-4 space-y-2">
          {matchReasons.slice(0, 3).map((reason, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
              <span className="text-sm text-muted-foreground">{reason}</span>
            </div>
          ))}
        </div>
        
        <Button 
          className="w-full rounded-full"
          onClick={() => setLocation(`/roles/${id}`)}
          data-testid={`button-view-role-${id}`}
        >
          Learn More
        </Button>
      </CardContent>
    </Card>
  );
}

export default function RoleDiscovery() {
  const [, setLocation] = useLocation();
  const [profileData, setProfileData] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("jobSeekerProfile");
    if (stored) {
      setProfileData(JSON.parse(stored));
    }
  }, []);

  const { data: roles, isLoading, error } = useQuery<JobRole[]>({
    queryKey: ["/api/roles/match", profileData],
    enabled: !!profileData,
    queryFn: async () => {
      const response = await apiRequest("POST", "/api/roles/match", profileData);
      return response.json();
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setLocation("/profile")}
              data-testid="button-back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              <span className="font-medium">Role Discovery</span>
            </div>
            <div className="w-10" />
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-semibold">Your Matched Roles</h1>
          <p className="text-lg text-muted-foreground">
            Based on your profile, here are the best job roles for you
          </p>
        </div>

        {!isLoading && roles && roles.length > 0 && (
          <div className="mb-6 rounded-lg bg-primary/5 p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-primary" />
              <p className="text-sm">
                <span className="font-medium">Great news!</span> We found {roles.length} roles that match your skills and interests.
              </p>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="mb-4 h-20 w-20 rounded-lg" />
                  <Skeleton className="mb-2 h-6 w-3/4" />
                  <Skeleton className="mb-4 h-4 w-1/2" />
                  <Skeleton className="mb-2 h-4 w-full" />
                  <Skeleton className="mb-2 h-4 w-full" />
                  <Skeleton className="h-10 w-full rounded-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : error ? (
          <Card className="p-12 text-center">
            <p className="mb-4 text-lg text-destructive">Failed to load role matches</p>
            <Button onClick={() => setLocation("/profile")}>Go Back</Button>
          </Card>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {roles?.map((role) => (
              <RoleCard 
                key={role.id} 
                id={role.id}
                title={role.title}
                matchScore={role.matchScore || 75}
                matchReasons={role.matchReasons}
                salaryRange={role.salaryRange}
                icon={role.icon}
              />
            ))}
          </div>
        )}

        <div className="mt-12 rounded-lg border bg-card p-6 text-center">
          <h3 className="mb-2 text-xl font-semibold">Not seeing what you want?</h3>
          <p className="mb-4 text-muted-foreground">
            Update your profile to get better matches
          </p>
          <Button 
            variant="outline"
            onClick={() => setLocation("/profile")}
            data-testid="button-update-profile"
          >
            Update Profile
          </Button>
        </div>
      </main>
    </div>
  );
}
