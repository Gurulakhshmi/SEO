import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Award, TrendingUp } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Results-Driven",
      description: "We focus on delivering measurable ROI through data-backed SEO strategies"
    },
    {
      icon: Users,
      title: "Client-Centric",
      description: "Your success is our success. We build long-term partnerships, not just projects"
    },
    {
      icon: Award,
      title: "Expert Team",
      description: "Our certified SEO specialists stay ahead of algorithm changes and industry trends"
    },
    {
      icon: TrendingUp,
      title: "Transparent Reporting",
      description: "Clear, honest communication with detailed monthly reports on your progress"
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
                data-testid="text-about-title"
              >
                About SEO-pal
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We're a passionate team of SEO experts based in India, dedicated to helping businesses worldwide achieve top search rankings and sustainable organic growth.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div className="space-y-6">
                <h2 
                  className="text-3xl font-bold"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Our Mission
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  At SEO-pal, we believe that every business deserves to be found online. Our mission is to democratize SEO by providing world-class keyword research and content creation services at prices that make sense for businesses of all sizes.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Founded in 2016, we've helped over 500 businesses across 30+ countries improve their search visibility, drive qualified traffic, and achieve their digital marketing goals.
                </p>
              </div>

              <Card>
                <CardContent className="p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        8+
                      </div>
                      <div className="text-sm text-muted-foreground">Years of Experience</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        500+
                      </div>
                      <div className="text-sm text-muted-foreground">Happy Clients</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        30+
                      </div>
                      <div className="text-sm text-muted-foreground">Countries Served</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        98%
                      </div>
                      <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <h2 
                className="text-3xl font-bold text-center mb-12"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Our Values
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <Card key={index} className="text-center" data-testid={`card-value-${index}`}>
                      <CardContent className="p-6 space-y-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="font-semibold text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
                          {value.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {value.description}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
