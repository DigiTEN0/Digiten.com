import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      
      <header className="absolute top-0 left-0 right-0 z-20 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <img 
            src="https://www.digiten.nl/wp-content/uploads/2024/10/Digiten.svg" 
            alt="Digiten" 
            className="h-6 sm:h-8"
            data-testid="img-logo-header"
          />
          <Button 
            variant="ghost" 
            size="sm"
            asChild
            data-testid="button-admin-login"
          >
            <a href="/admin/login">Admin Login</a>
          </Button>
        </div>
      </header>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent/10 border border-accent/20">
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-accent flex-shrink-0" data-testid="icon-badge" />
            <span className="text-xs sm:text-sm font-semibold text-accent whitespace-nowrap" data-testid="text-badge">100+ Roofing Companies Growing</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]" data-testid="text-hero-headline">
            Tired of Losing Roofing Jobs
            <span className="block text-accent mt-2">to Competitors With Better Websites?</span>
          </h1>
          
          <p className="text-base sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-subheadline">
            Stop watching potential customers choose your competition. <strong className="text-foreground">We build you a professional roofing website for FREE.</strong> You only pay to keep it online. Don't love it? You pay absolutely nothing.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 sm:pt-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
              <span className="font-medium">$0 Design Cost</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
              <span className="font-medium">$0 Build Cost</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
              <span className="font-medium">Only $50/month hosting</span>
            </div>
          </div>
          
          <div className="pt-2 sm:pt-4">
            <Button 
              size="lg" 
              className="text-base sm:text-lg px-8 sm:px-10 h-12 sm:h-16 shadow-lg hover:shadow-xl transition-all"
              onClick={onGetStarted}
              data-testid="button-get-started"
            >
              Get My Free Website Now
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
