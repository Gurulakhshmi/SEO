import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, FileText, BarChart3, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import AuditRequestDialog from "@/components/AuditRequestDialog";

export default function Services() {
  const [auditDialogOpen, setAuditDialogOpen] = useState(false);

  const services = [
    {
      icon: Search,
      title: "SEO Keyword Research",
      description: "Discover high-value keywords that your target audience is searching for. Our comprehensive keyword research identifies opportunities to rank higher and drive qualified traffic to your website.",
      features: [
        "In-depth competitor keyword analysis",
        "Long-tail keyword identification",
        "Search intent mapping and categorization",
        "Keyword difficulty and opportunity assessment",
        "Monthly search volume analysis",
        "Detailed keyword strategy report"
      ],
      benefits: [
        "Target the right keywords for your business",
        "Outrank your competitors in search results",
        "Attract visitors ready to convert",
        "Build a sustainable SEO foundation"
      ]
    },
    {
      icon: FileText,
      title: "Content Creation & Strategy",
      description: "Engage your audience with SEO-optimized content that ranks well and converts visitors into customers. Our expert writers create compelling content tailored to your brand and audience.",
      features: [
        "SEO-optimized blog posts and articles",
        "Landing page copywriting",
        "Product and service descriptions",
        "Meta titles and descriptions",
        "Content calendar planning",
        "Editorial guidelines development"
      ],
      benefits: [
        "Improve search engine rankings",
        "Establish thought leadership",
        "Increase organic traffic",
        "Drive conversions and sales"
      ]
    },
    {
      icon: BarChart3,
      title: "Technical SEO Audits",
      description: "Identify and fix technical issues preventing your website from ranking. Our comprehensive audits uncover problems and provide actionable recommendations for improvement.",
      features: [
        "Complete site crawl and analysis",
        "Page speed optimization recommendations",
        "Mobile responsiveness assessment",
        "Schema markup implementation",
        "XML sitemap optimization",
        "Robots.txt configuration"
      ],
      benefits: [
        "Fix crawlability issues",
        "Improve site performance",
        "Enhance user experience",
        "Boost search rankings"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto max-w-7xl px-6">
            <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
              <h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold"
                style={{ fontFamily: 'Poppins, sans-serif' }}
                data-testid="text-services-page-title"
              >
                Our SEO Services
              </h1>
              <p className="text-lg text-muted-foreground">
                Comprehensive SEO solutions designed to boost your online visibility and drive sustainable growth
              </p>
            </div>

            <div className="space-y-12">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card key={index} data-testid={`card-service-detail-${index}`}>
                    <CardHeader>
                      <div className="flex items-start gap-6">
                        <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                        <div className="flex-1 space-y-2">
                          <CardTitle className="text-2xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            {service.title}
                          </CardTitle>
                          <CardDescription className="text-base">
                            {service.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <h3 className="font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            What's Included
                          </h3>
                          <ul className="space-y-3">
                            {service.features.map((feature, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm">
                                <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            Key Benefits
                          </h3>
                          <ul className="space-y-3">
                            {service.benefits.map((benefit, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm">
                                <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="mt-8">
                        <Button 
                          size="lg"
                          onClick={() => setAuditDialogOpen(true)}
                          data-testid={`button-get-started-${index}`}
                        >
                          Get Started
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <AuditRequestDialog open={auditDialogOpen} onOpenChange={setAuditDialogOpen} />
    </div>
  );
}
