import { useLocation, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, CheckCircle2, TrendingUp, GraduationCap, DollarSign, Briefcase, Target } from "lucide-react";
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

const ROLE_DATA: Record<string, any> = {
  "delivery-driver": {
    title: "Delivery Driver",
    description: "Deliver packages and goods to customers across the city. Perfect for those who enjoy driving and working independently.",
    icon: "delivery-driver",
    salaryRange: { min: 15000, max: 25000 },
    requiredSkills: ["Valid driving license", "Good navigation skills", "Time management", "Customer service"],
    optionalSkills: ["Smartphone usage", "Basic English", "Two-wheeler maintenance"],
    typicalDuties: [
      "Pick up packages from warehouse or sender",
      "Deliver items to customers on time",
      "Collect payments and signatures",
      "Maintain delivery records",
      "Keep vehicle clean and maintained"
    ],
    growthPotential: "Can become a senior driver, fleet supervisor, or start your own delivery service",
    educationLevel: "10th pass or above"
  },
  "warehouse-associate": {
    title: "Warehouse Associate",
    description: "Handle inventory, organize stock, and ensure smooth warehouse operations. Great for those who like physical work and organization.",
    icon: "warehouse-associate",
    salaryRange: { min: 12000, max: 20000 },
    requiredSkills: ["Physical fitness", "Basic math", "Attention to detail", "Safety awareness"],
    optionalSkills: ["Computer skills", "Forklift operation", "Inventory management"],
    typicalDuties: [
      "Receive and store incoming goods",
      "Pick and pack orders accurately",
      "Maintain clean and organized storage areas",
      "Operate warehouse equipment safely",
      "Track inventory levels"
    ],
    growthPotential: "Advance to warehouse supervisor, inventory manager, or logistics coordinator",
    educationLevel: "8th pass or above"
  },
  "sales-executive": {
    title: "Sales Executive",
    description: "Sell products or services to customers, build relationships, and achieve sales targets. Perfect for outgoing personalities.",
    icon: "sales-executive",
    salaryRange: { min: 18000, max: 35000 },
    requiredSkills: ["Communication", "Customer service", "Persuasion", "Product knowledge"],
    optionalSkills: ["English speaking", "Computer skills", "CRM software"],
    typicalDuties: [
      "Meet and interact with potential customers",
      "Demonstrate products and explain benefits",
      "Close sales and achieve monthly targets",
      "Maintain customer relationships",
      "Report sales activities to manager"
    ],
    growthPotential: "Grow to senior sales executive, team leader, sales manager, or regional manager",
    educationLevel: "12th pass or graduate"
  },
  "security-guard": {
    title: "Security Guard",
    description: "Protect property and people by monitoring premises and controlling access. Ideal for alert and responsible individuals.",
    icon: "security-guard",
    salaryRange: { min: 12000, max: 18000 },
    requiredSkills: ["Alertness", "Physical fitness", "Responsibility", "Basic communication"],
    optionalSkills: ["First aid", "Fire safety", "CCTV monitoring"],
    typicalDuties: [
      "Monitor entry and exit of people and vehicles",
      "Patrol premises regularly",
      "Respond to alarms and emergencies",
      "Maintain visitor logs",
      "Report suspicious activities"
    ],
    growthPotential: "Become head security guard, security supervisor, or security manager",
    educationLevel: "8th pass or above"
  },
  "electrician": {
    title: "Electrician",
    description: "Install, maintain, and repair electrical systems. Great career for technically minded people who like solving problems.",
    icon: "electrician",
    salaryRange: { min: 15000, max: 30000 },
    requiredSkills: ["Technical knowledge", "Problem solving", "Safety awareness", "Manual dexterity"],
    optionalSkills: ["ITI certification", "Blueprint reading", "Advanced troubleshooting"],
    typicalDuties: [
      "Install electrical wiring and systems",
      "Diagnose and repair electrical problems",
      "Follow safety procedures strictly",
      "Test electrical systems",
      "Upgrade existing electrical installations"
    ],
    growthPotential: "Become master electrician, electrical contractor, or start own electrical services business",
    educationLevel: "10th pass + ITI preferred"
  },
  "plumber": {
    title: "Plumber",
    description: "Install and repair water supply and drainage systems. Excellent opportunity for those who like hands-on problem solving.",
    icon: "plumber",
    salaryRange: { min: 14000, max: 28000 },
    requiredSkills: ["Technical skills", "Problem solving", "Physical fitness", "Tool handling"],
    optionalSkills: ["ITI certification", "Gas line installation", "Advanced plumbing"],
    typicalDuties: [
      "Install pipes and plumbing fixtures",
      "Repair leaks and blockages",
      "Maintain water supply systems",
      "Read and follow technical drawings",
      "Ensure all work meets safety standards"
    ],
    growthPotential: "Advance to master plumber, plumbing contractor, or establish own plumbing business",
    educationLevel: "8th pass or above"
  }
};

export default function RoleDetails() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/roles/:id");
  const roleId = params?.id || "delivery-driver";
  const role = ROLE_DATA[roleId] || ROLE_DATA["delivery-driver"];

  const handleSelectRole = () => {
    localStorage.setItem("selectedRole", roleId);
    setLocation(`/roadmap/${roleId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setLocation("/roles")}
              data-testid="button-back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              <span className="font-medium">Role Details</span>
            </div>
            <div className="w-10" />
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-4xl px-4 py-8">
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="mb-6 flex items-start gap-6">
              <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <img src={ROLE_ICONS[role.icon]} alt={role.title} className="h-20 w-20 object-contain" />
              </div>
              <div className="flex-1">
                <h1 className="mb-2 text-3xl font-semibold">{role.title}</h1>
                <p className="mb-4 text-lg text-muted-foreground">{role.description}</p>
                <Badge variant="secondary" className="text-base">
                  <DollarSign className="mr-1 h-4 w-4" />
                  ₹{role.salaryRange.min.toLocaleString()} - ₹{role.salaryRange.max.toLocaleString()}/month
                </Badge>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Required Skills
                </h3>
                <ul className="space-y-2">
                  {role.requiredSkills.map((skill: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                      <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                  <Target className="h-5 w-5 text-primary" />
                  Optional Skills
                </h3>
                <ul className="space-y-2">
                  {role.optionalSkills.map((skill: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                      <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-muted-foreground/50" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              Typical Job Duties
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {role.typicalDuties.map((duty: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <span className="text-muted-foreground">{duty}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Career Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{role.growthPotential}</p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Education Required
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{role.educationLevel}</p>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button 
            size="lg"
            className="h-14 flex-1 rounded-full text-base font-medium"
            onClick={handleSelectRole}
            data-testid="button-select-role"
          >
            Select This Role & Get Roadmap
          </Button>
        </div>
      </main>
    </div>
  );
}
