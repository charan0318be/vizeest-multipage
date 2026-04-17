import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";

// Capabilities
import VisualVerification from "./pages/capabilities/VisualVerification.tsx";
import TakeoffAcceleration from "./pages/capabilities/TakeoffAcceleration.tsx";
import ScopeConfidence from "./pages/capabilities/ScopeConfidence.tsx";
import QuoteReadiness from "./pages/capabilities/QuoteReadiness.tsx";
import ReviewConfidence from "./pages/capabilities/ReviewConfidence.tsx";

// Who It's For
import Fabricators from "./pages/who-its-for/Fabricators.tsx";
import Detailers from "./pages/who-its-for/Detailers.tsx";
import Estimators from "./pages/who-its-for/Estimators.tsx";

// Platform
import HowItWorksPage from "./pages/platform/HowItWorksPage.tsx";
import AIIRFusion from "./pages/platform/AIIRFusion.tsx";
import FAQPage from "./pages/platform/FAQPage.tsx";

// Company
import About from "./pages/company/About.tsx";
import News from "./pages/company/News.tsx";
import Blogs from "./pages/company/Blogs.tsx";
import BlogPost from "./pages/company/BlogPost.tsx";

// Pricing
import Pricing from "./pages/Pricing.tsx";
import Privacy from "./pages/Privacy.tsx";
import Terms from "./pages/Terms.tsx";

import  Contact from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />

          {/* Capabilities */}
          <Route path="/capabilities/visual-verification" element={<VisualVerification />} />
          <Route path="/capabilities/takeoff-acceleration" element={<TakeoffAcceleration />} />
          <Route path="/capabilities/scope-confidence" element={<ScopeConfidence />} />
          <Route path="/capabilities/quote-readiness" element={<QuoteReadiness />} />
          <Route path="/capabilities/review-confidence" element={<ReviewConfidence />} />

          {/* Who It's For */}
          <Route path="/who-its-for/fabricators" element={<Fabricators />} />
          {/* <Route path="/who-its-for/detailers" element={<Detailers />} /> */}
          <Route path="/who-its-for/estimators" element={<Estimators />} />

          {/* Platform */}
          <Route path="/platform/how-it-works" element={<HowItWorksPage />} />
          <Route path="/platform/aiir-fusion" element={<AIIRFusion />} />
          <Route path="/platform/faq" element={<FAQPage />} />

          {/* Company */}
          <Route path="/company/about" element={<About />} />
          <Route path="/company/news" element={<News />} />
          <Route path="/company/blogs" element={<Blogs />} />
          <Route path="/company/blogs/:slug" element={<BlogPost />} />

          {/* Pricing */}
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

           <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
