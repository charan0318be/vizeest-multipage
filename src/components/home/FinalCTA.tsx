import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[200px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <ScrollReveal>
          <p className="inline-block px-5 py-2 rounded-full text-sm tracking-widest font-medium border border-[#2c4a57]  text-[#9adbea]">Learn More</p>
          <h2 className="text-3xl sm:text-5xl lg:text-5xl font-bold text-foreground mb-6 mt-10">
            Ready to Transform Your{" "}
            <span className="text-gradient">Estimating Process</span>?
          </h2>
        </ScrollReveal>

        {/* <ScrollReveal delay={100}>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
            Join hundreds of construction professionals who've already switched to
            AI-powered estimating. Explore the platform and see how it works.
          </p>
        </ScrollReveal> */}

        <ScrollReveal delay={200}>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/platform/how-it-works">
              <Button size="lg" className="group">
                See How It Works
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="outline" size="lg">
                View Pricing
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
