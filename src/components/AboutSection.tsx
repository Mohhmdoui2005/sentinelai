import Reveal from "./Reveal";

const values = [
  {
    title: "Precision",
    description:
      "Every system we deploy is engineered to exact specifications. No shortcuts, no half-measures \u2014 just rigorous precision across every layer of security.",
  },
  {
    title: "Velocity",
    description:
      "Enterprise security shouldn\u2019t take months. Our AI-driven deployment pipeline cuts integration time from weeks to days without sacrificing quality.",
  },
  {
    title: "Trust",
    description:
      "Zero-trust isn\u2019t just our architecture \u2014 it\u2019s our philosophy. We earn trust through transparency, reliability, and an unwavering commitment to protecting our clients.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about-us"
      className="relative bg-background py-24 md:py-32 px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20 md:mb-28">
          <Reveal className="order-2 lg:order-1">
            <p className="text-primary text-xs uppercase tracking-[0.2em] font-medium mb-4">
              About Us
            </p>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-primary/50" />
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="h-px w-12 bg-primary/50" />
            </div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-foreground uppercase tracking-[-0.03em] leading-none mb-6">
              Security Built for the{" "}
              <span className="text-primary">Next Generation</span>
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed mb-4">
              Sentinel AI was founded by a team of cybersecurity veterans and AI
              researchers who believed that enterprise security could be both
              stronger and faster. We&apos;re headquartered in Columbus, OH,
              where we design, build, and deploy security systems for
              organizations that can&apos;t afford to be compromised.
            </p>
            <p className="text-muted-foreground font-light leading-relaxed">
              Our AI-driven approach doesn&apos;t just automate security \u2014
              it reimagines it. From neural threat detection to zero-trust
              architecture deployment, we deliver protection that adapts in
              real-time to emerging risks.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 order-1 lg:order-2">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={0.1 + index * 0.12}>
                <div className="group relative bg-secondary/20 backdrop-blur-sm border border-border/30 p-6 md:p-8 rounded-sm hover:border-primary/30 hover:shadow-[0_0_30px_-10px_hsl(var(--primary)/0.15)] transition-all duration-500">
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary/0 group-hover:border-primary/40 transition-all duration-500" />
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary/0 group-hover:border-primary/40 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-primary/0 group-hover:border-primary/40 transition-all duration-500" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary/0 group-hover:border-primary/40 transition-all duration-500" />

                  <h3 className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
