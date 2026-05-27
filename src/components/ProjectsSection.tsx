import Reveal from "./Reveal";

const projects = [
  {
    title: "Nexus Financial HQ",
    category: "Zero-Trust Architecture",
    description:
      "Full zero-trust network overhaul for a Fortune 500 financial institution. Deployed AI-driven access policies, micro-segmentation, and real-time threat detection across 12 office locations.",
    result: "99.98% threat containment rate",
    tag: "Finance",
  },
  {
    title: "Meridian Medical Centers",
    category: "Smart Access Control",
    description:
      "Biometric and credential-based access system for a regional healthcare network. Integrated with existing EHR systems for role-based permissions across 8 facilities.",
    result: "Zero unauthorized access in 18 months",
    tag: "Healthcare",
  },
  {
    title: "Atlas Logistics Park",
    category: "AI Surveillance",
    description:
      "AI-powered surveillance deployment across a 2M sq ft logistics hub. Neural object detection, license plate recognition, and behavioral analytics integrated with existing security infrastructure.",
    result: "60% reduction in incident response time",
    tag: "Logistics",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative bg-hero-bg py-24 md:py-32 px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-lg pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <Reveal className="text-center mb-16 md:mb-20">
          <p className="text-primary text-xs uppercase tracking-[0.2em] font-medium mb-4">
            Case Studies
          </p>
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-8 bg-primary/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="h-px w-8 bg-primary/50" />
          </div>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-foreground uppercase tracking-[-0.03em] leading-none">
            Recent <span className="text-primary">Deployments</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={0.1 + index * 0.15}>
              <div className="group relative bg-secondary/20 backdrop-blur-sm border border-border/30 rounded-sm overflow-hidden hover:border-primary/30 hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.2)] transition-all duration-500">
                <div className="h-48 bg-gradient-to-br from-primary/5 to-primary/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-grid opacity-30" />
                  <div className="w-16 h-16 rounded-full border-2 border-primary/40 flex items-center justify-center relative z-10 group-hover:border-primary/60 group-hover:scale-110 transition-all duration-500">
                    <span className="text-primary font-bold text-sm uppercase tracking-widest">
                      {project.tag.slice(0, 3)}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <p className="text-primary text-xs uppercase tracking-[0.15em] font-medium mb-2">
                    {project.category}
                  </p>
                  <h3 className="text-lg font-semibold text-foreground mb-3 uppercase tracking-wider">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="inline-block bg-primary/10 backdrop-blur-sm text-primary text-xs font-medium px-3 py-1.5 rounded-sm uppercase tracking-wider border border-primary/20">
                    {project.result}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
