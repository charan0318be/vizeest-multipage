import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown, CheckCircle } from "lucide-react";
import SyncedViews from "@/components/visuals/SyncedViews";
import WorkflowPipeline from "@/components/visuals/WorkflowPipeline";
import DrawingView from "@/components/visuals/DrawingView";
import TakeoffTable from "@/components/visuals/TakeoffTable";
import QuotePipeline from "@/components/visuals/QuotePipeline";
import { ReactNode } from "react";
import StepImageView from "@/components/visuals/StepImageView";
import StepImageView2 from "@/components/visuals/StepImageView2";
import StepImageView3 from "@/components/visuals/StepImageView3";

interface StepData {
  num: string;
  title: string;
  content: string;
  detail: string;
  visual: ReactNode;
}

const steps: StepData[] = [
  {
    num: "01",
    title: "Bring in the drawing set.",
    content: "The process starts with the same drawing inputs your team already works with. There is no need to reinvent your estimating workflow just to adopt the platform.",
    detail: "VizeEst fits into the way steel estimators already work and prepares those drawings for deeper visual interpretation.",
    visual: (
      <StepImageView />
    ),
  },
  {
    num: "02",
    title: "Interpret the structure visually.",
    content: "The platform helps turn flat drawings into a clearer structural view so estimators can understand what they are pricing with less mental reconstruction.",
    detail: "This is where the estimator starts gaining confidence because seeing the scope more clearly makes validation easier.",
    visual: <StepImageView2 />,
  },
  {
    num: "03",
    title: "Verify takeoffs and scope.",
    content: "Estimators and support teams can review quantities, structural interpretation, and scope coverage in a way that reduces manual errors and catches doubts earlier.",
    detail: "Instead of repeatedly second-guessing the drawing, the workflow helps the estimator move forward with stronger confidence.",
    visual: <StepImageView3 />,
  },
  {
    num: "04",
    title: "Prepare the quote with confidence.",
    content: "Once verification is stronger, pricing becomes easier to trust internally. The estimator still owns the number, but the path to it is much clearer.",
    detail: "That means smoother internal review, better bid readiness, and more confidence before the quote reaches the customer.",
    visual: <QuotePipeline />,
  },
];

const HowItWorksPage = () => (
  <PageLayout>
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mb-16">
            {/* <p className="inline-block px-5 py-2 rounded-full text-xs tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">Platform</p> */}
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 mt-5">
              How It Works
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              A practical estimator workflow from drawing upload to quote confidence. VizeEst is designed to support the full estimating journey with a workflow that is practical, visual, and easy to trust.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Reduced manual errors", "Seeing is believing", "Builds confidence before pricing"].map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Hero visual */}
        {/* <ScrollReveal delay={100}>
          <GlassCard tilt glow className="mb-20 p-2 sm:p-3">
            <div className="h-56 sm:h-72 rounded-xl overflow-hidden">
              <SyncedViews />
            </div>
          </GlassCard>
        </ScrollReveal> */}

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, i) => (
            <div key={step.num}>
              <ScrollReveal delay={i * 100}>
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center text-xl font-bold text-primary-foreground flex-shrink-0">
                        {step.num}
                      </div>
                      <span className="text-xs font-bold text-primary/60 uppercase tracking-widest">Step {i + 1}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-3">{step.content}</p>
                    <p className="text-sm text-muted-foreground/70 italic">{step.detail}</p>
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <GlassCard tilt glow className="p-2 overflow-hidden">
                      <div className="h-56 sm:h-64 rounded-xl overflow-hidden">
                        {step.visual}
                      </div>
                    </GlassCard>
                  </div>
                </div>
              </ScrollReveal>
              {i < steps.length - 1 && (
                <div className="flex justify-center py-4">
                  <ArrowDown className="w-5 h-5 text-primary/40" />
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  </PageLayout>
);

export default HowItWorksPage;
