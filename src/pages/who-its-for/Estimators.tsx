import { SubpageLayout } from "@/components/SubpageLayout";
import DashboardMock from "@/components/visuals/DashboardMock";
import TakeoffTable from "@/components/visuals/TakeoffTable";
import AuditTrail from "@/components/visuals/AuditTrail";

const Estimators = () => (
  <SubpageLayout
    category="Who It's For"
    title="For Estimators"
    subtitle="Give estimators a clearer workflow with less second-guessing and stronger control. VizeEst is built to strengthen estimator performance, not replace estimator judgment. It acts as an estimator sidekick — handling the repetitive visual interpretation work so you can focus on the decisions that actually require experience."
    badges={["Estimator sidekick", "Visual-first workflow", "Judgment stays yours"]}
    // heroVisual={<DashboardMock variant="estimator" />}
    sections={[
      {
        label: "Estimator Value",
        heading: "You stay in control.",
        content: "VizeEst gives you stronger visual confidence so you can move through steel takeoffs with less doubt, fewer manual misses, and more speed. Every automated output is editable and overridable — because the platform is designed to support your judgment, not override it.",
        bullets: [
          "Full control over all extracted quantities and classifications",
          "Visual verification at every stage of the takeoff process",
          "Override and adjust any automated output before finalizing",
        ],
        // visualComponent: <TakeoffTable />,
      },
      {
        label: "Daily Workflow",
        heading: "Spend less time counting. More time estimating.",
        content: "The most tedious part of structural steel estimating is not the pricing — it is the manual counting, measuring, and cross-referencing across dozens of drawing sheets. VizeEst automates the mechanical parts of takeoff so you can redirect your attention to the high-value decisions: connection assumptions, scope exclusions, material substitutions, and pricing strategy.",
        bullets: [
          "Automated member detection reduces manual counting by hours",
          "Multi-sheet cross-referencing handled by the platform",
          "More time for connection analysis and pricing strategy",
        ],
        // visualComponent: <DashboardMock variant="estimator" />,
      },
      {
        label: "Career Growth",
        heading: "Build a track record backed by visual evidence.",
        content: "Experienced estimators know their numbers are right — but proving it to reviewers, project managers, and clients is a different challenge. VizeEst creates a visual audit trail that documents your estimating methodology, making your work easier to defend, review, and replicate. Your expertise becomes visible and transferable.",
        bullets: [
          "Visual documentation of estimating decisions and methodology",
          "Easier bid defense with drawing-referenced quantity breakdowns",
          "Transferable knowledge that supports team mentorship",
        ],
        // visualComponent: <AuditTrail />,
      },
    ]}
  />
);

export default Estimators;
