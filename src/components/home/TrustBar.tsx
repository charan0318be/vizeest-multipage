import { ScrollReveal } from "@/components/ScrollReveal";

const badges = [
  "SOC 2 • ISO 27001 • GDPR",
  "Built for steel fabrication workflows",
  "Reduces takeoff uncertainty",
  "Supports human judgment",
  "Made for faster bid readiness",
];

export function TrustBar() {
  return (
    <section className="py-10 border-y border-border/30 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.02] via-transparent to-secondary/[0.02] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-wrap items-center justify-center gap-5 md:gap-8">
          {badges.map((badge, i) => (
            <ScrollReveal key={badge} delay={i * 80}>
              <div className="px-5 py-2.5 glass rounded-full text-xs font-medium text-muted-foreground hover:text-foreground transition-all duration-300 cursor-default hover:glow-sm hover:border-primary/30">
                {badge}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
