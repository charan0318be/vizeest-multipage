import { SubpageLayout } from "@/components/SubpageLayout";
import DashboardMock from "@/components/visuals/DashboardMock";
import ScopeValidation from "@/components/visuals/ScopeValidation";
import SyncedViews from "@/components/visuals/SyncedViews";

const Detailers = () => (
  <SubpageLayout
    category="Who It's For"
    title="For Detailers"
    subtitle="Support detailers who contribute to estimation with stronger visual clarity and coordination. VizeEst helps detailers interpret structural scope more accurately, reduce manual marking errors, and stay better aligned with estimators throughout the takeoff and validation process."
    badges={["Detailer-estimator alignment", "Visual scope clarity", "Reduced marking errors"]}
    // heroVisual={<DashboardMock variant="detailer" />}
    sections={[
      {
        label: "Support Value",
        heading: "Clearer interpretation. Better estimation support.",
        content: "When detailers can see and validate structure more clearly through interactive 3D visualization, their contribution to the estimating workflow becomes more accurate and reliable. VizeEst bridges the communication gap between how detailers read drawings and how estimators need quantities organized.",
        bullets: [
          "Interactive 3D views for clearer structural interpretation",
          "Better coordination with estimators on member identification",
          "Stronger scope understanding across plan and detail sheets",
        ],
        // visualComponent: <SyncedViews />,
      },
      {
        label: "Technical Precision",
        heading: "Catch connection and callout discrepancies earlier.",
        content: "Detailers working in estimation support often identify discrepancies between plan views, elevation views, and connection details — issues that can silently inflate or undercut a bid. VizeEst surfaces these discrepancies visually, enabling detailers to flag conflicts before they propagate into takeoff quantities and pricing assumptions.",
        bullets: [
          "Visual conflict detection between plan and detail sheet callouts",
          "Automated cross-referencing of connection types and member sizes",
          "Earlier identification of drawing ambiguities that affect scope",
        ],
        // visualComponent: <ScopeValidation />,
      },
      {
        label: "Workflow Integration",
        heading: "A shared workspace that keeps detailers and estimators aligned.",
        content: "Miscommunication between detailers and estimators is a common source of takeoff errors in steel fabrication. VizeEst provides a shared visual workspace where both roles can reference the same structural model, annotate concerns, and confirm scope decisions — eliminating the back-and-forth that slows down bid preparation.",
        bullets: [
          "Shared visual workspace for real-time detailer-estimator collaboration",
          "Annotation tools for flagging scope concerns and assumptions",
          "Unified reference model that eliminates interpretation disagreements",
        ],
        // visualComponent: <DashboardMock variant="detailer" />,
      },
    ]}
  />
);

export default Detailers;
