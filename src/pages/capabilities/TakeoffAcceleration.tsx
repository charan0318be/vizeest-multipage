import { SubpageLayout } from "@/components/SubpageLayout";
import TakeoffTable from "@/components/visuals/TakeoffTable";
import WorkflowPipeline from "@/components/visuals/WorkflowPipeline";
import BeforeAfterView from "@/components/visuals/BeforeAfterView";
import ExtraVideo from "@/components/visuals/ExtraVideo";
import { Zap, Layers, Edit3, BarChart3, Users, Clock } from "lucide-react";

const TakeoffAcceleration = () => (
  <SubpageLayout
    category="Capabilities"
    title="Takeoff Acceleration"
    subtitle="Accelerate structural steel material takeoffs without removing estimator judgment from the workflow. VizeEst automates repetitive counting and measurement tasks while keeping the estimator in control of final quantities, material grades, and connection assumptions."
    badges={["Faster steel takeoffs", "Automated quantity extraction", "Estimator-controlled output"]}
    heroVisual={<TakeoffTable />}
    sections={[
      {
        heading: "Move faster with fewer takeoff doubts.",
        content: "Manual steel takeoffs require estimators to trace every beam, column, brace, and plate across dozens of drawing sheets — a tedious process where errors compound silently. VizeEst accelerates this by automatically detecting and cataloging structural members from plan and elevation drawings, presenting quantities for estimator review and adjustment.",
                  bullets: [
            { text: "Automated member detection across plan, elevation, and detail sheets", icon: Zap },
            { text: "Categorized output by member type, size, grade, and length", icon: Layers },
            { text: "Estimator-editable quantity tables for final adjustment", icon: Edit3 },
          ],
        // visualComponent: (
        //   <WorkflowPipeline steps={[
        //     { label: "Detect", status: "done" },
        //     { label: "Catalog", status: "done" },
        //     { label: "Review", status: "active" },
        //     { label: "Finalize", status: "pending" },
        //   ]} />
        // ),
      },
      {
        label: "Technical Workflow",
        heading: "From drawing sheet to organized BOM in minutes.",
        content: "VizeEst's takeoff engine processes uploaded structural drawings through its AIIR Fusion pipeline  identifying W-shapes, HSS sections, channels, angles, and plate callouts. Each detected member is mapped to its drawing location, tagged with extracted dimensions, and organized into a preliminary bill of materials (BOM). The estimator reviews, adjusts, and finalizes  cutting hours of manual counting down to minutes of informed validation.",
        // bullets: [
        //   "Multi-sheet drawing correlation for complete scope coverage",
        //   "Preliminary BOM generation with member mapping",
        //   "Support for imperial and metric steel section databases",
        // ],
        visualComponent: <ExtraVideo  />,
      },
      {
        label: "Productivity Impact",
        heading: "Bid on more projects without adding headcount.",
        content: "For steel fabrication shops running lean estimating teams, takeoff speed directly impacts bid volume and revenue opportunity. By reducing the manual effort per takeoff, VizeEst enables estimators to pursue more bids per week without sacrificing accuracy or burning out experienced team members. This is not about replacing estimators  it is about giving them leverage.",
        bullets: [
          { text: "Increase bid volume per estimator by reducing takeoff cycle time", icon: BarChart3 },
          { text: "Preserve senior estimator bandwidth for complex scope decisions", icon: Users },
          { text: "Reduce overtime and estimator fatigue during peak bid seasons", icon: Clock },
        ],
        visualComponent:null
      },
    ]}
  />
);

export default TakeoffAcceleration;
