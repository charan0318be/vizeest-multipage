import { SubpageLayout } from "@/components/SubpageLayout";
import SyncedViews from "@/components/visuals/SyncedViews";
import WorkflowPipeline from "@/components/visuals/WorkflowPipeline";
import DrawingView from "@/components/visuals/DrawingView";
import AuditTrail from "@/components/visuals/AuditTrail";
import { Cpu, Brain, Layers, Workflow, Settings, GitBranch, Database, ShieldCheck, Eye, CheckCircle2 } from "lucide-react";

const AIIRFusion = () => (
  <SubpageLayout
    category="Platform"
    title="AIIR Fusion Power"
    subtitle="The intelligent technology layer behind VizeEst. AIIR Fusion Power combines AI-driven drawing interpretation, structural intelligence, and visual reconstruction into a unified engine purpose-built for steel estimating  not generic document processing, but domain-specific structural understanding."
    badges={["AI-powered interpretation", "Structural intelligence", "Domain-specific processing"]}
    // heroVisual={<WorkflowPipeline />}
    sections={[
      {
        label: "Core Principle",
        heading: "A fusion approach built for estimating confidence.",
        content: "AIIR Fusion Power does not rely on a single AI technique. It fuses computer vision for drawing element detection, natural language processing for callout interpretation, structural engineering logic for member classification, and spatial reasoning for 3D reconstruction  all calibrated specifically for structural steel fabrication drawings.",
                  bullets: [
              { text: "Computer vision for steel member and symbol detection", icon: Cpu },
              { text: "NLP-based callout and schedule interpretation", icon: Brain },
              { text: "Structural engineering logic for member classification and validation", icon: Layers },
            ],
                    // visualComponent: <SyncedViews />,
      },
      {
        label: "How It Works",
        heading: "How does AIIR Fusion Power improve estimating?",
        content: "The engine processes uploaded drawing sets through a multi-stage pipeline: first identifying drawing types and orientations, then detecting structural members, extracting dimensional callouts, classifying steel sections, and finally reconstructing spatial relationships into a navigable 3D model. Each stage feeds validated data to the next, creating a compounding accuracy advantage.",
                    bullets: [
              { text: "Multi-stage processing pipeline with stage-gate validation", icon: Workflow },
              { text: "Drawing type classification: plans, elevations, details, schedules", icon: GitBranch },
              { text: "Compounding accuracy through sequential verification stages", icon: Settings },
            ],
        // visualComponent: <WorkflowPipeline steps={[
        //   { label: "Classify", status: "done" },
        //   { label: "Detect", status: "done" },
        //   { label: "Extract", status: "active" },
        //   { label: "Model", status: "pending" },
        // ]} />,
      },
      {
        label: "Domain Specificity",
        heading: "Built for steel. Not retrofitted from generic AI.",
        content: "Generic AI document processing tools struggle with structural steel drawings because they lack domain context  they cannot distinguish a W14x22 beam callout from a grid line label, or understand that a moment connection detail implies specific material and labor scope. AIIR Fusion Power is trained on structural steel conventions, AISC standards, and real fabrication shop workflows.",
                      bullets: [
                { text: "Trained on AISC steel section databases and naming conventions", icon: Database },
                { text: "Understands connection types: shear, moment, braced frame, base plate", icon: Layers },
                { text: "Calibrated for real fabrication shop drawing formats and standards", icon: Settings },
              ],
        // visualComponent: <DrawingView />,
      },
      {
        label: "Why It Matters",
        heading: "Technology that earns estimator trust through accuracy.",
        content: "Estimators will only adopt technology they can trust  and trust comes from consistent, verifiable accuracy on real-world drawing sets. AIIR Fusion Power is designed to be transparent in its outputs, showing estimators exactly what was detected, how it was classified, and where confidence levels vary, so they can verify and override with full context.",
                  bullets: [
              { text: "Transparent confidence scoring for every detected element", icon: ShieldCheck },
              { text: "Full traceability from extracted quantity back to source drawing", icon: Eye },
              { text: "Continuous improvement through feedback loop integration", icon: CheckCircle2 },
            ],
        // visualComponent: <AuditTrail />,
      },
    ]}
  />
);

export default AIIRFusion;
