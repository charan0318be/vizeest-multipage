import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import logoImg from "@/assets/Header logo.png";
import { Menu, X, ChevronDown } from "lucide-react";
import { ArrowRight } from "lucide-react";

interface DropdownItem {
  label: string;
  to: string;
}

interface NavItem {
  label: string;
  to?: string;
  children?: DropdownItem[];
}

const navItems: NavItem[] = [
  {
    label: "Capabilities",
    children: [
      { label: "Visual Verification", to: "/capabilities/visual-verification" },
      { label: "Takeoff Acceleration", to: "/capabilities/takeoff-acceleration" },
      { label: "Scope Confidence", to: "/capabilities/scope-confidence" },
      { label: "Quote Readiness", to: "/capabilities/quote-readiness" },
      { label: "Review Confidence", to: "/capabilities/review-confidence" },
    ],
  },
  {
    label: "Who It's For",
    children: [
      { label: "For Steel Fabricators", to: "/who-its-for/fabricators" },
      // { label: "For Detailers", to: "/who-its-for/detailers" },
      { label: "For Estimators", to: "/who-its-for/estimators" },
    ],
  },
  {
    label: "Platform",
    children: [
      { label: "How It Works", to: "/platform/how-it-works" },
      { label: "AIIR Fusion Power", to: "/platform/aiir-fusion" },
      { label: "FAQ", to: "/platform/faq" },
    ],
  },
  {
    label: "Company",
    children: [
      { label: "About", to: "/company/about" },
      { label: "News", to: "/company/news" },
      { label: "Blogs", to: "/company/blogs" },
    ],
  },
  {
    label: "Pricing",
    to: "/pricing",
  },
  {
    label: "Contact Us",
    to: "/contact",
  },
];

function DesktopDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const location = useLocation();

  const isActive = item.children?.some((c) => location.pathname === c.to) ||
    location.pathname === item.to;

  const handleEnter = () => {
    clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  if (!item.children) {
    return (
      <Link
        to={item.to!}
        className={cn(
          "relative px-4 py-2 text-sm font-medium transition-colors duration-300",
          "after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-gradient-primary after:transition-all after:duration-300",
          isActive
            ? "text-foreground after:w-6"
            : "text-muted-foreground hover:text-foreground after:w-0 hover:after:w-6"
        )}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <button
        className={cn(
          "relative px-4 py-2 text-sm font-medium transition-colors duration-300 flex items-center gap-1",
          "after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-gradient-primary after:transition-all after:duration-300",
          isActive
            ? "text-foreground after:w-6"
            : "text-muted-foreground hover:text-foreground after:w-0 hover:after:w-6"
        )}
      >
        {item.label}
        <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 py-2 min-w-[220px] rounded-xl animate-fade-in z-50 bg-card border border-border shadow-xl shadow-black/30">
          {item.children.map((child) => (
            <Link
              key={child.to}
              to={child.to}
              onClick={() => setOpen(false)}
              className={cn(
                "block px-5 py-2.5 text-sm transition-colors duration-200",
                location.pathname === child.to
                  ? "text-primary bg-primary/5"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              )}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [location.pathname]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img src={logoImg} alt="VizeEst" className="h-7 transition-transform duration-300 group-hover:scale-105" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <DesktopDropdown key={item.label} item={item} />
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-border hover:bg-muted"
              onClick={() => window.open("https://portal.vizeest.com/", "_blank")}
            >
              Book Demo
            </Button>
            <Button
              size="sm"
              className="bg-gradient-primary text-primary-foreground hover:opacity-90"
              onClick={() => window.open("https://portal.vizeest.com/", "_blank")}
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>


          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-foreground p-2"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-strong border-t border-border animate-fade-in max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <button
                    onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors duration-200"
                  >
                    {item.label}
                    <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", mobileExpanded === item.label && "rotate-180")} />
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="pl-4 space-y-1 animate-fade-in">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className={cn(
                            "block px-4 py-2.5 rounded-lg text-sm transition-colors duration-200",
                            location.pathname === child.to
                              ? "bg-muted text-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.to!}
                  className={cn(
                    "block px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200",
                    location.pathname === item.to
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="pt-4 mt-4 border-t border-border space-y-2">
              <Button
                variant="outline"
                className="w-full justify-center"
                onClick={() => window.open("https://portal.vizeest.com/", "_blank")}
              >
                Book Demo
              </Button>
              <Button
                className="w-full justify-center bg-gradient-primary text-primary-foreground hover:opacity-90"
                onClick={() => window.open("https://portal.vizeest.com/", "_blank")}
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
