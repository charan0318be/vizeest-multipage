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
  bullets?: string[];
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
                <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">{category}</p>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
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
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                      {section.label && (
                        <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">{section.label}</p>
                      )}
                      <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">{section.heading}</h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">{section.content}</p>
                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="space-y-3">
                          {section.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                              <span className="text-muted-foreground text-sm">{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                      {section.visualComponent ? (
                        <GlassCard tilt glow className="p-2 overflow-hidden">
                          <div className="h-56 sm:h-64 rounded-xl overflow-hidden">
                            {section.visualComponent}
                          </div>
                        </GlassCard>
                      ) : (
                        <GlassCard tilt glow className="h-56 sm:h-64 flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl" />
                          <div className="text-center px-4 relative z-10">
                            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                              {section.visualCaption || "Visual Placeholder"}
                            </p>
                            <p className="text-sm text-muted-foreground/70">
                              {section.visualDesc || "Product visual coming soon"}
                            </p>
                          </div>
                        </GlassCard>
                      )}
                    </div>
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
