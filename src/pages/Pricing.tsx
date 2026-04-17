import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Check, Minus } from "lucide-react";

const plans = [
  {
    name: "Community",
    label: "Free Always",
    price: "$0",
    period: "per month",
    features: [
      "Free always",
      "Single user",
      "Basic Non AI detection 1 sheet at a time (After free tokens over)",
      "Visual estimation view On (No Interactive feature)",
      "Only 1 sheet at a time",
      "Feedback or Query option",
      "1 take off per day",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Extended",
    label: "Extended",
    price: "$99",
    period: "per month",
    features: [
      "All the features in Community",
      "$99 per month",
      "Single user",
      "AI detection tokens top up (Pay as you go)",
      "10 Layer detection",
      "Visual estimation On (Interactive Visual Estimation)",
      "Email support",
      "3 take offs per day",
    ],
    cta: "Choose Extended",
    highlighted: false,
  },
  {
    name: "Pro",
    label: "Pro",
    price: "$499",
    originalPrice: "$999",
    period: "per month",
    features: [
      "All the features in Extended",
      "$499 per month, $249 additional user per month",
      "Multi-user & Admin controls",
      "17 Layer detection",
      "Visual Edit functionality",
      "Team collaboration",
      "File Analysis Queuing",
      "AI Support",
      "Unlimited take offs per day",
    ],
    cta: "Choose Pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    label: "Enterprise",
    price: "$1999",
    period: "per month",
    features: [
      "All the Features in Pro",
      "$1999 per month",
      "Dedicated Support",
      "1 Dedicated Estimator resource (1 month Lead time)",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const featureCategories = [
  {
    category: "Detection Engine",
    features: [
      { flag: "ai_detection", desc: "Core 17-layer detection pipeline", community: true, extended: true, pro: true, enterprise: true },
      { flag: "connection_detection_full", desc: "Full connection classification", community: true, extended: true, pro: true, enterprise: true },
      { flag: "typ_sym_propagation", desc: "TYP/SYM propagation", community: false, extended: true, pro: true, enterprise: true },
      { flag: "ocr_fallback", desc: "OCR fallback", community: false, extended: false, pro: true, enterprise: true },
    ],
  },
  {
    category: "AI Vision",
    features: [
      { flag: "ai_vision", desc: "AI Vision enhancement (Gemini/Claude/GPT-4o)", community: false, extended: true, pro: true, enterprise: true },
    ],
  },
  {
    category: "3D Model",
    features: [
      { flag: "model_3d", desc: "Interactive 3D structural model viewer", community: true, extended: true, pro: true, enterprise: true },
      { flag: "model_3d_advanced", desc: "Section cuts, in-model measurement, glTF export", community: false, extended: true, pro: true, enterprise: true },
    ],
  },
  {
    category: "Results & Review",
    features: [
      { flag: "confidence_badges", desc: "Confidence indicators with detection source breakdown", community: true, extended: true, pro: true, enterprise: true },
      { flag: "grade_legend", desc: "Grade sourcing legend (PDF/Notes/Manual/Default)", community: true, extended: true, pro: true, enterprise: true },
      { flag: "custom_columns", desc: "Add custom formula/text columns to results table", community: true, extended: true, pro: true, enterprise: true },
      { flag: "reference_table", desc: "Reference table editor for client standards", community: true, extended: true, pro: true, enterprise: true },
      { flag: "global_search", desc: "Full-text search across projects and documents", community: true, extended: true, pro: true, enterprise: true },
      { flag: "drawing_comparison", desc: "Side-by-side PDF drawing comparison", community: true, extended: true, pro: true, enterprise: true },
    ],
  },
  {
    category: "Canvas Tools",
    features: [
      { flag: "markup_tools", desc: "Text, arrow, rectangle, ellipse, cloud, polyline", community: true, extended: true, pro: true, enterprise: true },
      { flag: "measurement_tools", desc: "Point-to-point distance measurement tool", community: true, extended: true, pro: true, enterprise: true },
      { flag: "area_tool", desc: "Polygon area and perimeter measurement", community: true, extended: true, pro: true, enterprise: true },
      { flag: "count_tool", desc: "Manual count markers", community: true, extended: true, pro: true, enterprise: true },
    ],
  },
  {
    category: "Export",
    features: [
      { flag: "export_csv", desc: "CSV export (single page)", community: true, extended: true, pro: true, enterprise: true },
      { flag: "export_xlsx", desc: "Excel export (multi-sheet workbook)", community: true, extended: true, pro: true, enterprise: true },
      { flag: "export_pdf", desc: "Annotated PDF export", community: false, extended: true, pro: true, enterprise: true },
      { flag: "export_png", desc: "Annotated PNG export", community: false, extended: false, pro: true, enterprise: true },
      { flag: "material_takeoff", desc: "Material takeoff (MTO) report with weights", community: false, extended: true, pro: true, enterprise: true },
      { flag: "batch_export", desc: "Export multiple pages at once", community: false, extended: true, pro: true, enterprise: true },
      { flag: "consolidated_export", desc: "Consolidated multi-page summary export", community: false, extended: true, pro: true, enterprise: true },
    ],
  },
  {
    category: "Productivity",
    features: [
      { flag: "batch_analysis", desc: "Analyse all pages of a multi-page PDF at once", community: true, extended: true, pro: true, enterprise: true },
      { flag: "bookmarks", desc: "Document bookmarks management", community: true, extended: true, pro: true, enterprise: true },
      { flag: "pdf_tools", desc: "PDF combine, split, rotate", community: false, extended: true, pro: true, enterprise: true },
    ],
  },
  {
    category: "Analytics & Admin",
    features: [
      { flag: "advanced_analytics", desc: "Tenant-level analytics dashboard", community: true, extended: true, pro: true, enterprise: true },
      { flag: "reports", desc: "Detailed usage/activity/project/session reports", community: true, extended: true, pro: true, enterprise: true },
      { flag: "daily_digest", desc: "Automated daily digest emails", community: false, extended: true, pro: true, enterprise: true },
      { flag: "audit_logs", desc: "Full audit trail (compliance-ready)", community: false, extended: false, pro: true, enterprise: true },
      { flag: "team_management", desc: "Invite, activate/deactivate, assign roles", community: false, extended: false, pro: true, enterprise: true },
      { flag: "api_access", desc: "API access", community: false, extended: false, pro: true, enterprise: true },
    ],
  },
  {
    category: "Collaboration",
    features: [
      { flag: "collaboration", desc: "Real-time collaboration sessions", community: true, extended: true, pro: true, enterprise: true },
    ],
  },
  {
    category: "Integration & Branding",
    features: [
      { flag: "sso_integration", desc: "SSO (SAML 2.0 / OIDC)", community: true, extended: true, pro: true, enterprise: true },
      { flag: "custom_branding", desc: "Company logo and colour scheme", community: true, extended: true, pro: true, enterprise: true },
      { flag: "crm_module", desc: "VizeCRM (contacts, calls, SMS, campaigns)", community: false, extended: true, pro: true, enterprise: true },
      { flag: "whatsapp", desc: "WhatsApp business integration", community: false, extended: false, pro: true, enterprise: true },
      { flag: "white_label", desc: "White-label / reseller option", community: false, extended: false, pro: true, enterprise: true },
      { flag: "dedicated_s3", desc: "Dedicated S3 storage bucket", community: false, extended: false, pro: true, enterprise: true },
    ],
  },
  {
    category: "Support",
    features: [
      { flag: "priority_support", desc: "Priority email support", community: true, extended: true, pro: true, enterprise: true },
      { flag: "dedicated_support", desc: "Dedicated account manager", community: false, extended: false, pro: true, enterprise: true },
      { flag: "phone_support", desc: "Phone support line", community: false, extended: false, pro: true, enterprise: true },
      { flag: "onboarding_assistance", desc: "Guided onboarding and training", community: false, extended: false, pro: true, enterprise: true },
    ],
  },
];

const Pricing = () => (
  <PageLayout>
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="inline-block px-5 py-2 rounded-full text-xs tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">Pricing</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 mt-10">
              Start with the plan that fits your <span className="text-gradient">estimating workflow.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              VizeEst is designed to scale from individual estimators to growing teams and enterprise fabricators.
            </p>
          </div>
        </ScrollReveal>

        {/* Plan Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 100}>
              <GlassCard
                    glow={plan.highlighted}
                    tilt
                    className={`relative h-full flex flex-col ${plan.highlighted ? "ring-1 ring-primary/50 glow-sm" : ""}`}
                  >
                                  {plan.highlighted && (
                    <div className="absolute top-4 right-4 bg-gradient-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}
                <p className="text-xs font-medium text-primary uppercase tracking-widest mb-2">{plan.label}</p>
                <div className="mb-2">
                  {plan.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through mr-2">{plan.originalPrice}</span>
                  )}
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">{plan.period}</p>
                <h3 className="text-lg font-bold text-foreground mb-4">{plan.name}</h3>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a href={plan.name === "Enterprise" ? "https://portal.vizeest.com/" : "https://portal.vizeest.com/"} target="_blank" rel="noopener noreferrer">
                  <Button
                    variant={plan.highlighted ? "default" : "outline"}
                    className="w-full group"
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </a>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Features</h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 text-muted-foreground font-medium">Category</th>
                  <th className="text-left py-4 px-4 text-muted-foreground font-medium">Description</th>
                  <th className="text-center py-4 px-2 text-muted-foreground font-medium">Community</th>
                  <th className="text-center py-4 px-2 text-muted-foreground font-medium">Extended</th>
                  <th className="text-center py-4 px-2 text-muted-foreground font-medium">Pro</th>
                  <th className="text-center py-4 px-2 text-muted-foreground font-medium">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {featureCategories.map((cat) => (
                  cat.features.map((feat, j) => (
                    <tr key={feat.flag} className="border-b border-border/30 hover:bg-muted/10 transition-colors">
                      {j === 0 && (
                        <td className="py-3 px-4 text-foreground font-semibold align-top" rowSpan={cat.features.length}>
                          {cat.category}
                        </td>
                      )}
                      <td className="py-3 px-4 text-muted-foreground">{feat.desc}</td>
                      <td className="py-3 px-2 text-center">
                        {feat.community ? <Check className="w-4 h-4 text-primary mx-auto" /> : <Minus className="w-4 h-4 text-muted-foreground/30 mx-auto" />}
                      </td>
                      <td className="py-3 px-2 text-center">
                        {feat.extended ? <Check className="w-4 h-4 text-primary mx-auto" /> : <Minus className="w-4 h-4 text-muted-foreground/30 mx-auto" />}
                      </td>
                      <td className="py-3 px-2 text-center">
                        {feat.pro ? <Check className="w-4 h-4 text-primary mx-auto" /> : <Minus className="w-4 h-4 text-muted-foreground/30 mx-auto" />}
                      </td>
                      <td className="py-3 px-2 text-center">
                        {feat.enterprise ? <Check className="w-4 h-4 text-primary mx-auto" /> : <Minus className="w-4 h-4 text-muted-foreground/30 mx-auto" />}
                      </td>
                    </tr>
                  ))
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-sm text-muted-foreground text-center mt-8">
            Usage-based scaling — Certain features like detection operate on token-based usage.
          </p>
        </ScrollReveal>
      </div>
    </section>
  </PageLayout>
);

export default Pricing;
