import { SubpageLayout } from "@/components/SubpageLayout";
import QuotePipeline from "@/components/visuals/QuotePipeline";
import TakeoffTable from "@/components/visuals/TakeoffTable";
import AuditTrail from "@/components/visuals/AuditTrail";

const QuoteReadiness = () => (
  <SubpageLayout
    category="Capabilities"
    title="Quote Readiness"
    subtitle="Reach pricing with stronger internal confidence. VizeEst helps estimators arrive at the quote stage with verified quantities, validated scope, and visual proof of coverage — so the final number is backed by evidence, not just experience."
    badges={["Pre-quote validation", "Pricing confidence", "Bid-ready documentation"]}
    heroVisual={<QuotePipeline />}
    sections={[
      {
        heading: "Prepare quotes from a stronger footing.",
        content: "The gap between a completed takeoff and a confident quote is often filled with doubt — did I catch everything? Are these quantities right? Does this connection assumption hold? VizeEst closes that gap by providing visual verification artifacts that support the estimator's judgment, making the path from takeoff to pricing faster and more defensible.",
        bullets: [
          "Visual verification artifacts attached to every quantity line",
          "Automated consistency checks between takeoff and pricing",
          "Clearer handoff from estimating to project management",
        ],
        // visualComponent: <TakeoffTable />,
      },
      {
        label: "Bid Preparation",
        heading: "Faster bid turnaround without cutting corners.",
        content: "Steel fabrication bidding operates on tight timelines — addenda arrive late, scope changes mid-bid, and deadlines rarely move. VizeEst accelerates the quote preparation process by maintaining a living connection between takeoff quantities and their visual source, so when scope changes occur, estimators can quickly identify what is affected and adjust pricing without starting over.",
        bullets: [
          "Rapid scope change impact assessment during active bids",
          "Living connection between quantities and drawing source",
          "Reduced re-work when addenda modify structural scope",
        ],
        // visualComponent: <QuotePipeline />,
      },
      {
        label: "Internal Review",
        heading: "Give reviewers the context they need to approve faster.",
        content: "Internal bid review is only effective when reviewers can understand the estimator's reasoning. VizeEst generates visual summary reports that document scope coverage, quantity derivation, and key assumptions — giving senior estimators and project managers the context they need to review and approve bids with confidence rather than blind trust.",
        bullets: [
          "Auto-generated visual bid summary for internal review",
          "Key assumption documentation with drawing references",
          "Faster approval cycles with evidence-based review packages",
        ],
        // visualComponent: <AuditTrail />,
      },
    ]}
  />
);

export default QuoteReadiness;
