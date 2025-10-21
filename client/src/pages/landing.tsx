import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { HeroSection } from "@/components/landing/hero-section";
import { StepsSection } from "@/components/landing/steps-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { TemplateSection } from "@/components/landing/template-section";
import { OnboardingForm } from "@/components/landing/onboarding-form";
import { PricingCalculator } from "@/components/landing/pricing-calculator";
import { OrderSummary } from "@/components/landing/order-summary";
import { Footer } from "@/components/landing/footer";

export interface FormData {
  templateId: string;
  templateName: string;
  businessName: string;
  email: string;
  phone: string;
  address: string;
  domainName: string;
  logoFile: File | null;
  logoUrl: string;
  needsLogoDesign: boolean;
  includeMaintenance: boolean;
  includeSeo: boolean;
  includeLeadGen: boolean;
  includeGoogleBusiness: boolean;
  includeSocialMedia: boolean;
  includeReviewManagement: boolean;
}

export default function Landing() {
  const [currentStep, setCurrentStep] = useState<"hero" | "templates" | "form" | "pricing" | "summary">("hero");
  const [formData, setFormData] = useState<FormData>({
    templateId: "",
    templateName: "",
    businessName: "",
    email: "",
    phone: "",
    address: "",
    domainName: "",
    logoFile: null,
    logoUrl: "",
    needsLogoDesign: false,
    includeMaintenance: false,
    includeSeo: false,
    includeLeadGen: false,
    includeGoogleBusiness: false,
    includeSocialMedia: false,
    includeReviewManagement: false,
  });

  const templatesRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleGetStarted = () => {
    setCurrentStep("templates");
    scrollToSection(templatesRef);
  };

  const handleTemplateSelect = (templateId: string, templateName: string) => {
    setFormData({ ...formData, templateId, templateName });
    setCurrentStep("form");
    setTimeout(() => scrollToSection(formRef), 100);
  };

  const handleFormComplete = (data: Partial<FormData>) => {
    setFormData({ ...formData, ...data });
    setCurrentStep("pricing");
    setTimeout(() => scrollToSection(pricingRef), 100);
  };

  const handlePricingComplete = (data: Partial<FormData>) => {
    setFormData({ ...formData, ...data });
    setCurrentStep("summary");
    setTimeout(() => scrollToSection(summaryRef), 100);
  };

  const calculatePricing = () => {
    const basePrice = 50; // Website
    const domainPrice = 10;
    const maintenancePrice = formData.includeMaintenance ? 20 : 0;
    const seoPrice = formData.includeSeo ? 15 : 0;
    const leadGenPrice = formData.includeLeadGen ? 10 : 0;
    const googleBusinessPrice = formData.includeGoogleBusiness ? 15 : 0;
    const socialMediaPrice = formData.includeSocialMedia ? 10 : 0;
    const reviewManagementPrice = formData.includeReviewManagement ? 15 : 0;
    
    const monthlyTotal = basePrice + domainPrice + maintenancePrice + seoPrice + 
                        leadGenPrice + googleBusinessPrice + socialMediaPrice + reviewManagementPrice;
    
    const oneTimeTotal = formData.needsLogoDesign ? 150 : 0;
    
    return { monthlyTotal, oneTimeTotal };
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onGetStarted={handleGetStarted} />
      
      <StepsSection />
      
      <TestimonialsSection />
      
      <div ref={templatesRef}>
        <TemplateSection 
          onSelectTemplate={handleTemplateSelect}
          selectedTemplateId={formData.templateId}
        />
      </div>
      
      {currentStep !== "hero" && (
        <div ref={formRef}>
          <OnboardingForm 
            onComplete={handleFormComplete}
            initialData={formData}
            isVisible={["form", "pricing", "summary"].includes(currentStep)}
          />
        </div>
      )}
      
      {["pricing", "summary"].includes(currentStep) && (
        <div ref={pricingRef}>
          <PricingCalculator 
            onComplete={handlePricingComplete}
            formData={formData}
            isVisible={["pricing", "summary"].includes(currentStep)}
          />
        </div>
      )}
      
      {currentStep === "summary" && (
        <div ref={summaryRef}>
          <OrderSummary 
            formData={formData}
            pricing={calculatePricing()}
          />
        </div>
      )}
      
      <Footer />
    </div>
  );
}
