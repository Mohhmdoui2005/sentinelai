import { MapPin, Mail, Phone } from "lucide-react";
import { Button } from "./ui/button";
import Reveal from "./Reveal";

export default function ContactSection() {
  return (
    <section
      id="contacts"
      className="relative bg-hero-bg py-24 md:py-32 px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-lg pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <Reveal className="text-center mb-16 md:mb-20">
          <p className="text-primary text-xs uppercase tracking-[0.2em] font-medium mb-4">
            Get In Touch
          </p>
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-8 bg-primary/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="h-px w-8 bg-primary/50" />
          </div>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-foreground uppercase tracking-[-0.03em] leading-none">
            Secure Your <span className="text-primary">Future</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal className="space-y-8">
            <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0 mt-1 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-1">
                  Our Location
                </h3>
                <p className="text-muted-foreground text-sm font-light">
                  445 Marconi Blvd, Suite 200
                  <br />
                  Columbus, OH 43215
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0 mt-1 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-1">
                  Email Us
                </h3>
                <p className="text-muted-foreground text-sm font-light">
                  hello@sentinelai.io
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0 mt-1 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-1">
                  Call Us
                </h3>
                <p className="text-muted-foreground text-sm font-light">
                  +1 (614) 555-0199
                </p>
              </div>
            </div>

            <p className="text-muted-foreground/60 text-xs font-light pt-4 border-t border-border/30">
              Available 24/7 for security emergencies. Standard response within 2
              hours.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <form
              className="space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs uppercase tracking-[0.15em] text-muted-foreground font-medium mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-secondary/20 backdrop-blur-sm border border-border/40 rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_20px_-8px_hsl(var(--primary)/0.2)] transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs uppercase tracking-[0.15em] text-muted-foreground font-medium mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-secondary/20 backdrop-blur-sm border border-border/40 rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_20px_-8px_hsl(var(--primary)/0.2)] transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs uppercase tracking-[0.15em] text-muted-foreground font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us about your security needs..."
                  className="w-full bg-secondary/20 backdrop-blur-sm border border-border/40 rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_20px_-8px_hsl(var(--primary)/0.2)] transition-all resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto uppercase tracking-widest text-xs px-8 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.4)] transition-all"
              >
                Send Message
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
