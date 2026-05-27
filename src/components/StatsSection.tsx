import { useEffect, useState, useRef } from "react";
import Reveal from "./Reveal";

const stats = [
  { value: 12, suffix: "+", label: "Systems Deployed" },
  { value: 99.9, suffix: "%", label: "Uptime Guarantee" },
  { value: 0, suffix: "", label: "Security Breaches" },
  { value: 24, suffix: "/7", label: "Monitoring & Support" },
];

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(current);
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  const display = target % 1 === 0 ? Math.floor(count) : count.toFixed(1);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="relative bg-hero-bg border-y border-border/20 py-16 md:py-20 px-6 md:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 bg-grid-lg pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={0.05 + index * 0.08}>
              <div className="text-center group">
                <div className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold text-primary leading-none mb-2 transition-all duration-500 group-hover:drop-shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="h-px w-4 bg-primary/30" />
                  <span className="w-1 h-1 rounded-full bg-primary/60" />
                  <span className="h-px w-4 bg-primary/30" />
                </div>
                <p className="text-muted-foreground text-xs uppercase tracking-[0.15em] font-medium">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
