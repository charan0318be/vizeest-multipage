import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { HardHat, Ruler, Calculator, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const audiences = [
  {
    icon: HardHat,
    title: "For Steel Fabricators",
    description: "Give your business a takeoff workflow that improves speed,  and  confidence without removing the estimator from the center of the process.",
    link: "/who-its-for/fabricators",
  },
  {
    icon: Ruler,
    title: "For Detailers",
    description: "Support detailers with clearer visual understanding, fewer misses, and better coordination with estimators.",
    link: "/who-its-for/detailers",
  },
  {
    icon: Calculator,
    title: "For Estimators",
    description: "Less guessing. More Visual Confidence. Estimators can work faster and more accurately without giving up control.",
    link: "/who-its-for/estimators",
  },
];

export function WhoItHelps() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="inline-block px-5 py-2 rounded-full text-sm tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">Who It Helps</p>
            <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-4 mt-10">
              Three stakeholders. One shared need.{" "}<br/>
              <span className="text-gradient">A takeoff process built around confidence.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {audiences.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 150}>
              <Link to={item.link} className="block h-full">
                <GlassCard glow className="h-full group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-primary-subtle flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:bg-gradient-primary">
                      <item.icon className="w-7 h-7 text-primary transition-colors duration-500 group-hover:text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">{item.description}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-all duration-300 group-hover:gap-3">
                      Explore solution
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
