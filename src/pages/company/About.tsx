// import { PageLayout } from "@/components/PageLayout";
// import { ScrollReveal } from "@/components/ScrollReveal";
// import { GlassCard } from "@/components/GlassCard";
// import { Button } from "@/components/ui/button";
// import { ArrowRight } from "lucide-react";
// import SyncedViews from "@/components/visuals/SyncedViews";
// import DashboardMock from "@/components/visuals/DashboardMock";
// import BeforeAfterView from "@/components/visuals/BeforeAfterView";
// import Model3DView from "@/components/visuals/Model3DView";
// import image from "@/assets/Fav icon.png";

// const About = () => (
//   <PageLayout>
//     <section className="py-24">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* LOGO */}
//       {/* <div className="flex justify-center mb-6">
//   <img
//     src={image}
//     alt="VizeEst Logo"
//     className="w-20 h-20 object-contain"
//   />
// </div> */}
//         <ScrollReveal>
//   <div className="max-w-3xl mb-16">
    


//     {/* TOP TAG */}
//     <p className="inline-block px-5 py-2 rounded-full text-xs tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">
//       Company
//     </p>
//               <div className="flex items-center gap-3 mb-6">
      
      
//       {/* ABOUT TITLE */}
//       <h1 className="text-4xl sm:text-5xl mt-5 font-bold text-foreground">
//         About VizeEst
//       </h1>
//     </div>
//     {/* NEW H1 (MAIN HEADING) */}
//     <h1 className="text-3xl sm:text-4xl font-semibold text-foreground mt-6 mb-3 leading-tight">
//       VizeEst is the world's first Unified Estimator Support platform
//     </h1>

//     {/* ABOUT + LOGO ROW */}
    

//     {/* CONTENT */}
//     <p className="text-lg text-muted-foreground text-justify leading-relaxed mb-4">
//       VizeEst is the world's first Unified Estimator Support platform built specifically for steel fabricators. It is designed to help estimators work faster, more comfortably, and with greater confidence by taking over repetitive drawing-review effort and bringing everything needed for takeoff review into one connected environment.
//     </p>

//     <p className="text-lg text-muted-foreground  text-justify leading-relaxed mb-4">
//       Instead of forcing estimators to jump between disconnected files, manual markings, and fragmented checks, VizeEst unifies drawings, live 3D, and takeoff data in a single interactive workflow. This makes it easier to review, audit, validate, and finalize takeoffs with better visibility and less back-and-forth.
//     </p>

//     <p className="text-lg text-muted-foreground text-justify leading-relaxed mb-4">
//       VizeEst is not built to replace estimators. It is built to support them. By reducing monotonous work and improving review clarity, it frees estimators to focus on judgment, exceptions, and bid-critical decisions that truly need human expertise.
//     </p>

//     <p className="text-lg text-muted-foreground text-justify leading-relaxed">
//       For steel fabricators, this means faster bid turnaround, better estimator productivity, improved comfort during long review cycles, and more confidence before finalizing takeoffs. In a process where missed details, fatigue, and repetitive effort can directly impact margins, VizeEst acts as a practical sidekick that helps teams estimate with more control and less stress.
//     </p>

//   </div>
// </ScrollReveal>

//         {/* Brand Story Visual */}
//         {/* <ScrollReveal delay={100}>
//           <GlassCard tilt glow className="mb-20 p-2 sm:p-3">
//             <div className="h-56 sm:h-72 rounded-xl overflow-hidden">
//               <SyncedViews />
//             </div>
//           </GlassCard>
//         </ScrollReveal> */}

