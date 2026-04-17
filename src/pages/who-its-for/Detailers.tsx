import { SubpageLayout } from "@/components/SubpageLayout";
import DashboardMock from "@/components/visuals/DashboardMock";
import DetailerImage from "@/components/visuals/DetailerImage";
import ScopeValidation from "@/components/visuals/ScopeValidation";
import SyncedViews from "@/components/visuals/SyncedViews";
import { Eye, Box, Layers, AlertTriangle, Settings, GitMerge, Users, Link2, MessageSquare } from "lucide-react";

const Detailers = () => (
  <SubpageLayout
    category="Who It's For"
    title="For Detailers"
    subtitle="Support detailers who contribute to estimation with stronger visual clarity and coordination. VizeEst helps detailers interpret structural scope more accurately, reduce manual marking errors, and stay better aligned with estimators throughout the takeoff and validation process."
    badges={["Detailer-estimator alignment", "Visual scope clarity", "Reduced marking errors"]}
    heroVisual={<DetailerImage />}
    sections={[
      {
        label: "Support Value",
        heading: "Clearer interpretation. Better estimation support.",
        content: "When detailers can see and validate structure more clearly through interactive 3D visualization, their contribution to the estimating workflow becomes more accurate and reliable. VizeEst bridges the communication gap between how detailers read drawings and how estimators need quantities organized.",
        bullets: [
            { text: "Interactive 3D views for clearer structural interpretation", icon: Box },
            { text: "Better coordination with estimators on member identification", icon: Users },
            { text: "Stronger scope understanding across plan and detail sheets", icon: Eye },
          ],
        // visualComponent: <SyncedViews />,
      },
      {
        label: "Technical Precision",
        heading: "Catch connection and callout discrepancies earlier.",
        content: "Detailers working in estimation support often identify discrepancies between plan views, elevation views, and connection details — issues that can silently inflate or undercut a bid. VizeEst surfaces these discrepancies visually, enabling detailers to flag conflicts before they propagate into takeoff quantities and pricing assumptions.",
                    bullets: [
              { text: "Visual conflict detection between plan and detail sheet callouts", icon: AlertTriangle },
              { text: "Automated cross-referencing of connection types and member sizes", icon: GitMerge },
              { text: "Earlier identification of drawing ambiguities that affect scope", icon: Settings },
            ],
        // visualComponent: <ScopeValidation />,
      },
      {
        label: "Workflow Integration",
        heading: "A shared workspace that keeps detailers and estimators aligned.",
        content: "Miscommunication between detailers and estimators is a common source of takeoff errors in steel fabrication. VizeEst provides a shared visual workspace where both roles can reference the same structural model, annotate concerns, and confirm scope decisions  eliminating the back-and-forth that slows down bid preparation.",
                    bullets: [
              { text: "Shared visual workspace for real-time detailer-estimator collaboration", icon: Users },
              { text: "Annotation tools for flagging scope concerns and assumptions", icon: MessageSquare },
              { text: "Unified reference model that eliminates interpretation disagreements", icon: Link2 },
            ],
        // visualComponent: <DashboardMock variant="detailer" />,
      },
    ]}
  />
);

export default Detailers;
