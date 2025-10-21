import { Card, CardContent } from "@/components/ui/card";
import { MousePointerClick, FileEdit, Rocket, Heart } from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    number: "1",
    title: "Pick Your Style",
    description: "Choose from 6 professional roofing templates designed to convert visitors into customers.",
  },
  {
    icon: FileEdit,
    number: "2",
    title: "Tell Us About You",
    description: "Fill in your business details, upload your logo, and select your custom domain name.",
  },
  {
    icon: Rocket,
    number: "3",
    title: "We Build for FREE",
    description: "Our team designs and builds your professional website completely free. Zero upfront costs.",
  },
  {
    icon: Heart,
    number: "4",
    title: "Love It? Keep It!",
    description: "Review your finished website. Love it? Pay just $50/month for hosting. Don't love it? Pay nothing.",
  },
];

export function StepsSection() {
  return (
    <section className="py-24 bg-card" data-testid="section-steps">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold" data-testid="text-steps-headline">
            Get Your Website in 4 Simple Steps
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-steps-subheadline">
            From template selection to live website in days, not months. We handle everything.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Card 
                key={step.number}
                className="relative hover-elevate transition-all duration-300"
                data-testid={`card-step-${step.number}`}
              >
                <div className="absolute -top-4 left-6 w-10 h-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-lg shadow-lg">
                  {step.number}
                </div>
                
                <CardContent className="pt-10 pb-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  
                  <h3 className="text-lg sm:text-xl font-semibold" data-testid={`text-step-title-${step.number}`}>
                    {step.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-step-description-${step.number}`}>
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-lg font-semibold text-accent">
            ⚡ Most roofing contractors are live within 5-7 business days
          </p>
        </div>
      </div>
    </section>
  );
}
