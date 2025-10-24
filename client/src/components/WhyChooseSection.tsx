import { CheckCircle2 } from "lucide-react";

export default function WhyChooseSection() {
  const benefits = [
    {
      title: "India Advantage, Global Standards",
      description: "Get world-class SEO services at competitive prices without compromising on quality"
    },
    {
      title: "Proven Methodology",
      description: "Our data-driven approach has helped 500+ businesses improve their search rankings"
    },
    {
      title: "Transparent Reporting",
      description: "Detailed monthly reports showing keyword rankings, traffic growth, and ROI"
    },
    {
      title: "Dedicated Account Manager",
      description: "Direct access to SEO experts who understand your business goals"
    }
  ];

  const stats = [
    { value: "500+", label: "Projects Completed" },
    { value: "98%", label: "Client Retention" },
    { value: "250%", label: "Avg Traffic Increase" },
    { value: "3.2x", label: "ROI Average" }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'Poppins, sans-serif' }}
            data-testid="text-why-choose-title"
          >
            Why Choose SEO-pal?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4" data-testid={`benefit-${index}`}>
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="bg-card border border-card-border rounded-lg p-6 text-center space-y-2"
                data-testid={`stat-${index}`}
              >
                <div 
                  className="text-4xl font-bold text-primary"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
