import { ParticleBackground } from "@/components/ParticleBackground";
import heroWorkflow from "@/assets/hero-workflow.png";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Eye, Zap, Shield, CheckCircle, Users, Factory } from "lucide-react";

const badges = [
  { label: "Estimator-first workflow", icon: Users },
  { label: "Visual verification before pricing", icon: Eye },
  { label: "Estimator empowered", icon: Zap },
  { label: "Faster error spotting", icon: CheckCircle },
  { label: "Stronger internal trust", icon: Shield },
  { label: "Built for steel fabricators", icon: Factory },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <ParticleBackground />

      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-float-delayed" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <ScrollReveal>
              <Link to="/pricing" className="inline-block mb-8">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-xs font-medium text-primary animate-glow-pulse hover:bg-primary/5 transition-colors duration-300">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Built for steel fabricators who want faster takeoffs with stronger estimator confidence
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-sm text-foreground leading-[1.08] tracking-tight mb-6">
                Faster takeoffs aren't enough. You need accuracy you can trust with the{" "}
                <span className="text-gradient">estimator still in charge.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-lg text-muted-foreground max-w-2xl text-justify mt-4 mb-10 leading-relaxed">
                VizeEst is an estimator sidekick built to help fabricators move faster with better accuracy. It gives estimators a clearer way to verify what they are seeing, reduce manual errors, and work with more confidence at every stage. Whether it is a new estimator or a senior one, the platform is there to support judgment, not take it away.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <Link to="/platform/how-it-works">
                  <Button variant="outline" size="lg" className="group">
                    <Play className="w-4 h-4" />
                    Watch Product Tour
                  </Button>
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right side - Visual placeholder */}
          <ScrollReveal delay={400} direction="right">
            <GlassCard tilt glow className="p-2 sm:p-3">
              <img
                src={heroWorkflow}
                alt="VizeEst platform showing 2D drawing with detected steel members, 3D verification view, and detection results table side by side"
                className="w-full h-auto rounded-xl"
                loading="eager"
              />
            </GlassCard>
          </ScrollReveal>
        </div>

   <ScrollReveal delay={500}>
  <div className="overflow-hidden mt-14">
    <div className="flex gap-6 animate-scroll">
      
      {[...badges, ...badges].map((badge, index) => (
        <div
          key={index}
          className="group min-w-[200px] flex flex-col items-center gap-4 px-8 py-6 glass rounded-xl text-center 
          hover:glow-md transition-all duration-300 cursor-default 
          hover:border-primary/30 border border-transparent"
        >
          <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center 
          group-hover:bg-primary/20 transition-colors duration-300">
            <badge.icon className="w-7 h-7 text-primary" />
          </div>

          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
            {badge.label}
          </span>
        </div>
      ))}

    </div>
  </div>
</ScrollReveal>
      </div>
    </section>
  );
}
