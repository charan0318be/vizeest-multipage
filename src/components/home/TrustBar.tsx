import { ScrollReveal } from "@/components/ScrollReveal";

const badges = [
  { src: "/ChatGPT Image Apr 17, 2026, 06_42_48 PM 1.png", alt: "SOC 2" },
  { src: "/sfab_logo.png", alt: "ISO 27001" },
  { src: "/Group 6.png", alt: "GDPR" },
  { src: "/Group 7.png", alt: "Steel Workflow" },
  { src: "/PalmverSteelSuppliesLogo 1.png", alt: "Fast Bidding" },
];

export function TrustBar() {
  return (
    <section className="py-10 border-y border-border/30 relative">
       <div className="flex justify-center mb-6">
                    <p className="px-5 py-2 rounded-full text-sm tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">
                      Our Clients
                    </p>
                  </div>
      <div className="absolute mt-10 inset-0 bg-gradient-to-r from-primary/[0.02] via-transparent to-secondary/[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
                    <div className="flex flex-wrap items-center justify-center gap-10 md:gap-14">
                {badges.map((badge, i) => (
                  <ScrollReveal key={i} delay={i * 80}>
                    
                    <div className="flex items-center justify-center px-5 py-5  
                    hover:glow-sm transition-all duration-300 hover:border-primary/30">

                      <img
                        src={badge.src}
                        alt={badge.alt}
                        className="h-10 md:h-10 w-auto object-contain 
                        "
                      />

                    </div>

                  </ScrollReveal>
                ))}
              </div>
      </div>
    </section>
  );
}