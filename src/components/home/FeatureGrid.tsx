import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { Link } from "react-router-dom";
import { ArrowRight, Eye, Zap, Shield, FileText, CheckCircle, Workflow } from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "Visual Verification",
    description: "See the structure more clearly before you commit to the number. Verification becomes faster, and confidence becomes easier to build.",
    link: "/capabilities/visual-verification",
  },
  {
    icon: Zap,
    title: "Takeoff Acceleration",
    description: "Move through takeoffs faster with a workflow built to reduce manual rechecking and mental reconstruction.",
    link: "/capabilities/takeoff-acceleration",
  },
  {
    icon: Shield,
    title: "Scope Confidence",
    description: "Catch missing items, unclear interpretation, and scope earlier before they become bid risk or downstream headaches.",
    link: "/capabilities/scope-confidence",
  },
  {
    icon: FileText,
    title: "Quote Readiness",
    description: "Reach pricing with stronger internal confidence. The estimator stays accountable. The workflow just helps them with clarity.",
    link: "/capabilities/quote-readiness",
  },
  {
    icon: CheckCircle,
    title: "Review Confidence",
    description: "Give reviewers and leaders a workflow that is easier to understand, explained before the quote goes out.",
    link: "/capabilities/review-confidence",
  },
  {
    icon: Workflow,
    title: "Estimator Workflow",
    description: "From drawing upload to final confidence. A practical flow built for real estimation workflow, not just a flashy output.",
    link: "/platform/how-it-works",
  },
];

export function FeatureGrid() {
  return (
    <section className="py-24 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="inline-block px-5 py-2 rounded-full text-sm tracking-widest font-medium border border-[#2c4a57]  text-[#9adbea]">What You Get</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 mt-10">
              Faster takeoffs with <span className="text-gradient">stronger accuracy.</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              The edge is not just faster counting. The edge is helping estimators understand what they are pricing with more clarity and less hesitation.
            </p>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto mt-3">
              That creates better output quality, better internal trust, and a workflow your team can actually stand behind.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 100}>
              <Link to={feature.link} className="block h-full">
                <GlassCard glow className="h-full group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary-subtle flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:bg-gradient-primary">
                    <feature.icon className="w-6 h-6 text-primary transition-colors duration-500 group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{feature.description}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all duration-300">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </GlassCard>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
