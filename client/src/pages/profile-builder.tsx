import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, ArrowRight, User, Briefcase, MapPin, GraduationCap, DollarSign, Settings, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const TOTAL_STEPS = 7;

const skillOptions = [
  "Driving", "Customer Service", "Physical Fitness", "Basic Math",
  "Computer Skills", "Communication", "Time Management", "Problem Solving",
  "Team Work", "Attention to Detail", "Manual Labor", "Safety Awareness"
];

const interestOptions = [
  "Working Outdoors", "Working with People", "Working with Technology",
  "Physical Work", "Office Work", "Creative Work", "Helping Others",
  "Sales & Marketing", "Security & Safety", "Building & Construction"
];

const educationOptions = [
  "Below 10th", "10th Pass", "12th Pass", "ITI/Diploma", "Graduate", "Post Graduate"
];

export default function ProfileBuilder() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [profile, setProfile] = useState({
    name: "",
    skills: [] as string[],
    interests: [] as string[],
    pastExperience: "",
    yearsOfExperience: "",
    location: "",
    preferredLocations: [] as string[],
    education: "",
    languagesSpoken: [] as string[],
    minSalary: "",
    maxSalary: "",
    hasVehicle: "",
    willingToTravel: "",
    preferredWorkTiming: ""
  });

  const progress = (currentStep / TOTAL_STEPS) * 100;

  const toggleArrayItem = (field: keyof typeof profile, value: string) => {
    const currentArray = profile[field] as string[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value];
    setProfile({ ...profile, [field]: newArray });
  };

  const handleNext = async () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    } else {
      localStorage.setItem("jobSeekerProfile", JSON.stringify(profile));
      setLocation("/roles");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      setLocation("/");
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return profile.name.trim().length > 0;
      case 2: return profile.skills.length > 0;
      case 3: return profile.interests.length > 0;
      case 4: return true;
      case 5: return profile.location.trim().length > 0;
      case 6: return profile.education.length > 0;
      case 7: return profile.minSalary.length > 0;
      default: return true;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleBack}
              data-testid="button-back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex-1 px-4">
              <Progress value={progress} className="h-2" data-testid="progress-bar" />
            </div>
            <div className="text-sm text-muted-foreground">
              {currentStep}/{TOTAL_STEPS}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-8">
        {currentStep === 1 && (
          <Card className="border-0 shadow-none">
            <CardContent className="space-y-6 p-6">
              <div className="flex justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                  <User className="h-12 w-12 text-primary" />
                </div>
              </div>
              <div className="text-center">
                <h2 className="mb-2 text-2xl font-semibold">What's your name?</h2>
                <p className="text-muted-foreground">Let's start by getting to know you</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base">Your Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="h-14 text-base"
                  data-testid="input-name"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 2 && (
          <Card className="border-0 shadow-none">
            <CardContent className="space-y-6 p-6">
              <div className="flex justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                  <Briefcase className="h-12 w-12 text-primary" />
                </div>
              </div>
              <div className="text-center">
                <h2 className="mb-2 text-2xl font-semibold">What skills do you have?</h2>
                <p className="text-muted-foreground">Select all that apply</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {skillOptions.map((skill) => (
                  <Button
                    key={skill}
                    variant={profile.skills.includes(skill) ? "default" : "outline"}
                    className="h-auto min-h-[3.5rem] whitespace-normal px-4 py-3 text-left"
                    onClick={() => toggleArrayItem("skills", skill)}
                    data-testid={`button-skill-${skill.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    {profile.skills.includes(skill) && (
                      <CheckCircle2 className="mr-2 h-4 w-4 flex-shrink-0" />
                    )}
                    {skill}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 3 && (
          <Card className="border-0 shadow-none">
            <CardContent className="space-y-6 p-6">
              <div className="flex justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                  <Settings className="h-12 w-12 text-primary" />
                </div>
              </div>
              <div className="text-center">
                <h2 className="mb-2 text-2xl font-semibold">What interests you?</h2>
                <p className="text-muted-foreground">Choose what you enjoy doing</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {interestOptions.map((interest) => (
                  <Button
                    key={interest}
                    variant={profile.interests.includes(interest) ? "default" : "outline"}
                    className="h-auto min-h-[3.5rem] whitespace-normal px-4 py-3 text-left"
                    onClick={() => toggleArrayItem("interests", interest)}
                    data-testid={`button-interest-${interest.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    {profile.interests.includes(interest) && (
                      <CheckCircle2 className="mr-2 h-4 w-4 flex-shrink-0" />
                    )}
                    {interest}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 4 && (
          <Card className="border-0 shadow-none">
            <CardContent className="space-y-6 p-6">
              <div className="flex justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                  <Briefcase className="h-12 w-12 text-primary" />
                </div>
              </div>
              <div className="text-center">
                <h2 className="mb-2 text-2xl font-semibold">Tell us about your experience</h2>
                <p className="text-muted-foreground">Any previous work or training</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-base">Past Work Experience (Optional)</Label>
                  <Textarea
                    id="experience"
                    value={profile.pastExperience}
                    onChange={(e) => setProfile({ ...profile, pastExperience: e.target.value })}
                    placeholder="Describe any jobs or training you've had..."
                    className="min-h-[120px] text-base"
                    data-testid="textarea-experience"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="years" className="text-base">Years of Experience</Label>
                  <Input
                    id="years"
                    type="number"
                    value={profile.yearsOfExperience}
                    onChange={(e) => setProfile({ ...profile, yearsOfExperience: e.target.value })}
                    placeholder="0"
                    className="h-14 text-base"
                    data-testid="input-years"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 5 && (
          <Card className="border-0 shadow-none">
            <CardContent className="space-y-6 p-6">
              <div className="flex justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-12 w-12 text-primary" />
                </div>
              </div>
              <div className="text-center">
                <h2 className="mb-2 text-2xl font-semibold">Where do you want to work?</h2>
                <p className="text-muted-foreground">Your location preferences</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-base">Current Location</Label>
                  <Input
                    id="location"
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    placeholder="City or area"
                    className="h-14 text-base"
                    data-testid="input-location"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={profile.hasVehicle === "yes" ? "default" : "outline"}
                    className="h-14"
                    onClick={() => setProfile({ ...profile, hasVehicle: profile.hasVehicle === "yes" ? "" : "yes" })}
                    data-testid="button-vehicle-yes"
                  >
                    I have a vehicle
                  </Button>
                  <Button
                    variant={profile.willingToTravel === "yes" ? "default" : "outline"}
                    className="h-14"
                    onClick={() => setProfile({ ...profile, willingToTravel: profile.willingToTravel === "yes" ? "" : "yes" })}
                    data-testid="button-travel-yes"
                  >
                    Can travel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 6 && (
          <Card className="border-0 shadow-none">
            <CardContent className="space-y-6 p-6">
              <div className="flex justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                  <GraduationCap className="h-12 w-12 text-primary" />
                </div>
              </div>
              <div className="text-center">
                <h2 className="mb-2 text-2xl font-semibold">Your education level?</h2>
                <p className="text-muted-foreground">Select your highest education</p>
              </div>
              <div className="grid gap-3">
                {educationOptions.map((edu) => (
                  <Button
                    key={edu}
                    variant={profile.education === edu ? "default" : "outline"}
                    className="h-14 text-base"
                    onClick={() => setProfile({ ...profile, education: edu })}
                    data-testid={`button-education-${edu.toLowerCase().replace(/\s|\//g, '-')}`}
                  >
                    {profile.education === edu && (
                      <CheckCircle2 className="mr-2 h-5 w-5" />
                    )}
                    {edu}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 7 && (
          <Card className="border-0 shadow-none">
            <CardContent className="space-y-6 p-6">
              <div className="flex justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                  <DollarSign className="h-12 w-12 text-primary" />
                </div>
              </div>
              <div className="text-center">
                <h2 className="mb-2 text-2xl font-semibold">Expected salary range?</h2>
                <p className="text-muted-foreground">What you're looking for per month</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="minSalary" className="text-base">Minimum Salary (₹)</Label>
                  <Input
                    id="minSalary"
                    type="number"
                    value={profile.minSalary}
                    onChange={(e) => setProfile({ ...profile, minSalary: e.target.value })}
                    placeholder="e.g., 15000"
                    className="h-14 text-base"
                    data-testid="input-min-salary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxSalary" className="text-base">Maximum Salary (₹)</Label>
                  <Input
                    id="maxSalary"
                    type="number"
                    value={profile.maxSalary}
                    onChange={(e) => setProfile({ ...profile, maxSalary: e.target.value })}
                    placeholder="e.g., 25000"
                    className="h-14 text-base"
                    data-testid="input-max-salary"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    variant={profile.preferredWorkTiming === "morning" ? "default" : "outline"}
                    className="h-12"
                    onClick={() => setProfile({ ...profile, preferredWorkTiming: "morning" })}
                    data-testid="button-timing-morning"
                  >
                    Morning
                  </Button>
                  <Button
                    variant={profile.preferredWorkTiming === "day" ? "default" : "outline"}
                    className="h-12"
                    onClick={() => setProfile({ ...profile, preferredWorkTiming: "day" })}
                    data-testid="button-timing-day"
                  >
                    Day
                  </Button>
                  <Button
                    variant={profile.preferredWorkTiming === "night" ? "default" : "outline"}
                    className="h-12"
                    onClick={() => setProfile({ ...profile, preferredWorkTiming: "night" })}
                    data-testid="button-timing-night"
                  >
                    Night
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="mt-8 flex gap-4">
          <Button
            size="lg"
            disabled={!canProceed()}
            onClick={handleNext}
            className="h-14 flex-1 rounded-full text-base font-medium"
            data-testid="button-next"
          >
            {currentStep === TOTAL_STEPS ? "Find My Roles" : "Continue"}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {currentStep < TOTAL_STEPS && (
          <div className="mt-4 text-center">
            <Button
              variant="ghost"
              onClick={handleNext}
              data-testid="button-skip"
            >
              Skip this question
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
