import { ParticleBackground } from "@/components/ParticleBackground";
import heroWorkflow from "@/assets/hero-workflow.png";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Eye, Zap, Shield, CheckCircle, Users, Factory } from "lucide-react";
import bgImage from "@/assets/Frame 12.png";
import Image from "@/assets/Group.png";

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


   <section
  className="relative min-h-[92vh] flex items-center rounded-2xl justify-center overflow-hidden bg-cover bg-center"
  style={{ backgroundImage: `url(${bgImage})` }}
>
  <ParticleBackground />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/60"></div>

  {/* Glow effects */}
  <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-float" />
  <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-float-delayed" />

  {/* Content */}
  <div className="relative z-10 max-w-3xl text-center px-4">

    <ScrollReveal>
      <Link to="/pricing" className="inline-block mb-6">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-xs font-medium text-primary">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Built for steel fabricators who want faster takeoffs
        </div>
      </Link>
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] where text-white leading-tight mb-6">
        Faster takeoffs aren't enough. You need accuracy you can trust with the{" "}
        <span className="text-gradient">estimator still in charge.</span>
      </h1>
    </ScrollReveal>

    <ScrollReveal delay={200}>
      <p className="text-lg text-gray-200 mt-4 mb-8 leading-relaxed whitespace-nowrap">
        VizeEst is an estimator sidekick built to help fabricators move faster with better accuracy.
      </p>
    </ScrollReveal>

    <ScrollReveal delay={300}>
      <div className="flex justify-center gap-6 flex-wrap">

  {/* Book Demo (normal button) */}
                  <Button variant="outline" size="lg">
                    Book Demo
                  </Button>

                  {/* Get Started Free (internal navigation if needed) */}
                 <a
                    href="https://portal.vizeest.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="lg">
                      
                      Get Started Free
                    </Button>
                  </a>


                  {/* Watch Product Tour (ONLY anchor) */}
                  <a
                    href="https://www.youtube.com/watch?v=gvOVu28osLI"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="lg">
                      <Play className="w-4 h-4 mr-2" />
                      Watch Product Tour
                    </Button>
                  </a>

</div>
    </ScrollReveal>

  </div>
</section>

<div className="flex flex-col items-center justify-center mt-20 text-center px-4">
  
  <h2 className="text-3xl sm:text-5xl lg:text-5xl font-bold text-foreground mb-8">
    Visual Centric{" "}
    <span className="text-gradient">Estimation</span>
  </h2>

  <img
    src={Image}
    alt="workflow"
    className="w-full max-w-6xl h-auto object-contain"
  />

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