//         {/* Sections */}
//         <div className="space-y-20">
//           <ScrollReveal>
//             <div className="grid lg:grid-cols-2 gap-12 items-center">
//               <div>
//                 <p className="inline-block px-5 py-2 rounded-full text-xs tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">Who We Are</p>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 mt-3">VizeEst is built by Zenitude.</h2>
//                 <p className="text-muted-foreground leading-relaxed mb-4">
//                   Zenitude stands for peace of mind. That idea sits at the heart of VizeEst. The platform was created to help estimators and estimation support teams work with greater clarity, stronger confidence, and fewer manual errors.
//                 </p>
//                 <p className="text-muted-foreground leading-relaxed">
//                   We believe the future of estimating is not about pushing humans out of the process. It is about giving them better tools, better visibility, and better support.
//                 </p>
//               </div>
//               {/* <GlassCard tilt glow className="p-2 overflow-hidden">
//                 <div className="h-56 sm:h-64 rounded-xl overflow-hidden">
//                   <DashboardMock variant="fabricator" />
//                 </div>
//               </GlassCard> */}
//             </div>
//           </ScrollReveal>

//           <ScrollReveal delay={100}>
//             <div className="grid lg:grid-cols-2 gap-12 items-center">
//               <div className="lg:order-2">
//                 <p className="inline-block px-5 py-2 rounded-full text-xs tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">Why We Built It</p>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 mt-3">A startup focused on real estimating pain.</h2>
//                 <p className="text-muted-foreground leading-relaxed mb-4">
//                   VizeEst was developed because estimation remains one of the most important and stressful parts of the steel workflow. Manual interpretation, repeated checking, and lack of clarity slow teams down and increase risk.
//                 </p>
//                 <p className="text-muted-foreground leading-relaxed">
//                   We wanted to build something that feels like an estimator sidekick. A platform that makes the work easier to trust, easier to review, and easier to scale.
//                 </p>
//               </div>
//               <div className="lg:order-1">
//                 {/* <GlassCard tilt glow className="p-2 overflow-hidden">
//                   <div className="h-56 sm:h-64 rounded-xl overflow-hidden">
//                     <BeforeAfterView />
//                   </div>
//                 </GlassCard> */}
//               </div>
//             </div>
//           </ScrollReveal>

//           <ScrollReveal delay={200}>
//             <div className="grid lg:grid-cols-2 gap-12 items-center">
//               <div>
//                 <p className="inline-block px-5 py-2 rounded-full text-xs tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">What We Believe</p>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 mt-3">Empower the estimator. Improve the outcome.</h2>
//                 <p className="text-muted-foreground leading-relaxed">
//                   That belief drives how VizeEst is designed, how it is positioned, and how it should be adopted. Whether the user is a new estimator, a senior estimator, a fabricator, or a detailer, the platform exists to strengthen judgment — not replace it. That is how better speed and better accuracy can exist together.
//                 </p>
//               </div>
//               {/* <GlassCard tilt glow className="p-2 overflow-hidden">
//                 <div className="h-56 sm:h-64 rounded-xl overflow-hidden">
//                   <Model3DView  />
//                 </div>
//               </GlassCard> */}
//             </div>
//           </ScrollReveal>
//         </div>

//       </div>
//     </section>
//   </PageLayout>
// );

// export default About;


import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import SyncedViews from "@/components/visuals/SyncedViews";
import DashboardMock from "@/components/visuals/DashboardMock";
import BeforeAfterView from "@/components/visuals/BeforeAfterView";
import Model3DView from "@/components/visuals/Model3DView";
import image from "@/assets/Fav icon.png";

