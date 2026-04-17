import { PageLayout } from "@/components/PageLayout";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustBar } from "@/components/home/TrustBar";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { WhyItMatters } from "@/components/home/WhyItMatters";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhoItHelps } from "@/components/home/WhoItHelps";
import { PricingTeaser } from "@/components/home/PricingTeaser";
import { FAQSection } from "@/components/home/FAQSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import FeatureTable from "@/components/home/FeatureTable";

const Index = () => {
  return (
    <PageLayout>
      <HeroSection />
      <TrustBar />
      <WhyItMatters />
      <FeatureGrid />
      <FeatureTable />
      <HowItWorks />
      {/* <WhoItHelps /> */}
      <PricingTeaser />
      {/* <FAQSection /> */}
      <FinalCTA />
    </PageLayout>
  );
};

export default Index;
