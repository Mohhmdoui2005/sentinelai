import { useState } from "react";
import { Button } from "./ui/button";
import { X, Menu } from "lucide-react";

const NAV_LINKS = ["Services", "About Us", "Projects", "Team", "Contacts"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 lg:px-16 py-5 bg-hero-bg/30 backdrop-blur-sm">
      <div className="text-foreground text-xl font-semibold tracking-tight">
        SENTINEL
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex gap-8 items-center">
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(" ", "-")}`}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest"
          >
            {link}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Button variant="navCta" size="lg" className="hidden md:inline-flex text-xs px-6">
          Get Quote
        </Button>
        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground hover:text-primary transition-colors"
          aria-label="Toggle navigation"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 bg-hero-bg/90 backdrop-blur-md z-40 flex flex-col items-center justify-center">
          <div className="space-y-6 text-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="block text-2xl text-foreground hover:text-primary transition-colors uppercase tracking-widest"
                onClick={() => setOpen(false)}
              >
                {link}
              </a>
            ))}
            <Button variant="navCta" size="lg" onClick={() => setOpen(false)}>
              Get Quote
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
