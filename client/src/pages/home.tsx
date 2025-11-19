import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Briefcase, TrendingUp, MapPin, Users, CheckCircle2, Star } from "lucide-react";
import heroImage from "@assets/generated_images/Diverse_Indian_workers_hero_de6dba7e.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold">JobSeeker</span>
          </div>
          <Link href="/profile">
            <Button size="sm" data-testid="button-start-header">
              Get Started
            </Button>
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden" style={{ height: "60vh", minHeight: "400px" }}>
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Diverse workers finding their perfect jobs" 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        </div>
        <div className="relative container mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
          <h1 className="mb-4 text-3xl font-semibold text-white md:text-5xl">
            Find Your Perfect Job Role
          </h1>
          <p className="mb-8 max-w-2xl text-lg text-white/90 md:text-xl">
            Discover roles that match your skills. Get a simple roadmap to become job-ready. Find opportunities designed for you.
          </p>
          <Link href="/profile">
            <Button 
              size="lg" 
              className="h-14 rounded-full px-8 text-base font-medium shadow-lg"
              data-testid="button-start-journey"
            >
              Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-center text-2xl font-semibold md:text-3xl">How It Works</h2>
          <p className="mb-12 text-center text-muted-foreground">Simple steps to find your ideal career path</p>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="hover-elevate" data-testid="card-step-1">
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-medium">Build Your Profile</h3>
                <p className="text-muted-foreground">
                  Answer simple questions about your skills, interests, and what you're looking for
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-step-2">
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-medium">Discover Your Role</h3>
                <p className="text-muted-foreground">
                  Get personalized role suggestions that match your profile perfectly
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-step-3">
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-medium">Get Job-Ready</h3>
                <p className="text-muted-foreground">
                  Follow a clear learning roadmap and find jobs that are right for you
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-center text-2xl font-semibold md:text-3xl">Popular Job Roles</h2>
          <p className="mb-12 text-center text-muted-foreground">Explore opportunities in high-demand fields</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Delivery Driver", icon: "🛵", color: "bg-blue-500/10 text-blue-600" },
              { name: "Warehouse Associate", icon: "📦", color: "bg-orange-500/10 text-orange-600" },
              { name: "Sales Executive", icon: "💼", color: "bg-green-500/10 text-green-600" },
              { name: "Security Guard", icon: "🛡️", color: "bg-purple-500/10 text-purple-600" },
            ].map((role, i) => (
              <Card key={i} className="hover-elevate" data-testid={`card-role-${i}`}>
                <CardContent className="p-6">
                  <div className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg ${role.color} text-2xl`}>
                    {role.icon}
                  </div>
                  <h3 className="font-medium">{role.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">Success Stories</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card data-testid="card-testimonial-1">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mb-4 text-muted-foreground">
                  "This platform helped me understand what jobs I'm good for. The learning roadmap was very clear and easy to follow."
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
                    RK
                  </div>
                  <div>
                    <div className="font-medium">Rajesh Kumar</div>
                    <div className="text-sm text-muted-foreground">Delivery Driver, Mumbai</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-testimonial-2">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mb-4 text-muted-foreground">
                  "I never knew there were so many job options for me. The suggestions matched my skills perfectly!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
                    PS
                  </div>
                  <div>
                    <div className="font-medium">Priya Sharma</div>
                    <div className="text-sm text-muted-foreground">Sales Executive, Delhi</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-primary-foreground md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-2xl font-semibold md:text-3xl">Ready to Start Your Journey?</h2>
          <p className="mb-8 text-lg text-primary-foreground/90">
            Build your profile in minutes and discover opportunities waiting for you
          </p>
          <Link href="/profile">
            <Button 
              size="lg" 
              variant="secondary"
              className="h-14 rounded-full px-8 text-base font-medium"
              data-testid="button-begin-profile"
            >
              Begin Your Profile <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 JobSeeker. Helping job seekers find their perfect role.</p>
        </div>
      </footer>
    </div>
  );
}
