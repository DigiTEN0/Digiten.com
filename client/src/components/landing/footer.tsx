import { CheckCircle2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="md:col-span-2 space-y-3 sm:space-y-4">
            <img 
              src="https://www.digiten.nl/wp-content/uploads/2024/10/Digiten.svg" 
              alt="Digiten" 
              className="h-6 sm:h-8"
              data-testid="img-logo-footer"
            />
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md" data-testid="text-footer-description">
              FREE website design and build for roofing contractors. 
              You only pay for hosting. 100% risk-free. Join 100+ successful roofing businesses.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base" data-testid="text-footer-heading-1">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#templates" className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-templates">
                  Templates
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pricing">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-testimonials">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base" data-testid="text-footer-heading-2">Guarantees</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground" data-testid="text-guarantee-1">
                <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                <span>100% FREE Design</span>
              </li>
              <li className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground" data-testid="text-guarantee-2">
                <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                <span>100% FREE Build</span>
              </li>
              <li className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground" data-testid="text-guarantee-3">
                <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                <span>Pay Only for Hosting</span>
              </li>
              <li className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground" data-testid="text-guarantee-4">
                <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                <span>Zero Risk Guarantee</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-muted-foreground" data-testid="text-copyright">
            © {new Date().getFullYear()} Digiten. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6">
            <a href="/privacy" className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-privacy">
              Privacy Policy
            </a>
            <a href="/terms" className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-terms">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
