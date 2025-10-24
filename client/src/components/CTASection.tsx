import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { useState } from "react";
import AuditRequestDialog from "./AuditRequestDialog";

export default function CTASection() {
  const [auditDialogOpen, setAuditDialogOpen] = useState(false);
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'Poppins, sans-serif' }}
            data-testid="text-cta-title"
          >
            Ready to Boost Your Search Rankings?
          </h2>
          <p className="text-lg opacity-90" data-testid="text-cta-subtitle">
            Get a free SEO audit and discover how we can help you dominate search results. Our experts are ready to create a custom keyword research strategy for your business.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg" 
              variant="secondary"
              className="gap-2"
              onClick={() => setAuditDialogOpen(true)}
              data-testid="button-cta-audit"
            >
              Get Free SEO Audit
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="gap-2 bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10"
              data-testid="button-cta-contact"
            >
              Schedule Consultation
            </Button>
          </div>
          <AuditRequestDialog open={auditDialogOpen} onOpenChange={setAuditDialogOpen} />

          <div className="flex flex-wrap justify-center gap-8 pt-8 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>hello@seo-pal.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+91 98765 43210</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