const About = () => (
  <PageLayout>
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* TOP SECTION */}
        <ScrollReveal>
          <div className="max-w-3xl mx-auto item-start mb-16">

            {/* TOP TAG */}
            <p className="inline-block px-5 py-2 rounded-full text-xs tracking-widest font-medium border border-[#2c4a57] text-[#9adbea]">
              Company
            </p>

            {/* ABOUT TITLE */}
            <ScrollReveal delay={100}>
              <h1 className="text-4xl sm:text-5xl mt-10 lg:text-[3.5rem] font-sm text-foreground leading-[1.08] tracking-tight mb-6">
             About{" "}
                <span className="text-gradient">VizeEst.</span>
              </h1>
            </ScrollReveal>

            {/* MAIN HEADING */}
            <h1 className="text-3xl sm:text-2xl font-xs text-foreground mt-6 mb-3 leading-tight">
              VizeEst is the world's first Unified Estimator Support platform.
            </h1>

            {/* CONTENT */}
            <p className="text-lg text-muted-foreground text-justify leading-relaxed mb-4">
              VizeEst is the world's first Unified Estimator Support platform built specifically for steel fabricators. It is designed to help estimators work faster, more comfortably, and with greater confidence by taking over repetitive drawing-review effort and bringing everything needed for takeoff review into one connected environment.
            </p>

            <p className="text-lg text-muted-foreground text-justify leading-relaxed mb-4">
              Instead of forcing estimators to jump between disconnected files, manual markings, and fragmented checks, VizeEst unifies drawings, live 3D, and takeoff data in a single interactive workflow. This makes it easier to review, audit, validate, and finalize takeoffs with better visibility and less back-and-forth.
            </p>

            <p className="text-lg text-muted-foreground text-justify leading-relaxed mb-4">
              VizeEst is not built to replace estimators. It is built to support them. By reducing monotonous work and improving review clarity, it frees estimators to focus on judgment, exceptions, and bid-critical decisions that truly need human expertise.
            </p>

            <p className="text-lg text-muted-foreground text-justify leading-relaxed">
              For steel fabricators, this means faster bid turnaround, better estimator productivity, improved comfort during long review cycles, and more confidence before finalizing takeoffs.
            </p>

          </div>
        </ScrollReveal>

        {/* BELOW SECTIONS */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

  {/* WHO WE ARE */}
  <ScrollReveal>
    <div className="bg-[#0b2230] border border-[#1b3440] rounded-2xl p-6 sm:p-8 
    hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      <p className="inline-block px-5 py-2 rounded-full text-xs tracking-widest font-medium 
      border border-[#2c4a57] text-[#9adbea] mb-4">
        Who We Are
      </p>

      <h2 className="text-2xl sm:text-2xl font-bold text-white mb-4">
        VizeEst is built by Zenitude.
      </h2>

      <p className="text-gray-400 leading-relaxed mb-4">
        Zenitude stands for peace of mind. That idea sits at the heart of VizeEst. The platform was created to help estimators and estimation support teams work with greater clarity, stronger confidence, and fewer manual errors.
      </p>

      <p className="text-gray-400 leading-relaxed">
        We believe the future of estimating is not about pushing humans out of the process but to Empower them. 
      </p>

    </div>
  </ScrollReveal>

  {/* WHY WE BUILT IT */}
  <ScrollReveal delay={100}>
    <div className="bg-[#0b2230] border border-[#1b3440] rounded-2xl p-6 sm:p-8 
    hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      <p className="inline-block px-5 py-2 rounded-full text-xs tracking-widest font-medium 
      border border-[#2c4a57] text-[#9adbea] mb-4">
        Why We Built It
      </p>

      <h2 className="text-2xl sm:text-2xl font-bold text-white mb-4">
        A Platform focused on real estimating pain.
      </h2>

      <p className="text-gray-400 leading-relaxed mb-4">
        VizeEst was developed because estimation remains one of the most important and stressful parts of the steel workflow.
      </p>

      <p className="text-gray-400 leading-relaxed">
       Our goal was to build more than just a tool. We set out to create a reliable estimator sidekick one that reduces complexity, supports decision-making, and brings clarity and confidence to every step of the process.
      </p>

    </div>
  </ScrollReveal>

</div>


 <ScrollReveal delay={200}>
            <div className="max-w-3xl mx-auto text-center">
              <p className="inline-block px-5 py-2 rounded-full text-xs mt-10 tracking-widest font-medium border border-[#2c4a57] text-[#9adbea] mb-4">
                What We Believe
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Empower the estimator. Improve the outcome.
              </h2>
              <p className="text-muted-foreground text-justify leading-relaxed">
                That belief drives how VizeEst is designed, how it is positioned, and how it should be adopted.For steel fabricators, this means faster bid turnaround, better estimator productivity, improved comfort during long review cycles, and more confidence before finalizing takeoffs.
              </p>
            </div>
          </ScrollReveal>
      </div>
    </section>
  </PageLayout>
);

export default About;