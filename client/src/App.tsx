import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/header";
import Home from "@/pages/home";
import ProfileBuilder from "@/pages/profile-builder";
import ChatOnboarding from "@/pages/chat-onboarding";
import RoleDiscovery from "@/pages/role-discovery";
import RoleDetails from "@/pages/role-details";
import LearningRoadmap from "@/pages/learning-roadmap";
import JobListings from "@/pages/job-listings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
    <Route path="/profile" component={ProfileBuilder} />
    <Route path="/chat" component={ChatOnboarding} />
      <Route path="/roles" component={RoleDiscovery} />
      <Route path="/roles/:id" component={RoleDetails} />
      <Route path="/roadmap/:id" component={LearningRoadmap} />
      <Route path="/jobs/:roleId" component={JobListings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Header />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
