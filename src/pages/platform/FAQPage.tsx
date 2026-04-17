import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Does VizeEst replace the estimator?",
    answer: "No. VizeEst is built to support and strengthen the estimator, not replace them. The platform automates repetitive tasks like member counting and cross-referencing, but every output is editable and overridable. The estimator retains full control over quantities, pricing assumptions, and final judgment. Think of it as an estimator sidekick that handles the mechanical work so you can focus on the decisions that require experience.",
  },
  {
    question: "How does VizeEst help improve estimating accuracy?",
    answer: "VizeEst improves accuracy through three mechanisms: visual verification (converting 2D drawings to interactive 3D models for spatial validation), automated consistency checking (cross-referencing quantities across plan, elevation, and detail sheets), and structured scope validation (flagging gaps and ambiguities before pricing begins). Together, these reduce the manual interpretation errors that are the primary source of bid inaccuracy in structural steel estimating.",
  },
  {
    question: "Who is VizeEst built for?",
    answer: "VizeEst is purpose-built for the structural steel fabrication industry. It serves three primary users: estimators who perform material takeoffs and pricing, detailers who support estimation with drawing interpretation, and fabrication shop owners or managers who need scalable estimating capacity and consistent bid quality. It is especially valuable for shops running lean estimating teams who need to bid more work without adding headcount.",
  },
  {
    question: "Will adopting VizeEst disrupt our current workflow?",
    answer: "No. VizeEst is designed to integrate into existing estimating workflows, not replace them. The platform accepts standard drawing formats (PDF plan sets), organizes output into familiar quantity and BOM structures, and does not require changes to your estimating software, ERP system, or project management tools. Most teams are productive within their first project.",
  },
  {
    question: "What types of structural steel drawings does VizeEst support?",
    answer: "VizeEst processes standard structural steel drawing sets including plan views, framing plans, elevations, sections, connection details, and member schedules. The AIIR Fusion engine is calibrated for common steel section designations (W-shapes, HSS, channels, angles, plates) and understands standard AISC conventions. Both imperial and metric drawing formats are supported.",
  },
  {
    question: "How does VizeEst handle drawing data and project confidentiality?",
    answer: "Project drawings and estimating data are treated with strict confidentiality. All uploads are encrypted in transit and at rest. Project data is isolated per account and never shared across organizations or used to train models for other customers. VizeEst is built with the understanding that bid information is commercially sensitive and requires enterprise-grade data protection.",
  },
  {
    question: "What is the return on investment for steel fabrication shops?",
    answer: "ROI is driven by three factors: reduced estimating time per bid (enabling more bid pursuits), improved accuracy (reducing change order exposure on won projects), and workforce leverage (enabling junior estimators to be productive faster). Most fabrication shops see measurable impact within the first month of active use, particularly shops bidding 5+ projects per month.",
  },
  {
    question: "How accurate is VizeEst’s AIIR takeoff?",
    answer: "VizeEst uses AI trained specifically on structural steel drawings to detect members with high accuracy. Every detected element includes a confidence score, and your team reviews and approves before finalizing ensuring full control over every takeoff.",
  },
  {
    question: "What types of drawings does VizeEst support?",
    answer: "VizeEst currently supports PDF structural drawings — the standard format used in steel fabrication workflows. You can upload single sheets or full multi-page drawing sets at any scale.",
  },
  {
    question: "Can I try VizeEst before purchasing?",
    answer: "Yes. Every new account gets a free takeoff. Upload a real project drawing and experience how VizeEst improves speed, clarity, and estimating confidence — no credit card required.",
  },
  {
    question: "Is my project data secure with VizeEst?",
    answer: "Absolutely. All drawings and takeoff data are encrypted both in transit and at rest. Your data is never shared with third parties and remains fully private to your organization.",
  },
  {
    question: "How fast does VizeEst generate a takeoff?",
    answer: "Most drawings are processed in under a minute. Larger, multi-sheet drawing sets may take a few minutes still significantly faster than manual takeoff workflows.",
  },
  {
    question: "Do I need training to use VizeEst?",
    answer: "No extensive training is required. VizeEst is designed for estimators. However, our team is available to help you get started and ensure your first takeoff is successful.",
  },
  {
    question: "Can I cancel my VizeEst subscription anytime?",
    answer: "Yes. All plans are flexible — you can upgrade, downgrade, or cancel anytime without penalties.",
  },
];

const FAQPage = () => (
  <PageLayout>
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-12">
            {/* <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">Platform</p> */}
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Detailed answers for steel fabricators, estimators, and detailers evaluating VizeEst for their estimating workflow.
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

        <ScrollReveal delay={100}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-border/40">
                <AccordionTrigger className="text-left text-foreground hover:no-underline hover:text-primary transition-colors py-5 text-base font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-sm pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>

      </div>
    </section>
  </PageLayout>
);

export default FAQPage;
