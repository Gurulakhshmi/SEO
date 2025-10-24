import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Users, Award } from "lucide-react";
import heroImage from "@assets/generated_images/SEO_analytics_dashboard_visualization_87162b39.png";
import { useState } from "react";
import AuditRequestDialog from "./AuditRequestDialog";
import { Link } from "wouter";

export default function HeroSection() {
  const [auditDialogOpen, setAuditDialogOpen] = useState(false);
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
                style={{ fontFamily: 'Poppins, sans-serif' }}
                data-testid="text-hero-title"
              >
                Dominate Search Rankings with Expert{" "}
                <span className="text-primary">SEO Keyword Research</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground" data-testid="text-hero-subtitle">
                India-based expertise with global results. We help businesses skyrocket their organic traffic through data-driven keyword research and strategic content creation.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2" onClick={() => setAuditDialogOpen(true)} data-testid="button-free-audit">
                Get Your Free SEO Audit
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Link href="/services">
                <Button size="lg" variant="outline" data-testid="button-view-services">
                  View Our Services
                </Button>
              </Link>
            </div>
            <AuditRequestDialog open={auditDialogOpen} onOpenChange={setAuditDialogOpen} />

            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="space-y-1" data-testid="stat-clients">
                <div className="flex items-center gap-2 text-primary">
                  <Users className="w-5 h-5" />
                  <span className="text-2xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>500+</span>
                </div>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
              <div className="space-y-1" data-testid="stat-rankings">
                <div className="flex items-center gap-2 text-primary">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-2xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>250%</span>
                </div>
                <p className="text-sm text-muted-foreground">Avg. Traffic Growth</p>
              </div>
              <div className="space-y-1" data-testid="stat-experience">
                <div className="flex items-center gap-2 text-primary">
                  <Award className="w-5 h-5" />
                  <span className="text-2xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>8+</span>
                </div>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>

          <div className="relative" data-testid="hero-image-container">
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img
                src={heroImage}
                alt="SEO Analytics Dashboard showing keyword research and ranking improvements"
                className="w-full h-auto"
                data-testid="img-hero"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
