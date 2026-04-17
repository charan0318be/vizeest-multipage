import { Check, Minus } from "lucide-react";

const featureCategories = [
  {
    category: "17-layer hybrid detection pipeline",
    features: [
      {
        flag: "f1",
        desc: "Named architecture",
        community: true,
        extended: "Opaque 95-99%",
        pro: "No AI",
        enterprise: "Undisclosed",
      },
    ],
  },
  {
    category: "OCR fallback + AI Vision (Gemini/Claude/GPT-4o)",
    features: [
      {
        flag: "f2",
        desc: "Multi-model",
        community: true,
        extended: false,
        pro: false,
        enterprise: false,
      },
    ],
  },
  {
    category: "Confidence scoring + detection source breakdown",
    features: [
      {
        flag: "f3",
        desc: "Per-member badges",
        community: true,
        extended: "Basic",
        pro: false,
        enterprise: "Basic",
      },
    ],
  },
  {
    category: "Free tier available",
    features: [
      {
        flag: "f4",
        desc: "$0/mo forever",
        community: true,
        extended: false,
        pro: "14-day trial",
        enterprise: false,
      },
    ],
  },
  {
    category: "Self-serve signup",
    features: [
      {
        flag: "f5",
        desc: "",
        community: true,
        extended: "Demo only",
        pro: true,
        enterprise: "Enterprise only",
      },
    ],
  },
  {
    category: "Full 3D editor (not just viewer)",
    features: [
      {
        flag: "f6",
        desc: "Transform, measure, export",
        community: true,
        extended: false,
        pro: "2D only",
        enterprise: "Basic",
      },
    ],
  },
  {
    category: "glTF / IFC / DXF export",
    features: [
      {
        flag: "f7",
        desc: "All three",
        community: true,
        extended: false,
        pro: false,
        enterprise: "IFC only",
      },
    ],
  },
  {
    category: "Detachable toolbars + draggable panels",
    features: [
      {
        flag: "f8",
        desc: "Float + dock",
        community: true,
        extended: "Fixed UI",
        pro: "Static panels",
        enterprise: false,
      },
    ],
  },
  {
    category: "Modern browser-native experience",
    features: [
      {
        flag: "f9",
        desc: "Responsive web",
        community: true,
        extended: "Basic web",
        pro: "Desktop-first",
        enterprise: "BIM-heavy",
      },
    ],
  },
  {
    category: "Real-time team collaboration",
    features: [
      {
        flag: "f10",
        desc: "Pro tier",
        community: true,
        extended: false,
        pro: "Studio Sessions",
        enterprise: "Via  cloud",
      },
    ],
  },
  {
    category: "PDF markup + annotation",
    features: [
      {
        flag: "f11",
        desc: "Full toolkit",
        community: true,
        extended: false,
        pro: "Industry leader",
        enterprise: false,
      },
    ],
  },
  {
    category: "Built-in CRM module",
    features: [
      {
        flag: "f12",
        desc: "VizeCRM (Ent)",
        community: true,
        extended: false,
        pro: false,
        enterprise: false,
      },
    ],
  },
  {
    category: "WhatsApp business integration",
    features: [
      {
        flag: "f13",
        desc: "Enterprise tier",
        community: true,
        extended: false,
        pro: false,
        enterprise: false,
      },
    ],
  },
  {
    category: "White-label / reseller option",
    features: [
      {
        flag: "f14",
        desc: "",
        community: true,
        extended: false,
        pro: false,
        enterprise: false,
      },
    ],
  },
  {
    category: "OCR for scanned/raster PDFs",
    features: [
      {
        flag: "f15",
        desc: "Pro tier+",
        community: true,
        extended: "Limited",
        pro: "Limited",
        enterprise: "Limited",
      },
    ],
  },
  {
    category: "REST API access",
    features: [
      {
        flag: "f16",
        desc: "Pro tier",
        community: true,
        extended: false,
        pro: "Limited",
        enterprise: "Limited",
      },
    ],
  },
  {
    category: "Transparent pricing on site",
    features: [
      {
        flag: "f17",
        desc: "$0-$499",
        community: true,
        extended: false,
        pro: true,
        enterprise: false,
      },
    ],
  },
  {
    category: "Total feature count",
    features: [
      {
        flag: "f18",
        desc: "44",
        community: true,
        extended: "~8",
        pro: "~12 (for steel)",
        enterprise: "~10",
      },
    ],
  },
];

