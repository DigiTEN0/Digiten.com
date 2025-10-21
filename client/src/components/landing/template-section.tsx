import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Home, Building2, CloudRain, Hammer, Wrench, Shield, Clock } from "lucide-react";

interface TemplateSectionProps {
  onSelectTemplate: (templateId: string, templateName: string) => void;
  selectedTemplateId: string;
}

const templates = [
  {
    id: "modern-residential",
    name: "Modern Residential",
    description: "Attract more homeowners with a clean, modern design that builds instant trust",
    icon: Home,
    features: ["Photo gallery showcase", "Instant quote form", "Service area map", "Before/after transformations"],
    tagline: "Perfect for residential contractors",
  },
  {
    id: "commercial-pro",
    name: "Commercial Pro",
    description: "Win commercial contracts with a professional design that showcases your credentials",
    icon: Building2,
    features: ["Project portfolio", "Safety certifications display", "Commercial services breakdown", "Expert team showcase"],
    tagline: "Built for commercial specialists",
  },
  {
    id: "storm-damage",
    name: "Storm Damage Specialist",
    description: "Convert emergency leads 24/7 with instant response forms and insurance guidance",
    icon: CloudRain,
    features: ["24/7 emergency call-to-action", "Insurance claim help", "Fast damage assessment", "Urgent response guarantee"],
    tagline: "Optimized for storm response",
  },
  {
    id: "repair-maintenance",
    name: "Repair & Maintenance",
    description: "Build recurring revenue with maintenance plans and loyalty-focused design",
    icon: Wrench,
    features: ["Maintenance plan packages", "Repair service pricing", "Extended warranty info", "5-star customer reviews"],
    tagline: "Ideal for maintenance services",
  },
  {
    id: "new-construction",
    name: "New Construction",
    description: "Impress builders and architects with detailed process breakdowns and financing options",
    icon: Hammer,
    features: ["Material selection guide", "Installation process timeline", "Project timeline calculator", "Flexible financing options"],
    tagline: "Designed for new builds",
  },
  {
    id: "premium-elite",
    name: "Premium Elite",
    description: "Target high-end clients with luxury-focused design and premium material showcases",
    icon: Shield,
    features: ["Premium materials catalog", "Lifetime warranty details", "VIP concierge service", "Luxury finish options"],
    tagline: "High-end roofing excellence",
  },
];

export function TemplateSection({ onSelectTemplate, selectedTemplateId }: TemplateSectionProps) {
  return (
    <section className="py-24 bg-card" data-testid="section-templates">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold" data-testid="text-templates-headline">
            Pick the Design That Fits
            <span className="block text-accent mt-2">Your Roofing Business Best</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-templates-subheadline">
            Each template is professionally designed to convert visitors into paying customers. We build it for FREE - you only pay for hosting.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => {
            const Icon = template.icon;
            const isSelected = selectedTemplateId === template.id;
            
            return (
              <Card 
                key={template.id}
                className={`hover-elevate transition-all duration-300 relative ${
                  isSelected ? "ring-2 ring-accent shadow-xl" : ""
                }`}
                data-testid={`card-template-${template.id}`}
              >
                {isSelected && (
                  <div className="absolute -top-3 -right-3 bg-accent rounded-full p-1.5 shadow-lg">
                    <CheckCircle2 className="w-5 h-5 text-accent-foreground" />
                  </div>
                )}
                
                <CardHeader className="space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-accent uppercase tracking-wide mb-2">
                      {template.tagline}
                    </div>
                    <CardTitle className="text-2xl" data-testid={`text-template-name-${template.id}`}>
                      {template.name}
                    </CardTitle>
                    <CardDescription className="mt-2 text-base" data-testid={`text-template-description-${template.id}`}>
                      {template.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {template.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <span data-testid={`text-template-feature-${template.id}-${index}`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className="w-full"
                    variant={isSelected ? "default" : "outline"}
                    size="lg"
                    onClick={() => onSelectTemplate(template.id, template.name)}
                    data-testid={`button-select-template-${template.id}`}
                  >
                    {isSelected ? "✓ Selected" : "Start With This Design"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-12 text-center space-y-6">
          <p className="text-sm text-muted-foreground">
            Not sure which template? No problem! We'll help you choose during your free consultation.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              <span>Takes 2 minutes</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              <span>100% Risk-Free</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
