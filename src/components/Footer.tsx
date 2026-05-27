const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about-us" },
  { label: "Projects", href: "#projects" },
  { label: "Team", href: "#team" },
  { label: "Contacts", href: "#contacts" },
];

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border/20 px-6 md:px-10 lg:px-16 py-10 md:py-14">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-foreground text-lg font-semibold tracking-tight">
          SENTINEL <span className="text-primary font-bold">AI</span>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground/50 font-light">
          &copy; {new Date().getFullYear()} Sentinel AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
