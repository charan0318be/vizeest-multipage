import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function PricingTeaser() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <ScrollReveal>
          <p className="inline-block px-5 py-2 rounded-full text-sm tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">Pricing</p>
          <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-6 mt-10">
            Start with adoption. <span className="text-gradient"></span>
          </h2>
        </ScrollReveal>

        {/* <ScrollReveal delay={100}>
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-10">
            <p className="text-muted-foreground">Pro for teams getting started.</p>
            <p className="text-muted-foreground">Enterprise for larger rollout.</p>
          </div>
        </ScrollReveal> */}

        <ScrollReveal delay={200}>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/pricing">
              <Button size="lg" className="group">
                View Pricing
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
