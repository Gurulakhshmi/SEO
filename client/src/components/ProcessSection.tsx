import { Search, Target, Rocket, TrendingUp } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      icon: Search,
      title: "Research",
      description: "Deep dive into your industry, competitors, and target audience to identify opportunities"
    },
    {
      icon: Target,
      title: "Strategy",
      description: "Create a customized SEO roadmap with keyword targets and content plan"
    },
    {
      icon: Rocket,
      title: "Implementation",
      description: "Execute on-page optimization, content creation, and technical improvements"
    },
    {
      icon: TrendingUp,
      title: "Optimization",
      description: "Monitor performance, analyze data, and continuously refine for better results"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'Poppins, sans-serif' }}
            data-testid="text-process-title"
          >
            Our Proven Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A systematic approach to SEO that delivers measurable results
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2"></div>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center space-y-4" data-testid={`step-${index}`}>
                  <div className="relative inline-block">
                    <div className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto relative z-10 border-4 border-background">
                      <Icon className="w-10 h-10" />
                    </div>
                    <div className="absolute top-0 left-0 w-full h-full rounded-full bg-primary/20 blur-lg"></div>
                  </div>
                  <div className="space-y-2">
                    <h3 
                      className="text-xl font-semibold"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
