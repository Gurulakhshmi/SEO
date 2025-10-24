import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import AuditRequestDialog from "./AuditRequestDialog";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [auditDialogOpen, setAuditDialogOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center space-x-2 hover-elevate active-elevate-2 rounded-md px-3 py-2">
              <span className="text-2xl font-bold text-primary" style={{ fontFamily: 'Poppins, sans-serif' }}>
                SEO-pal
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path} data-testid={`link-${item.name.toLowerCase()}`}>
                <Button
                  variant="ghost"
                  className={location === item.path ? "bg-accent" : ""}
                >
                  {item.name}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="default" onClick={() => setAuditDialogOpen(true)} data-testid="button-get-started">
              Get Free Audit
            </Button>
          </div>
          <AuditRequestDialog open={auditDialogOpen} onOpenChange={setAuditDialogOpen} />

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2" data-testid="mobile-menu">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Button>
              </Link>
            ))}
            <Button variant="default" className="w-full mt-4" onClick={() => { setAuditDialogOpen(true); setMobileMenuOpen(false); }}>
              Get Free Audit
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
