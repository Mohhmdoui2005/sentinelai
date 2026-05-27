import Reveal from "./Reveal";

const team = [
  {
    name: "Marcus Chen",
    role: "CEO & Co-Founder",
    bio: "Former cybersecurity lead at CrowdStrike. 15+ years in enterprise threat detection. Built Sentinel AI to make enterprise-grade security accessible.",
    initials: "MC",
  },
  {
    name: "Elena Voss",
    role: "CTO & Co-Founder",
    bio: "AI researcher with a PhD from MIT. Previously built ML models at DeepMind. Architect of Sentinel AI\u2019s neural threat detection engine.",
    initials: "EV",
  },
  {
    name: "David Okafor",
    role: "Head of Engineering",
    bio: "Led infrastructure security at AWS for 8 years. Expert in zero-trust architecture, cloud security, and large-scale system design.",
    initials: "DO",
  },
  {
    name: "Sarah Mitchell",
    role: "Head of Operations",
    bio: "Former US Cyber Command officer. Specializes in security operations, incident response, and building high-performance security teams.",
    initials: "SM",
  },
];

export default function TeamSection() {
  return (
    <section
      id="team"
      className="relative bg-background py-24 md:py-32 px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <Reveal className="text-center mb-16 md:mb-20">
          <p className="text-primary text-xs uppercase tracking-[0.2em] font-medium mb-4">
            Our Team
          </p>
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-8 bg-primary/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="h-px w-8 bg-primary/50" />
          </div>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-foreground uppercase tracking-[-0.03em] leading-none">
            The Minds Behind <span className="text-primary">Sentinel</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {team.map((member, index) => (
            <Reveal key={member.name} delay={0.1 + index * 0.1}>
              <div className="group text-center">
                <div className="relative w-24 h-24 md:w-28 md:h-28 mx-auto mb-5">
                  <div className="absolute inset-0 rounded-full bg-primary/10 scale-0 group-hover:scale-100 transition-transform duration-500" />
                  <div className="relative w-full h-full rounded-full bg-secondary/30 border border-border/40 flex items-center justify-center group-hover:border-primary/40 transition-all duration-500">
                    <span className="text-foreground/60 font-semibold text-lg uppercase tracking-widest group-hover:text-primary transition-colors duration-500">
                      {member.initials}
                    </span>
                  </div>
                </div>
                <h3 className="text-base font-semibold text-foreground mb-1 uppercase tracking-wider">
                  {member.name}
                </h3>
                <p className="text-primary text-xs uppercase tracking-[0.15em] font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-xs mx-auto">
                  {member.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
