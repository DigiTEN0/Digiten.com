import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Shield, Mail } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { FormData } from "@/pages/landing";

interface OrderSummaryProps {
  formData: FormData;
  pricing: {
    monthlyTotal: number;
    oneTimeTotal: number;
  };
}

export function OrderSummary({ formData, pricing }: OrderSummaryProps) {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const submitMutation = useMutation({
    mutationFn: async () => {
      const formDataToSend = new FormData();
      
      // Add all form fields
      formDataToSend.append("templateId", formData.templateId);
      formDataToSend.append("templateName", formData.templateName);
      formDataToSend.append("businessName", formData.businessName);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("address", formData.address);
      formDataToSend.append("domainName", formData.domainName);
      formDataToSend.append("needsLogoDesign", String(formData.needsLogoDesign));
      formDataToSend.append("includeMaintenance", String(formData.includeMaintenance));
      formDataToSend.append("includeSeo", String(formData.includeSeo));
      formDataToSend.append("includeLeadGen", String(formData.includeLeadGen));
      formDataToSend.append("includeGoogleBusiness", String(formData.includeGoogleBusiness));
      formDataToSend.append("includeSocialMedia", String(formData.includeSocialMedia));
      formDataToSend.append("includeReviewManagement", String(formData.includeReviewManagement));
      formDataToSend.append("monthlyTotal", String(pricing.monthlyTotal));
      formDataToSend.append("oneTimeTotal", String(pricing.oneTimeTotal));
      
      // Add logo file if exists
      if (formData.logoFile) {
        formDataToSend.append("logo", formData.logoFile);
      }
      
      const response = await fetch("/api/submissions", {
        method: "POST",
        body: formDataToSend,
      });
      
      if (!response.ok) {
        throw new Error("Failed to submit order");
      }
      
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Order submitted successfully!",
        description: "We'll send your design within 2-3 business days",
      });
    },
    onError: () => {
      toast({
        title: "Submission failed",
        description: "Please try again or contact support",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    submitMutation.mutate();
  };

  if (isSubmitted) {
    return (
      <section className="py-24 bg-card" data-testid="section-order-submitted">
        <div className="max-w-3xl mx-auto px-6">
          <Card className="text-center">
            <CardContent className="pt-12 pb-12 space-y-6">
              <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-accent" />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-3xl font-bold" data-testid="text-success-headline">
                  Order Submitted Successfully!
                </h2>
                <p className="text-lg text-muted-foreground" data-testid="text-success-message">
                  Thank you, {formData.businessName}! We've received your order.
                </p>
              </div>
              
              <div className="bg-background p-6 rounded-lg space-y-4 max-w-md mx-auto">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-0.5" />
                  <div className="text-left">
                    <p className="font-semibold text-sm">Check Your Email</p>
                    <p className="text-sm text-muted-foreground">
                      Confirmation sent to {formData.email}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5" />
                  <div className="text-left">
                    <p className="font-semibold text-sm">Next Steps</p>
                    <p className="text-sm text-muted-foreground">
                      We'll send your custom website design in 2-3 business days
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-accent mt-0.5" />
                  <div className="text-left">
                    <p className="font-semibold text-sm">Risk-Free Guarantee</p>
                    <p className="text-sm text-muted-foreground">
                      If you don't love it, you pay nothing
                    </p>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground">
                Order ID: #{Math.random().toString(36).substring(7).toUpperCase()}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-card" data-testid="section-order-summary">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl font-bold" data-testid="text-summary-headline">
            Review Your Order
          </h2>
          <p className="text-lg text-accent font-semibold mb-2">
            Website Design & Build: 100% FREE
          </p>
          <p className="text-lg text-muted-foreground" data-testid="text-summary-subheadline">
            You only pay for hosting and services below
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Business Info */}
            <Card>
              <CardHeader>
                <CardTitle data-testid="text-business-info-header">Business Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Business Name</p>
                  <p className="font-semibold" data-testid="text-summary-business-name">{formData.businessName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-semibold" data-testid="text-summary-email">{formData.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-semibold" data-testid="text-summary-phone">{formData.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Domain</p>
                  <p className="font-semibold" data-testid="text-summary-domain">{formData.domainName}</p>
                </div>
              </CardContent>
            </Card>
            
            {/* Template */}
            <Card>
              <CardHeader>
                <CardTitle data-testid="text-template-header">Selected Template</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold" data-testid="text-summary-template">{formData.templateName}</p>
              </CardContent>
            </Card>
            
            {/* Logo */}
            <Card>
              <CardHeader>
                <CardTitle data-testid="text-logo-header">Logo</CardTitle>
              </CardHeader>
              <CardContent>
                {formData.logoUrl ? (
                  <div className="flex items-center gap-3">
                    <img 
                      src={formData.logoUrl} 
                      alt="Your logo" 
                      className="w-16 h-16 object-contain rounded border border-border"
                      data-testid="img-summary-logo"
                    />
                    <p className="text-sm text-muted-foreground">Logo uploaded</p>
                  </div>
                ) : formData.needsLogoDesign ? (
                  <Badge variant="secondary" data-testid="badge-logo-design">
                    Logo Design Service Included ($150)
                  </Badge>
                ) : (
                  <p className="text-sm text-muted-foreground" data-testid="text-no-logo">No logo provided</p>
                )}
              </CardContent>
            </Card>
            
            {/* Selected Features */}
            <Card>
              <CardHeader>
                <CardTitle data-testid="text-features-header">Selected Features</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Website Build & Hosting ($50/mo)</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Domain Registration ($10/mo)</span>
                  </li>
                  {formData.includeMaintenance && (
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span>Maintenance & Updates ($20/mo)</span>
                    </li>
                  )}
                  {formData.includeSeo && (
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span>SEO Optimization ($15/mo)</span>
                    </li>
                  )}
                  {formData.includeLeadGen && (
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span>Lead Generation Forms ($10/mo)</span>
                    </li>
                  )}
                  {formData.includeGoogleBusiness && (
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span>Google Business Integration ($15/mo)</span>
                    </li>
                  )}
                  {formData.includeSocialMedia && (
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span>Social Media Integration ($10/mo)</span>
                    </li>
                  )}
                  {formData.includeReviewManagement && (
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span>Review Management System ($15/mo)</span>
                    </li>
                  )}
                </ul>
              </CardContent>
            </Card>
          </div>
          
          {/* Pricing Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle data-testid="text-pricing-summary-header">Pricing Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Monthly Subscription</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold" data-testid="text-final-monthly-total">
                      ${pricing.monthlyTotal}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </div>
                
                {pricing.oneTimeTotal > 0 && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">One-time Fees</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold" data-testid="text-final-onetime-total">
                        ${pricing.oneTimeTotal}
                      </span>
                    </div>
                  </div>
                )}
                
                <div className="space-y-2 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span className="text-muted-foreground">Cancel anytime</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span className="text-muted-foreground">No setup fees</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span className="text-muted-foreground">Risk-free guarantee</span>
                  </div>
                </div>
                
                <Button 
                  size="lg" 
                  className="w-full"
                  onClick={handleSubmit}
                  disabled={submitMutation.isPending}
                  data-testid="button-submit-order"
                >
                  {submitMutation.isPending ? "Submitting..." : "Submit Order"}
                </Button>
                
                <div className="bg-accent/5 p-4 rounded-lg border border-accent/20">
                  <p className="text-xs font-semibold mb-1 text-accent">100% FREE Design & Build</p>
                  <p className="text-xs text-muted-foreground">
                    We'll email your custom design in 2-3 days. Love it? Start paying for hosting. 
                    Don't love it? You pay absolutely nothing. Zero risk.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
