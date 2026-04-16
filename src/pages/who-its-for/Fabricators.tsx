import { SubpageLayout } from "@/components/SubpageLayout";
import DashboardMock from "@/components/visuals/DashboardMock";
import BeforeAfterView from "@/components/visuals/BeforeAfterView";
import TakeoffTable from "@/components/visuals/TakeoffTable";

const Fabricators = () => (
  <SubpageLayout
    category="Who It's For"
    title="For Steel Fabricators"
    subtitle="Give your fabrication shop a takeoff process that improves estimating confidence without removing human judgment. VizeEst is purpose-built for structural steel fabricators who want faster bid turnaround, stronger accuracy, and scalable estimating capacity — without replacing the people who own the numbers."
    badges={["Steel fabrication focused", "Scalable estimating", "Bid volume growth"]}
    // heroVisual={<DashboardMock variant="fabricator" />}
    sections={[
      {
        label: "Business Impact",
        heading: "Build estimating strength without changing who owns the number.",
        content: "Your team keeps its judgment. VizeEst helps make that judgment faster, clearer, and better supported with visual verification and automated takeoff tools designed specifically for structural steel fabrication workflows.",
        bullets: [
          "Supports growing estimating teams with consistent methodology",
          "Improves internal trust between estimators, PMs, and ownership",
          "Helps scale bid confidence beyond a few senior estimators",
        ],
        // visualComponent: <TakeoffTable />,
      },
      {
        label: "Competitive Advantage",
        heading: "Bid more projects. Win more work. Protect your margins.",
        content: "Steel fabrication is a margin-sensitive business where estimating speed directly impacts revenue opportunity. Shops that can turn around accurate bids faster win more work. VizeEst gives your estimating team the leverage to pursue more bid opportunities per cycle without sacrificing the accuracy that protects your margins on awarded projects.",
        bullets: [
          "Increase bid-to-win ratio with more accurate, defensible pricing",
          "Reduce cost of estimating per bid with automated takeoff support",
          "Protect margins by catching scope gaps before they become change orders",
        ],
        // visualComponent: (
        //   <BeforeAfterView
        //     beforeTitle="Without VizeEst"
        //     afterTitle="With VizeEst"
        //     beforeItems={["3 bids/week capacity", "Margin erosion from scope gaps", "Senior estimator bottleneck"]}
        //     afterItems={["8+ bids/week capacity", "Margin protection via verification", "Scalable estimating team"]}
        //   />
        // ),
      },
      {
        label: "Workforce Resilience",
        heading: "Reduce your dependency on irreplaceable estimators.",
        content: "The structural steel industry faces a growing shortage of experienced estimators. VizeEst helps fabrication shops build resilience by creating a visual, repeatable estimating workflow that junior estimators can learn faster and senior estimators can review more efficiently — reducing the business risk of concentrated expertise and workforce attrition.",
        bullets: [
          "Accelerate junior estimator development with visual learning tools",
          "Preserve institutional estimating knowledge in reviewable formats",
          "Reduce overtime burden on senior estimators during peak bid periods",
        ],
        // visualComponent: <DashboardMock variant="fabricator" />,
      },
    ]}
  />
);

export default Fabricators;
