import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, FileText, BarChart3, ArrowRight } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Search,
      title: "SEO Keyword Research",
      description: "Comprehensive keyword analysis to identify high-value search terms that drive qualified traffic. We analyze search volume, competition, and user intent to build your perfect keyword strategy.",
      features: ["Competitor Analysis", "Long-tail Keywords", "Search Intent Mapping", "Keyword Difficulty Assessment"],
      highlighted: true,
    },
    {
      icon: FileText,
      title: "Content Creation & Strategy",
      description: "SEO-optimized content that ranks and converts. Our expert writers create engaging, keyword-rich content tailored to your audience and search engine requirements.",
      features: ["Blog Posts & Articles", "Landing Page Copy", "Meta Descriptions", "Content Calendars"],
      highlighted: false,
    },
    {
      icon: BarChart3,
      title: "Technical SEO Audits",
      description: "In-depth technical analysis of your website to identify and fix issues that prevent you from ranking higher. We optimize site speed, structure, and crawlability.",
      features: ["Site Speed Optimization", "Mobile Responsiveness", "Schema Markup", "XML Sitemaps"],
      highlighted: false,
    },
  ];

  return (
    <section className="py-20 bg-muted/30" id="services">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'Poppins, sans-serif' }}
            data-testid="text-services-title"
          >
            Our SEO Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-subtitle">
            Comprehensive SEO solutions designed to boost your online visibility and drive sustainable growth
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index}
                className={`hover-elevate ${service.highlighted ? 'border-primary border-2' : ''}`}
                data-testid={`card-service-${index}`}
              >
                {service.highlighted && (
                  <div className="bg-primary text-primary-foreground text-sm font-semibold text-center py-2 rounded-t-lg">
                    Most Popular
                  </div>
                )}
                <CardHeader className="space-y-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${service.highlighted ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant={service.highlighted ? "default" : "outline"} 
                    className="w-full"
                    data-testid={`button-learn-more-${index}`}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
