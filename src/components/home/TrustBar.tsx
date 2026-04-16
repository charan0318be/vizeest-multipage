import { ScrollReveal } from "@/components/ScrollReveal";

const badges = [
  { src: "/src/assets/4c7b9300c5ada59fc85461fc09f30d92.png", alt: "SOC 2" },
  { src: "/src/assets/vqyjya3xY0hL0MoAg6szHVTNTUG1651468603701_200x200.png", alt: "ISO 27001" },
  { src: "/src/assets/images.png", alt: "GDPR" },
  { src: "/src/assets/sfab_logo.png", alt: "Steel Workflow" },
  { src: "/src/assets/PalmverSteelSuppliesLogo.png", alt: "Fast Bidding" },
];

export function TrustBar() {
  return (
    <section className="py-10 border-y border-border/30 relative">
      
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.02] via-transparent to-secondary/[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
                    <div className="flex flex-wrap items-center justify-center gap-10 md:gap-14">
                {badges.map((badge, i) => (
                  <ScrollReveal key={i} delay={i * 80}>
                    
                    <div className="flex items-center justify-center px-5 py-5  
                    hover:glow-sm transition-all duration-300 hover:border-primary/30">

                      <img
                        src={badge.src}
                        alt={badge.alt}
                        className="h-14 md:h-16 w-auto object-contain 
                        grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition duration-300"
                      />

                    </div>

                  </ScrollReveal>
                ))}
              </div>
      </div>
    </section>
  );
}