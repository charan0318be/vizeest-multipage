import { SubpageLayout } from "@/components/SubpageLayout";
import ScopeValidation from "@/components/visuals/ScopeValidation";
import WorkflowPipeline from "@/components/visuals/WorkflowPipeline";
import BeforeAfterView from "@/components/visuals/BeforeAfterView";

const ScopeConfidence = () => (
  <SubpageLayout
    category="Capabilities"
    title="Scope Confidence"
    subtitle="Catch scope doubts early before they become bid risk. VizeEst gives estimators the visual tools to compare what the drawing suggests against what the structure actually looks like in context — reducing scope gaps, missed members, and costly assumptions."
    badges={["Scope gap detection", "Drawing-to-model comparison", "Pre-bid validation"]}
    heroVisual={<ScopeValidation />}
    sections={[
      {
        heading: "Spot issues before they leave the desk.",
        content: "Scope errors in structural steel estimating often originate from incomplete drawing interpretation — a missed brace line, an overlooked embed schedule, or a connection detail that contradicts the plan view. VizeEst's scope confidence tools help estimators systematically validate coverage across all drawing sheets before finalizing quantities.",
        bullets: [
          "Cross-sheet scope validation for complete structural coverage",
          "Automated flagging of potential scope gaps and ambiguities",
          "Visual comparison between extracted scope and drawing intent",
        ],
        visualComponent: (
          <WorkflowPipeline steps={[
            { label: "Extract", status: "done" },
            { label: "Validate", status: "done" },
            { label: "Flag", status: "active" },
            { label: "Resolve", status: "pending" },
          ]} />
        ),
      },
      {
        label: "Risk Reduction",
        heading: "Reduce bid risk with systematic scope validation.",
        content: "In competitive steel fabrication bidding, scope errors cut both ways — miss something and you absorb the cost; include too much and you lose the bid. VizeEst helps estimators find the accurate middle ground by providing structured validation checkpoints throughout the takeoff process, ensuring every member and connection is accounted for before pricing begins.",
        bullets: [
          "Structured validation checkpoints at each takeoff stage",
          "Reduced exposure to costly scope omissions and overages",
          "Audit-ready scope documentation for internal review",
        ],
        visualComponent: <ScopeValidation />,
      },
      {
        label: "Team Alignment",
        heading: "Build internal agreement on scope before the bid goes out.",
        content: "Scope disagreements between estimators, project managers, and detailers slow down bid preparation and erode internal confidence. VizeEst provides a shared visual reference that all team members can review, annotate, and validate — creating alignment before the number is finalized rather than discovering discrepancies after the bid is submitted.",
        bullets: [
          "Shared visual scope reference for cross-functional review",
          "Reduced internal back-and-forth during bid preparation",
          "Clearer documentation trail for post-bid scope discussions",
        ],
        visualComponent: (
          <BeforeAfterView
            beforeTitle="Siloed Reviews"
            afterTitle="Shared Scope View"
            beforeItems={["Email-based scope discussions", "Misaligned assumptions", "Post-bid surprises"]}
            afterItems={["Visual scope consensus", "Aligned team review", "Pre-bid confidence"]}
          />
        ),
      },
    ]}
  />
);

export default ScopeConfidence;
