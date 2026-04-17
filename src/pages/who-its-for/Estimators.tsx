import { SubpageLayout } from "@/components/SubpageLayout";
import DashboardMock from "@/components/visuals/DashboardMock";
import TakeoffTable from "@/components/visuals/TakeoffTable";
import AuditTrail from "@/components/visuals/AuditTrail";
import { SlidersHorizontal, Eye, Edit3, Zap, Layers, Settings, FileText, BarChart3, Users } from "lucide-react";
import EstimatorsImage from "@/components/visuals/EstimatorsImage";

const Estimators = () => (
  <SubpageLayout
    category="Who It's For"
    title="For Estimators"
    subtitle="Give estimators a clearer workflow with less second-guessing and stronger control. VizeEst is built to strengthen estimator performance, not replace estimator judgment. It acts as an estimator sidekick  handling the repetitive visual interpretation work so you can focus on the decisions that actually require experience."
    badges={["Estimator sidekick", "Visual-first workflow", "Judgment stays yours"]}
    heroVisual={<EstimatorsImage />}
    sections={[
      {
        label: "Estimator Value",
        heading: "You stay in control.",
        content: "VizeEst gives you stronger visual confidence so you can move through steel takeoffs with less doubt, fewer manual misses, and more speed. Every automated output is editable and overridable  because the platform is designed to support your judgment, not override it.",
        bullets: [
                { text: "Full control over all extracted quantities and classifications", icon: SlidersHorizontal },
                { text: "Visual verification at every stage of the takeoff process", icon: Eye },
                { text: "Override and adjust any automated output before finalizing", icon: Edit3 },
              ],
        // visualComponent: <TakeoffTable />,
      },
      {
        label: "Daily Workflow",
        heading: "Spend less time counting. More time estimating.",
        content: "The most tedious part of structural steel estimating is not the pricing  it is the manual counting, measuring, and cross-referencing across dozens of drawing sheets. VizeEst automates the mechanical parts of takeoff so you can redirect your attention to the high-value decisions: connection assumptions, scope exclusions, material substitutions, and pricing strategy.",
        bullets: [
              { text: "Automated member detection reduces manual counting by hours", icon: Zap },
              { text: "Multi-sheet cross-referencing handled by the platform", icon: Layers },
              { text: "More time for connection analysis and pricing strategy", icon: Settings },
            ],
                    // visualComponent: <DashboardMock variant="estimator" />,
      },
      {
        label: "Career Growth",
        heading: "Build a track record backed by visual evidence.",
        content: "Experienced estimators know their numbers are right  but proving it to reviewers, project managers, and clients is a different challenge. VizeEst creates a visual audit trail that documents your estimating methodology, making your work easier to defend, review, and replicate. Your expertise becomes visible and transferable.",
        bullets: [
              { text: "Visual documentation of estimating decisions and methodology", icon: FileText },
              { text: "Easier bid defense with drawing-referenced quantity breakdowns", icon: BarChart3 },
              { text: "Transferable knowledge that supports team mentorship", icon: Users },
            ],
        // visualComponent: <AuditTrail />,
      },
    ]}
  />
);

export default Estimators;