const FeatureTable = () => {
  return (
    <section className="py-20 bg-[#0c0f0f] text-white">
       <div className="text-center mb-10">

                    <p className="inline-block px-5 py-2 rounded-full text-sm tracking-widest font-medium border border-[#2c4a57] text-[#9adbea] mb-4">
                      Us v/s Others
                    </p>
                     <h2 className="text-4xl sm:text-4xl font-bold text-foreground mb-4 mt-5">
               The standout Features that differs us  <span className="text-gradient">from the competitors.</span>
            </h2>
             <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
             Built to simplify your workflow and improve accuracy. Designed to give you a clear advantage in every estimate.
            </p>

                    

                  </div>

      <div className="max-w-7xl mx-auto mt-12 px-4 sm:px-6 lg:px-8">

        <div className=" rounded-3xl border border-white/20 shadow-2xl backdrop-blur-xl bg-white/10">
          <table className="w-full text-sm table-fixed border-separate border-spacing-0">

                        <thead className="sticky top-0 z-10">
                          <tr className="bg-[#05070f] border-b border-white/20">

                            <th className="w-[30%] text-left py-5 px-6 font-normal rounded-tl-2xl">
                              Feature
                            </th>

                            <th className="w-[20%] text-left py-5 px-6 font-normal">
                              VizeEst
                            </th>

                            <th className="w-[16%] text-center py-5 px-2 font-normal">
                              Competitor 1
                            </th>

                            <th className="w-[17%] text-center py-5 px-2 font-normal">
                              Competitor 2
                            </th>

                            <th className="w-[17%] text-center py-5 px-2 font-normal rounded-tr-2xl">
                              Competitor 3
                            </th>

                          </tr>
                        </thead>

            <tbody>
              {featureCategories.map((cat) =>
                cat.features.map((feat, index) => (
                  <tr
                    key={feat.flag}
                    className="group border-b border-white/10 transition-all duration-300 "
                  >

                    {index === 0 && (
                      <td className="py-4 px-6 font-normal text-white rounded-l-2xl ">
                        {cat.category}
                      </td>
                    )}

                    <td className="py-4 px-6 text-white/90">
                      {feat.desc}
                    </td>

                    <td className="py-4 px-2 text-center">
                      {typeof feat.extended === "boolean"
                        ? feat.extended
                          ? <Check className="w-5 h-5 text-green-300 mx-auto" />
                          : <Minus className="w-5 h-5 text-red-300/80 mx-auto" />
                        : <span className="text-white text-xs">{feat.extended}</span>}
                    </td>

                    <td className="py-4 px-2 text-center">
                      {typeof feat.pro === "boolean"
                        ? feat.pro
                          ? <Check className="w-5 h-5 text-green-300 mx-auto" />
                          : <Minus className="w-5 h-5 text-red-300/80 mx-auto" />
                        : <span className="text-white text-xs">{feat.pro}</span>}
                    </td>

                    <td className="py-4 px-2 text-center rounded-r-2xl ">
                      {typeof feat.enterprise === "boolean"
                        ? feat.enterprise
                          ? <Check className="w-5 h-5 text-green-300 mx-auto" />
                          : <Minus className="w-5 h-5 text-red-300/80 mx-auto" />
                        : <span className="text-white text-xs">{feat.enterprise}</span>}
                    </td>

                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>

      </div>
    </section>
  );
};

export default FeatureTable;