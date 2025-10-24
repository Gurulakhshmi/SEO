import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Twitter, Linkedin, Instagram, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useState } from "react";
import { insertNewsletterSubscriptionSchema, type InsertNewsletterSubscription } from "@shared/schema";

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const newsletterMutation = useMutation({
    mutationFn: async (data: InsertNewsletterSubscription) => {
      return await apiRequest("POST", "/api/newsletter/subscribe", data);
    },
    onSuccess: () => {
      toast({
        title: "Successfully subscribed!",
        description: "You'll receive SEO tips and insights in your inbox.",
      });
      setEmail("");
    },
    onError: (error: any) => {
      toast({
        title: "Subscription failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = insertNewsletterSubscriptionSchema.safeParse({ email });
    if (!result.success) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }
    newsletterMutation.mutate(result.data);
  };

  const footerLinks = {
    services: [
      { name: "SEO Keyword Research", path: "/services" },
      { name: "Content Creation", path: "/services" },
      { name: "Technical SEO", path: "/services" },
      { name: "SEO Consulting", path: "/services" },
    ],
    resources: [
      { name: "Blog", path: "/blog" },
      { name: "Case Studies", path: "/case-studies" },
      { name: "SEO Guide", path: "/resources" },
      { name: "Free Tools", path: "/tools" },
    ],
    company: [
      { name: "About Us", path: "/about" },
      { name: "Contact", path: "/contact" },
      { name: "Careers", path: "/careers" },
      { name: "Privacy Policy", path: "/privacy" },
    ],
  };

  return (
    <footer className="bg-card border-t border-card-border">
      <div className="container mx-auto max-w-7xl px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <h3 
              className="text-2xl font-bold text-primary"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              SEO-pal
            </h3>
            <p className="text-sm text-muted-foreground">
              Expert SEO keyword research and content creation services helping businesses worldwide achieve top search rankings.
            </p>
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Proudly serving clients worldwide from India</span>
            </div>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" data-testid="link-facebook">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="link-twitter">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="link-linkedin">
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="link-instagram">
                <Instagram className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link href={link.path}>
                    <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link.name}
                    </button>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <Link href={link.path}>
                    <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link.name}
                    </button>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold" style={{ fontFamily: 'Poppins, sans-serif' }}>Newsletter</h4>
            <p className="text-sm text-muted-foreground">
              Get SEO tips and insights delivered to your inbox
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Your email"
                className="flex-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="input-newsletter-email"
              />
              <Button 
                type="submit" 
                disabled={newsletterMutation.isPending}
                data-testid="button-newsletter-subscribe"
              >
                {newsletterMutation.isPending ? "..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-wrap justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2024 SEO-pal. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy">
                <button className="hover:text-foreground transition-colors">Privacy Policy</button>
              </Link>
              <Link href="/terms">
                <button className="hover:text-foreground transition-colors">Terms of Service</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
