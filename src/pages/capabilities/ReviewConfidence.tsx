import { SubpageLayout } from "@/components/SubpageLayout";
import AuditTrail from "@/components/visuals/AuditTrail";
import ScopeValidation from "@/components/visuals/ScopeValidation";
import BeforeAfterView from "@/components/visuals/BeforeAfterView";
import { Route, Eye, GitCompare, ShieldCheck, AlertCircle, Users, BookOpen } from "lucide-react";

const ReviewConfidence = () => (
  <SubpageLayout
    category="Capabilities"
    title="Review Confidence"
    subtitle="Make the estimating workflow easier to understand, defend, and trust internally. VizeEst creates a transparent audit trail from drawing interpretation through final quantities  so reviews are faster, disputes are fewer, and confidence scales beyond individual estimators."
    badges={["Audit-ready workflows", "Transparent estimating", "Team-wide confidence"]}
    heroVisual={<AuditTrail />}
    sections={[
            {
              heading: "A workflow others can trust faster.",
              content: "Review confidence breaks down when the estimating process is opaque — when only the original estimator understands how quantities were derived. VizeEst makes the entire estimation pathway visible, from initial drawing interpretation through member detection, quantity extraction, and final adjustments, creating a transparent record that any qualified reviewer can follow.",
              bullets: [
        { text: "Full estimation pathway visibility from drawing to final quantity", icon: Route },
        { text: "Traceable adjustments with visual before/after comparisons", icon: GitCompare },
        { text: "Reduced dependency on single-estimator institutional knowledge", icon: Eye },
      ],
        // visualComponent: <ScopeValidation />,
      },
      {
        label: "Quality Assurance",
        heading: "Systematic QA that catches what manual review misses.",
        content: "Manual estimating review typically involves a senior estimator scanning a spreadsheet and spot-checking quantities against drawings — a process limited by time pressure and human attention span. VizeEst supplements this with automated consistency checks that flag discrepancies between extracted quantities, drawing callouts, and member schedules, ensuring review effort is focused where it matters most.",
       bullets: [
              { text: "Automated quantity-to-drawing consistency validation", icon: ShieldCheck },
              { text: "Discrepancy flagging for focused reviewer attention", icon: AlertCircle },
              { text: "Reduced review time with pre-validated takeoff packages", icon: ShieldCheck },
            ],
        // visualComponent: (
        //   <BeforeAfterView
        //     beforeTitle="Manual Review"
        //     afterTitle="Automated QA"
        //     beforeItems={["Spot-check spreadsheets", "Time-pressured scanning", "Missed discrepancies"]}
        //     afterItems={["Automated consistency checks", "Focused flag review", "Pre-validated packages"]}
        //   />
        // ),
      },
      {
        label: "Knowledge Transfer",
        heading: "Scale estimating confidence beyond your senior team.",
        content: "Many steel fabrication shops rely on one or two senior estimators whose judgment is irreplaceable  until they retire, get overloaded, or leave. VizeEst helps codify estimating reasoning into a visual, reviewable format that junior estimators can learn from and that organizations can retain, reducing the business risk of concentrated expertise.",
                  bullets: [
            { text: "Visual estimating records that support training and mentorship", icon: BookOpen },
            { text: "Reduced business risk from estimator turnover or retirement", icon: Users },
            { text: "Consistent methodology across the entire estimating team", icon: Users },
          ],
        // visualComponent: <AuditTrail />,
      },
    ]}
  />
);

export default ReviewConfidence;
