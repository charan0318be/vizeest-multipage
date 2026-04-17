import { SubpageLayout } from "@/components/SubpageLayout";
import DashboardMock from "@/components/visuals/DashboardMock";
import BeforeAfterView from "@/components/visuals/BeforeAfterView";
import TakeoffTable from "@/components/visuals/TakeoffTable";
import { BarChart3, Users, Building2, Trophy, Target, ShieldCheck, Brain, GraduationCap, Clock } from "lucide-react";

const Fabricators = () => (
  <SubpageLayout
    category="Who It's For"
    title="For Steel Fabricators"
    subtitle="Give your fabrication shop a takeoff process that improves estimating confidence without removing human judgment. VizeEst is purpose-built for structural steel fabricators who want faster bid turnaround, stronger accuracy, and scalable estimating capacity  without replacing the people who own the numbers."
    badges={["Steel fabrication focused", "Scalable estimating", "Bid volume growth"]}
    heroVisual={<DashboardMock />}
    sections={[
      {
        label: "Business Impact",
        heading: "Build estimating strength without changing who owns the number.",
        content: "Your team keeps its judgment. VizeEst helps make that judgment faster, clearer, and better supported with visual verification and automated takeoff tools designed specifically for structural steel fabrication workflows.",
        bullets: [
            { text: "Supports growing estimating teams with consistent methodology", icon: Users },
            { text: "Improves internal trust between estimators, PMs, and ownership", icon: Building2 },
            { text: "Helps scale bid confidence beyond a few senior estimators", icon: BarChart3 },
          ],
        // visualComponent: <TakeoffTable />,
      },
      {
        label: "Competitive Advantage",
        heading: "Bid more projects. Win more work. Protect your margins.",
        content: "Steel fabrication is a margin-sensitive business where estimating speed directly impacts revenue opportunity. Shops that can turn around accurate bids faster win more work. VizeEst gives your estimating team the leverage to pursue more bid opportunities per cycle without sacrificing the accuracy that protects your margins on awarded projects.",
                        bullets: [
                  { text: "Increase bid-to-win ratio with more accurate, defensible pricing", icon: Target },
                  { text: "Reduce cost of estimating per bid with automated takeoff support", icon: Trophy },
                  { text: "Protect margins by catching scope gaps before they become change orders", icon: ShieldCheck },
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
        content: "The structural steel industry faces a growing shortage of experienced estimators. VizeEst helps fabrication shops build resilience by creating a visual, repeatable estimating workflow that junior estimators can learn faster and senior estimators can review more efficiently  reducing the business risk of concentrated expertise and workforce attrition.",
                bullets: [
          { text: "Accelerate junior estimator development with visual learning tools", icon: GraduationCap },
          { text: "Preserve institutional estimating knowledge in reviewable formats", icon: Brain },
          { text: "Reduce overtime burden on senior estimators during peak bid periods", icon: Clock },
        ],
        // visualComponent: <DashboardMock variant="fabricator" />,
      },
    ]}
  />
);

export default Fabricators;
