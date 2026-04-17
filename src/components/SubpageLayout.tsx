import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface Section {
  label?: string;
  heading: string;
  content: string;
  bullets?: { text: string; icon?: LucideIcon }[];
  visualCaption?: string;
  visualDesc?: string;
  visualComponent?: ReactNode;
  icon?: LucideIcon;
}

interface SubpageLayoutProps {
  category: string;
  title: string;
  subtitle: string;
  badges?: string[];
  sections: Section[];
  ctaText?: string;
  ctaLink?: string;
  heroVisual?: ReactNode;
}

export function SubpageLayout({
  category,
  title,
  subtitle,
  badges = ["Reduced manual errors", "Seeing is believing", "Builds confidence before pricing"],
  sections,
  ctaText = "Get Started Free",
  ctaLink = "https://portal.vizeest.com/",
  heroVisual,
}: SubpageLayoutProps) {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-primary/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-secondary/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal>
                {/* <p className="inline-block px-5 py-2 rounded-full text-sm tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">{category}</p> */}
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 mt-5 leading-tight">
                  {title}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {subtitle}
                </p>

                {/* Badges */}
                <div className="flex flex-wrap gap-3">
                  {badges.map((badge) => (
                    <div key={badge} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      {badge}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={200} direction="right">
              <GlassCard tilt glow className="p-2 sm:p-3">
                {heroVisual ? (
                  <div className="h-56 sm:h-64 rounded-xl overflow-hidden">
                    {heroVisual}
                  </div>
                ) : (
                  <>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3 px-6 pt-6">Visual Placeholder</p>
                    <div className="h-48 sm:h-56 rounded-xl bg-muted/30 border border-border/50 flex items-center justify-center relative overflow-hidden mx-6 mb-6">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
                      <p className="text-muted-foreground text-sm max-w-md px-4 relative z-10 text-center">
                        Product visual coming soon
                      </p>
                    </div>
                  </>
                )}
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Sections */}
      {sections.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-24">
              {sections.map((section, i) => (
                <ScrollReveal key={i} delay={i * 80}>
               <div
                              className={`grid gap-12 items-center ${
                                section.visualComponent ? "lg:grid-cols-2" : "lg:grid-cols-1"
                              }`}
                            >
                                        <div
                        className={`${
                          section.visualComponent
                            ? i % 2 === 1
                              ? "lg:order-2"
                              : ""
                            : "max-w-4xl mx-auto text-center"
                        }`}
                      >
                      {section.label && (
                        <p className="inline-block px-5 py-2 rounded-full text-sm tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">{section.label}</p>
                      )}
                      <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 mt-5">{section.heading}</h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">{section.content}</p>
                      {section.bullets && section.bullets.length > 0 && (
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 max-w-5xl mx-auto">
    {section.bullets.map((b) => {
  const Icon = b.icon || CheckCircle;

  return (
    <div
      key={b.text}
      className="group flex flex-col items-center text-center gap-4 px-6 py-6 glass rounded-xl 
      hover:glow-md transition-all duration-300 cursor-default 
      hover:border-primary/30 border border-transparent"
    >
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center 
      group-hover:bg-primary/20 transition-colors duration-300">
        <Icon className="w-6 h-6 text-primary" />
      </div>

      <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
        {b.text}
      </span>
    </div>
  );
})}
  </div>
)}
                    </div>
                    {section.visualComponent && (
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <GlassCard tilt glow className="p-2 overflow-hidden">
                    <div className="h-56 sm:h-64 rounded-xl overflow-hidden">
                      {section.visualComponent}
                    </div>
                  </GlassCard>
                </div>
              )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

    </PageLayout>
  );
}
