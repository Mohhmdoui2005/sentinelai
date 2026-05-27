import { Shield, ScanEye, KeyRound } from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    icon: ScanEye,
    title: "AI-Powered Surveillance",
    description:
      "Neural network-driven camera systems that detect threats in real-time. Facial recognition, anomaly detection, and behavioral analysis with 99.7% accuracy.",
  },
  {
    icon: Shield,
    title: "Zero-Trust Architecture",
    description:
      "Every access request is verified, every device authenticated, every connection encrypted. No implicit trust \u2014 only continuous verification across your entire network.",
  },
  {
    icon: KeyRound,
    title: "Smart Access Control",
    description:
      "Biometric, credential-based, and AI-driven access management. Granular permissions, real-time monitoring, and instant revocation across all entry points.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-background py-24 md:py-32 px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <Reveal className="text-center mb-16 md:mb-20">
          <p className="text-primary text-xs uppercase tracking-[0.2em] font-medium mb-4">
            What We Do
          </p>
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-8 bg-primary/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="h-px w-8 bg-primary/50" />
          </div>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-foreground uppercase tracking-[-0.03em] leading-none">
            Enterprise-Grade <span className="text-primary">Security</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={0.1 + index * 0.15}>
              <div className="group relative bg-secondary/20 backdrop-blur-sm border border-border/40 p-8 md:p-10 rounded-sm hover:border-primary/30 hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.2)] transition-all duration-500">
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary/0 group-hover:border-primary/50 transition-all duration-500" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary/0 group-hover:border-primary/50 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary/0 group-hover:border-primary/50 transition-all duration-500" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary/0 group-hover:border-primary/50 transition-all duration-500" />

                <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3 uppercase tracking-wider">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-light">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
