import { SubpageLayout } from "@/components/SubpageLayout";
import SyncedViews from "@/components/visuals/SyncedViews";
import DrawingView from "@/components/visuals/DrawingView";
import Model3DView from "@/components/visuals/Model3DView";
import BeforeAfterView from "@/components/visuals/BeforeAfterView";

const VisualVerification = () => (
  <SubpageLayout
    category="Capabilities"
    title="Visual Verification"
    subtitle="Help estimators verify what they are pricing before the number leaves the desk. VizeEst converts 2D structural steel drawings into interactive 3D visual models, enabling estimators to cross-reference scope, detect conflicts, and validate quantities with confidence — all without leaving the estimating workflow."
    badges={["2D to 3D estimator verification", "Structural steel visualization", "BIM-lite for estimators"]}
    heroVisual={<SyncedViews />}
    sections={[
      {
        label: "Core Capability",
        heading: "See more before you price more.",
        content: "Traditional steel estimating relies on mentally reconstructing 3D structures from flat 2D plan sheets — a process prone to interpretation errors and missed connections. VizeEst bridges this gap with automated 2D-to-3D visual reconstruction, giving estimators an interactive structural model they can rotate, zoom, and inspect layer by layer.",
        bullets: [
          "Automated 2D-to-3D steel structure visualization",
          "Layer-by-layer member inspection and quantity cross-check",
          "Reduced cognitive load during drawing interpretation",
        ],
        visualComponent: <DrawingView />,
      },
      {
        label: "Technical Advantage",
        heading: "Structural context that flat drawings cannot provide.",
        content: "Steel fabrication drawings encode complex spatial relationships — beam-to-column connections, brace intersections, embed plates, and moment frames. VizeEst's visual verification engine interprets these relationships spatially, surfacing conflicts, missing members, and scope gaps that are nearly invisible on a flat sheet. This is not generic 3D modeling — it is purpose-built for structural steel estimating accuracy.",
        bullets: [
          "Connection-aware structural interpretation",
          "Automated clash and gap detection across drawing sheets",
          "Purpose-built for W-shapes, HSS, angles, plates, and miscellaneous steel",
        ],
        visualComponent: <Model3DView highlight />,
      },
      {
        label: "Estimator Impact",
        heading: "Fewer RFIs. Fewer missed members. Stronger bids.",
        content: "When estimators can visually verify structural scope before pricing, the downstream impact is significant. Teams report fewer requests for information (RFIs) during bidding, reduced change order exposure, and stronger internal confidence during bid review. Visual verification transforms estimating from a high-risk interpretation exercise into a structured validation workflow.",
        bullets: [
          "Reduce RFI volume during bid preparation",
          "Minimize change order risk from missed scope",
          "Improve bid-day confidence with visual proof of coverage",
        ],
        visualComponent: (
          <BeforeAfterView
            beforeTitle="Without Verification"
            afterTitle="With VizeEst"
            beforeItems={["Mental 3D reconstruction", "Scattered RFI notes", "Missed connections"]}
            afterItems={["Interactive 3D model", "Visual audit trail", "Connection-aware scope"]}
          />
        ),
      },
    ]}
  />
);

export default VisualVerification;
