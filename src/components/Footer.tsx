import { Link } from "react-router-dom";
import logoImg from "@/assets/Header logo.png";

const footerLinks = {
  Product: [
    { label: "Home", to: "/" },
    { label: "Pricing", to: "/pricing" },
  ],
  Capabilities: [
    { label: "Visual Verification", to: "/capabilities/visual-verification" },
    { label: "Takeoff Acceleration", to: "/capabilities/takeoff-acceleration" },
    { label: "Scope Confidence", to: "/capabilities/scope-confidence" },
    { label: "Quote Readiness", to: "/capabilities/quote-readiness" },
    { label: "Review Confidence", to: "/capabilities/review-confidence" },
  ],
  // Solutions: [
  //   { label: "For Steel Fabricators", to: "/who-its-for/fabricators" },
  //   { label: "For Detailers", to: "/who-its-for/detailers" },
  //   { label: "For Estimators", to: "/who-its-for/estimators" },
  // ],
  Company: [
    { label: "About", to: "/company/about" },
    { label: "News", to: "/company/news" },
    { label: "Blogs", to: "/company/blogs" },
  ],
  Address: [
  {
    label:
      "136 Madison Avenue, 5th & 6th Floors, New York, New York, 10016, United States of America",
  },
  {
    label: "Email",
    value: "contact@vizeest.com",
    isEmail: true,
  },
],
};

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-primary opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src={logoImg} alt="VizeEst" className="h-7" />
            </Link>
            <p className="text-xs font-medium text-foreground mb-2">
              The world's first Unified Estimator Support platform for steel fabricators
            </p>
            {/* <p className="text-sm text-muted-foreground leading-relaxed">
              VizeEst brings drawings, 3D, and takeoff data together in one live workflow so estimators can review, audit, and finalize with more speed and confidence.
            </p> */}
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-foreground mb-4">{title}</h4>
              <ul className="space-y-3">
                                        {links.map((link) => (
                            <li key={link.label}>
                              {link.to ? (
                                <Link
                                  to={link.to}
                                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
                                >
                                  {link.label}
                                </Link>
                              ) : (
                               <span className="text-sm text-muted-foreground">
                                  {link.isEmail ? (
                                    <>
                                      <span className="font-medium text-foreground">
                                        {link.label} :{" "}
                                      </span>
                                      <a
                                        href={`mailto:${link.value}`}
                                        className="text-primary hover:underline"
                                      >
                                        {link.value}
                                      </a>
                                    </>
                                  ) : (
                                    link.label
                                  )}
                                </span>
                              )}
                            </li>
                          ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 VizeEst. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-xs text-muted-foreground hover:text-primary transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
