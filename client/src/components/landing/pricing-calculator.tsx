import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Check, TrendingUp, Zap, MapPin, Share2, Star } from "lucide-react";
import type { FormData } from "@/pages/landing";

interface PricingCalculatorProps {
  onComplete: (data: Partial<FormData>) => void;
  formData: FormData;
  isVisible: boolean;
}

const upsells = [
  {
    id: "seo",
    key: "includeSeo" as keyof FormData,
    name: "SEO Optimization",
    description: "Get found on Google. Rank higher for 'roofing near me' searches",
    price: 15,
    icon: TrendingUp,
    highlight: true,
  },
  {
    id: "leadgen",
    key: "includeLeadGen" as keyof FormData,
    name: "Lead Generation Forms",
    description: "Convert visitors into customers with optimized contact forms",
    price: 10,
    icon: Zap,
    highlight: true,
  },
  {
    id: "googlebusiness",
    key: "includeGoogleBusiness" as keyof FormData,
    name: "Google Business Integration",
    description: "Sync your website with Google My Business for maximum visibility",
    price: 15,
    icon: MapPin,
    highlight: true,
  },
  {
    id: "socialmedia",
    key: "includeSocialMedia" as keyof FormData,
    name: "Social Media Integration",
    description: "Connect Facebook, Instagram, and other social platforms",
    price: 10,
    icon: Share2,
    highlight: false,
  },
  {
    id: "reviews",
    key: "includeReviewManagement" as keyof FormData,
    name: "Review Management System",
    description: "Automatically collect and display 5-star reviews from customers",
    price: 15,
    icon: Star,
    highlight: false,
  },
];

export function PricingCalculator({ onComplete, formData, isVisible }: PricingCalculatorProps) {
  const [selections, setSelections] = useState({
    includeMaintenance: formData.includeMaintenance,
    includeSeo: formData.includeSeo,
    includeLeadGen: formData.includeLeadGen,
    includeGoogleBusiness: formData.includeGoogleBusiness,
    includeSocialMedia: formData.includeSocialMedia,
    includeReviewManagement: formData.includeReviewManagement,
  });

  const calculateTotal = () => {
    const basePrice = 50; // Website
    const domainPrice = 10;
    const maintenancePrice = selections.includeMaintenance ? 20 : 0;
    const seoPrice = selections.includeSeo ? 15 : 0;
    const leadGenPrice = selections.includeLeadGen ? 10 : 0;
    const googleBusinessPrice = selections.includeGoogleBusiness ? 15 : 0;
    const socialMediaPrice = selections.includeSocialMedia ? 10 : 0;
    const reviewManagementPrice = selections.includeReviewManagement ? 15 : 0;
    
    return basePrice + domainPrice + maintenancePrice + seoPrice + 
           leadGenPrice + googleBusinessPrice + socialMediaPrice + reviewManagementPrice;
  };

  const handleContinue = () => {
    onComplete(selections);
  };

  if (!isVisible) return null;

  return (
    <section className="py-24 bg-background" data-testid="section-pricing-calculator">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold" data-testid="text-pricing-headline">
            What You Pay For
            <span className="block text-accent text-3xl md:text-4xl mt-2">(The Website Is FREE)</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-pricing-subheadline">
            We build your website for FREE. You only pay for hosting, domain, and optional growth features.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Base Package */}
          <div className="lg:col-span-2 space-y-6">
            {/* Base Package Card */}
            <Card className="border-accent/50 bg-accent/5">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-2xl" data-testid="text-base-package">Website Hosting</CardTitle>
                  <Badge variant="default" className="bg-accent">Required</Badge>
                </div>
                <CardDescription>Keep your FREE website online 24/7</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold" data-testid="text-base-price">$50</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-accent" />
                    <span><strong>FREE</strong> professional website design</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-accent" />
                    <span><strong>FREE</strong> website build & setup</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-accent" />
                    <span>Premium hosting & servers</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-accent" />
                    <span>SSL security & 99.9% uptime</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Domain */}
            <Card className="border-accent/30">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold" data-testid="text-domain-service">Domain Registration</p>
                    <Badge variant="outline" className="text-xs">Required</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Your custom web address (e.g., yourroofing.com)</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold" data-testid="text-domain-price">$10</p>
                  <p className="text-xs text-muted-foreground">/month</p>
                </div>
              </CardContent>
            </Card>
            
            {/* Optional Maintenance */}
            <Card>
              <CardContent className="p-6 flex items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <Label htmlFor="maintenance" className="font-semibold cursor-pointer" data-testid="text-maintenance-label">
                      Website Maintenance & Updates
                    </Label>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Monthly content updates, security patches, and technical support
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-bold" data-testid="text-maintenance-price">$20</p>
                    <p className="text-xs text-muted-foreground">/month</p>
                  </div>
                  <Switch 
                    id="maintenance"
                    checked={selections.includeMaintenance}
                    onCheckedChange={(checked) => setSelections({ ...selections, includeMaintenance: checked })}
                    data-testid="switch-maintenance"
                  />
                </div>
              </CardContent>
            </Card>
            
            {/* Growth Upsells */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold" data-testid="text-upsells-headline">Grow Your Business Faster</h3>
              
              {upsells.map((upsell) => {
                const Icon = upsell.icon;
                return (
                  <Card 
                    key={upsell.id}
                    className={upsell.highlight ? "border-accent/30" : ""}
                  >
                    <CardContent className="p-6 flex items-center justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <p className="font-semibold" data-testid={`text-upsell-name-${upsell.id}`}>
                            {upsell.name}
                          </p>
                          <p className="text-sm text-muted-foreground" data-testid={`text-upsell-description-${upsell.id}`}>
                            {upsell.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xl font-bold" data-testid={`text-upsell-price-${upsell.id}`}>
                            +${upsell.price}
                          </p>
                          <p className="text-xs text-muted-foreground">/month</p>
                        </div>
                        <Switch 
                          checked={Boolean(selections[upsell.key as keyof typeof selections])}
                          onCheckedChange={(checked) => setSelections({ ...selections, [upsell.key]: checked })}
                          data-testid={`switch-${upsell.id}`}
                        />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
          
          {/* Right: Total Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle data-testid="text-total-headline">Your Investment</CardTitle>
                <CardDescription>Simple, transparent pricing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold" data-testid="text-monthly-total">
                      ${calculateTotal()}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  
                  {formData.needsLogoDesign && (
                    <div className="mt-4 p-3 bg-accent/5 rounded-lg border border-accent/20">
                      <p className="text-sm font-semibold">One-time charges:</p>
                      <p className="text-sm text-muted-foreground" data-testid="text-logo-design-fee">
                        Logo Design: $150
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="space-y-2 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-accent" />
                    <span className="text-muted-foreground">Cancel anytime</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-accent" />
                    <span className="text-muted-foreground">No setup fees</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-accent" />
                    <span className="text-muted-foreground">Risk-free guarantee</span>
                  </div>
                </div>
                
                <Button 
                  size="lg" 
                  className="w-full"
                  onClick={handleContinue}
                  data-testid="button-review-order"
                >
                  Review Your Order
                </Button>
                
                <p className="text-xs text-center text-muted-foreground" data-testid="text-guarantee">
                  Don't love the design? You pay nothing. Zero risk.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
