import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, X, FileImage } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { FormData } from "@/pages/landing";

interface OnboardingFormProps {
  onComplete: (data: Partial<FormData>) => void;
  initialData: FormData;
  isVisible: boolean;
}

export function OnboardingForm({ onComplete, initialData, isVisible }: OnboardingFormProps) {
  const { toast } = useToast();
  const [formState, setFormState] = useState({
    businessName: initialData.businessName,
    email: initialData.email,
    phone: initialData.phone,
    address: initialData.address,
    domainName: initialData.domainName,
    logoFile: initialData.logoFile,
    logoPreview: initialData.logoUrl,
    needsLogoDesign: initialData.needsLogoDesign,
  });

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload a logo smaller than 5MB",
          variant: "destructive",
        });
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormState({
          ...formState,
          logoFile: file,
          logoPreview: reader.result as string,
          needsLogoDesign: false,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setFormState({
      ...formState,
      logoFile: null,
      logoPreview: "",
      needsLogoDesign: false,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formState.businessName || !formState.email || !formState.phone || 
        !formState.address || !formState.domainName) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    
    onComplete({
      businessName: formState.businessName,
      email: formState.email,
      phone: formState.phone,
      address: formState.address,
      domainName: formState.domainName,
      logoFile: formState.logoFile,
      logoUrl: formState.logoPreview,
      needsLogoDesign: formState.needsLogoDesign,
    });
  };

  if (!isVisible) return null;

  return (
    <section className="py-24 bg-card" data-testid="section-onboarding-form">
      <div className="max-w-4xl mx-auto px-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl" data-testid="text-form-headline">Tell Us About Your Business</CardTitle>
            <CardDescription data-testid="text-form-subheadline">
              Provide your business details and logo. We'll use this to customize your website.
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Business Name */}
              <div className="space-y-2">
                <Label htmlFor="businessName">Business Name *</Label>
                <Input
                  id="businessName"
                  placeholder="e.g., Richardson Roofing Solutions"
                  value={formState.businessName}
                  onChange={(e) => setFormState({ ...formState, businessName: e.target.value })}
                  data-testid="input-business-name"
                />
              </div>
              
              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="info@yourroofing.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    data-testid="input-email"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    data-testid="input-phone"
                  />
                </div>
              </div>
              
              {/* Address */}
              <div className="space-y-2">
                <Label htmlFor="address">Business Address *</Label>
                <Textarea
                  id="address"
                  placeholder="123 Main St, City, State 12345"
                  value={formState.address}
                  onChange={(e) => setFormState({ ...formState, address: e.target.value })}
                  rows={3}
                  data-testid="input-address"
                />
              </div>
              
              {/* Domain Name */}
              <div className="space-y-2">
                <Label htmlFor="domainName">Preferred Domain Name *</Label>
                <Input
                  id="domainName"
                  placeholder="yourroofing.com"
                  value={formState.domainName}
                  onChange={(e) => setFormState({ ...formState, domainName: e.target.value })}
                  data-testid="input-domain-name"
                />
                <p className="text-xs text-muted-foreground">
                  Don't worry if it's taken - we'll help you find alternatives
                </p>
              </div>
              
              {/* Logo Upload */}
              <div className="space-y-2">
                <Label>Company Logo (Optional)</Label>
                
                {!formState.logoPreview ? (
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover-elevate transition-all">
                    <input
                      type="file"
                      id="logo-upload"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                      data-testid="input-logo-upload"
                    />
                    <label htmlFor="logo-upload" className="cursor-pointer">
                      <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="font-medium mb-1" data-testid="text-upload-instruction">
                        Click to upload your logo
                      </p>
                      <p className="text-sm text-muted-foreground">
                        PNG, JPG or SVG (max 5MB)
                      </p>
                    </label>
                  </div>
                ) : (
                  <div className="border border-border rounded-lg p-4 flex items-center gap-4">
                    <img 
                      src={formState.logoPreview} 
                      alt="Logo preview" 
                      className="w-20 h-20 object-contain rounded"
                      data-testid="img-logo-preview"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm" data-testid="text-logo-uploaded">Logo uploaded</p>
                      <p className="text-xs text-muted-foreground">Ready to use</p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={handleRemoveLogo}
                      data-testid="button-remove-logo"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
                
                {/* Logo Design Upsell */}
                {!formState.logoPreview && (
                  <div className="flex items-start gap-3 p-4 bg-accent/5 rounded-lg border border-accent/20">
                    <input
                      type="checkbox"
                      id="needsLogoDesign"
                      checked={formState.needsLogoDesign}
                      onChange={(e) => setFormState({ ...formState, needsLogoDesign: e.target.checked })}
                      className="mt-1"
                      data-testid="checkbox-logo-design"
                    />
                    <label htmlFor="needsLogoDesign" className="flex-1 cursor-pointer">
                      <p className="font-semibold text-sm flex items-center gap-2">
                        <FileImage className="w-4 h-4 text-accent" />
                        Need a professional logo design?
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Add custom logo design for a one-time fee of $150
                      </p>
                    </label>
                  </div>
                )}
              </div>
              
              <Button 
                type="submit" 
                size="lg" 
                className="w-full"
                data-testid="button-continue-to-pricing"
              >
                Continue to Pricing
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
