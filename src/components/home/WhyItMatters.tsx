import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";

const items = [
  {
    heading: "Why does estimator control matter?",
    content: "Because steel estimation is not just counting. It is interpretation, judgment, and risk. The best workflows help estimators verify and decide with more confidence instead of asking them to blindly trust the output.",
  },
  {
    heading: "What makes this different?",
    content: "VizeEst is built around visual verification and estimator empowerment. The estimator can see more, verify more, and trust the output more before pricing goes out.",
  },
  {
    heading: "Why for smaller teams?",
    content: "Because not every fabricator has deep bench strength. A clearer workflow helps less-experienced estimators perform with more confidence and fewer misses.",
  },
];

export function WhyItMatters() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="inline-block px-5 py-2 rounded-full text-sm tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]"> Why This Matters</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 mt-10">
              Speed is easy to claim. <span className="text-gradient">Trust is harder to earn.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 150}>
              <GlassCard glow className="h-full group">
                <div className="w-10 h-10 rounded-xl bg-gradient-primary-subtle flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:bg-gradient-primary">
                  <span className="text-sm font-bold text-primary transition-colors duration-500 group-hover:text-primary-foreground">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{item.heading}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.content}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
