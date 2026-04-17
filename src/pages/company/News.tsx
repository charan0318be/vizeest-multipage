import { SubpageLayout } from "@/components/SubpageLayout";

const News = () => (
  <SubpageLayout
    category="Company"
    title="News"
    subtitle="Latest announcements and updates from VizeEst. This page is reserved for future company announcements, launches, and press updates."

    // ✅ ADD IMAGE HERE
    heroVisual={
      <img
        src="/src/assets/124845.jpg.jpeg"
        alt="News"
        className="w-full h-full object-cover"
      />
    }

    sections={[]}
  />
);

export default News;