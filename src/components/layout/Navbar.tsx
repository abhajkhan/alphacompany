"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/utils/cn";
import { Container } from "./Container";
import { Button } from "@/components/ui/Button";
import { NAVIGATION_SPEC } from "@/constants/tokens";
import type { NavItem } from "@/types";

// ---------------------------------------------------------------------------
// Navigation items
// ---------------------------------------------------------------------------

const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Map hrefs to human-readable page labels
const PAGE_LABELS: Record<string, string> = {
  "/services": "Services",
  "/products": "Products",
  "/case-studies": "Case Studies",
  "/about": "About",
  "/contact": "Contact",
  "/insights": "Insights",
  "/careers": "Careers",
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Service",
};

// ---------------------------------------------------------------------------
// Navbar
// ---------------------------------------------------------------------------

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Detect prefers-reduced-motion
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Lock body scroll when mobile menu is open
  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const { triggerStart, triggerEnd } = NAVIGATION_SPEC.scroll;

  const bgAlpha = useTransform(scrollY, [triggerStart, triggerEnd], [0, 0.88]);
  const blurPx = useTransform(scrollY, [triggerStart, triggerEnd], [0, 18]);
  const borderAlpha = useTransform(scrollY, [triggerStart, triggerEnd], [0, 0.08]);
  const logoScale = useTransform(scrollY, [triggerStart, triggerEnd], [1, 0.94]);
  const shadowAlpha = useTransform(scrollY, [triggerStart, triggerEnd], [0, 0.22]);

  // Current page label (non-home pages)
  const currentPageLabel = !isHome
    ? PAGE_LABELS[pathname] ??
      pathname
        .split("/")
        .filter(Boolean)
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(" / ")
    : null;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40">
        <NavbarInner
          prefersReducedMotion={prefersReducedMotion}
          bgAlpha={bgAlpha}
          blurPx={blurPx}
          borderAlpha={borderAlpha}
          logoScale={logoScale}
          shadowAlpha={shadowAlpha}
          mobileOpen={mobileOpen}
          currentPageLabel={currentPageLabel}
          onMobileToggle={() => setMobileOpen((o) => !o)}
        />
      </header>

      {/* Mobile full-screen overlay */}
      {mobileOpen && (
        <MobileMenu
          items={NAV_ITEMS}
          prefersReducedMotion={prefersReducedMotion}
          onClose={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// NavbarInner
// ---------------------------------------------------------------------------

interface NavbarInnerProps {
  prefersReducedMotion: boolean;
  bgAlpha: MotionValue<number>;
  blurPx: MotionValue<number>;
  borderAlpha: MotionValue<number>;
  logoScale: MotionValue<number>;
  shadowAlpha: MotionValue<number>;
  mobileOpen: boolean;
  currentPageLabel: string | null;
  onMobileToggle: () => void;
}

function NavbarInner({
  prefersReducedMotion,
  bgAlpha,
  blurPx,
  borderAlpha,
  logoScale,
  shadowAlpha,
  mobileOpen,
  currentPageLabel,
  onMobileToggle,
}: NavbarInnerProps) {
  const background = useMotionTemplate`rgba(5, 5, 5, ${bgAlpha})`;
  const backdropFilter = useMotionTemplate`blur(${blurPx}px)`;
  const borderBottomColor = useMotionTemplate`rgba(255, 255, 255, ${borderAlpha})`;
  const boxShadow = useMotionTemplate`0 8px 32px rgba(0, 0, 0, ${shadowAlpha})`;

  const motionStyle = prefersReducedMotion
    ? {}
    : { background, backdropFilter, borderBottomColor, boxShadow };

  return (
    <motion.div
      className="border-b border-transparent"
      style={motionStyle}
      transition={
        prefersReducedMotion ? { duration: 0 } : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
      }
    >
      <Container>
        <div className="relative h-20 flex items-center justify-between gap-8">
          {/* Logo + optional page breadcrumb */}
          <motion.div
            style={prefersReducedMotion ? {} : { scale: logoScale }}
            className="origin-left flex items-center gap-3"
          >
            <Link
              href="/"
              aria-label="Alpha Company — Home"
              className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
            >
              {/* White version of logo for dark background */}
              <Image
                src="/logo-white.png"
                alt="Alpha Company"
                width={120}
                height={40}
                className="h-9 w-auto object-contain"
                priority
              />
            </Link>

            {/* Page indicator on non-home pages */}
            {currentPageLabel && (
              <motion.div
                className="hidden sm:flex items-center gap-1.5 text-sm text-[#8d8d8d] font-sans"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <ChevronRight size={14} className="text-[#444]" />
                <span className="text-[#c7c7c7] font-medium">{currentPageLabel}</span>
              </motion.div>
            )}
          </motion.div>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/contact" tabIndex={-1}>
              <Button variant="primary" size="sm" showArrow>
                Start a Project
              </Button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={onMobileToggle}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2 text-[#8d8d8d] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
          >
            {mobileOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Desktop nav link with active indicator
// ---------------------------------------------------------------------------

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

  return (
    <Link
      href={item.href}
      className={cn(
        "relative text-sm font-medium font-sans transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded py-1",
        isActive ? "text-white" : "text-[#8d8d8d] hover:text-[#60A5FA]",
      )}
    >
      {item.label}
      {/* Active underline dot */}
      {isActive && (
        <motion.span
          layoutId="nav-active"
          className="absolute -bottom-[2px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#3B82F6]"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Mobile full-screen menu
// ---------------------------------------------------------------------------

function MobileMenu({
  items,
  prefersReducedMotion,
  onClose,
}: {
  items: NavItem[];
  prefersReducedMotion: boolean;
  onClose: () => void;
}) {
  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-30 flex flex-col bg-[#050505] lg:hidden"
      initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
    >
      {/* Logo area spacer */}
      <div className="h-20" aria-hidden="true" />

      {/* Blue line accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent mx-6" />

      <nav
        className="flex-1 flex flex-col justify-center px-6 gap-2"
        aria-label="Mobile navigation"
      >
        {items.map((item, i) => (
          <motion.div
            key={item.href}
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { delay: i * 0.07, duration: 0.35, ease: [0.16, 1, 0.3, 1] }
            }
          >
            <Link
              href={item.href}
              onClick={onClose}
              className="flex items-center justify-between py-3 text-2xl font-semibold text-white hover:text-[#3B82F6] transition-colors font-sans focus:outline-none group border-b border-[#1a1a1a]"
            >
              {item.label}
              <ChevronRight
                size={20}
                className="text-[#333] group-hover:text-[#3B82F6] transition-colors"
              />
            </Link>
          </motion.div>
        ))}

        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { delay: items.length * 0.07, duration: 0.3 }
          }
          className="mt-8"
        >
          <Link href="/contact" onClick={onClose}>
            <Button variant="primary" size="lg" showArrow className="w-full justify-center">
              Start a Project
            </Button>
          </Link>
        </motion.div>
      </nav>
    </motion.div>
  );
}
