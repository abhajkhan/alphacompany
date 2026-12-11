"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
// Social icons — inline SVG (lucide-react v1 does not export Github/Linkedin/Twitter)
import { Container } from "./Container";

// ---------------------------------------------------------------------------
// Data — minimal links per the brief
// ---------------------------------------------------------------------------

const FOOTER_NAV = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact", href: "/contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: () => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.207 11.387.6.113.793-.26.793-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: () => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://twitter.com",
    icon: () => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

// Marquee items
const MARQUEE_ITEMS = [
  "Alpha Company",
  "·",
  "Mobile Apps",
  "·",
  "Web Apps",
  "·",
  "Build",
  "·",
  "Ship",
  "·",
  "Scale",
  "·",
  "Design",
  "·",
  "Prototype",
  "·",
  "Deliver",
  "·",
];

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative bg-[#050505] border-t border-[#1a1a1a] overflow-hidden"
      role="contentinfo"
    >
      {/* Floating orbs (decorative background motion) */}
      <FloatingOrbs />

      {/* Top marquee ribbon */}
      <div className="relative border-b border-[#1a1a1a] py-4 overflow-hidden">
        <Marquee items={MARQUEE_ITEMS} />
      </div>

      {/* Main footer content */}
      <Container className="relative z-10">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_auto] gap-12 lg:gap-24 items-start">
          {/* Brand column */}
          <div className="flex flex-col gap-6">
            {/* Logo */}
            <Link
              href="/"
              aria-label="Alpha Company — Home"
              className="inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded w-fit"
            >
              <Image
                src="/logo-white.png"
                alt="Alpha Company"
                width={130}
                height={44}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-[#8d8d8d] font-sans leading-relaxed">
              We build beautiful mobile apps and web applications — turning your
              ideas into products that people love to use.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#2a2a2a] text-[#555] hover:text-[#3B82F6] hover:border-[#3B82F6]/40 hover:bg-[#3B82F6]/08 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Nav links — horizontal on larger screens */}
          <div className="flex flex-col gap-6">
            <span className="text-[10px] font-mono text-[#444] uppercase tracking-[0.25em]">
              Navigate
            </span>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-3">
                {FOOTER_NAV.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-[#8d8d8d] hover:text-white transition-colors font-sans focus:outline-none focus-visible:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#444] font-sans">
            © {year} Alpha Company. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {LEGAL_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-xs text-[#444] hover:text-[#8d8d8d] transition-colors font-sans focus:outline-none focus-visible:underline"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Marquee ribbon
// ---------------------------------------------------------------------------

function Marquee({ items }: { items: string[] }) {
  // Double items so the loop is seamless
  const doubled = [...items, ...items];

  return (
    <div className="flex overflow-hidden" aria-hidden="true">
      <motion.div
        className="flex shrink-0 gap-6 pr-6 items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className={
              item === "·"
                ? "text-[#3B82F6] text-lg leading-none"
                : "text-xs font-mono uppercase tracking-[0.2em] text-[#333] whitespace-nowrap"
            }
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Floating orbs (CSS-animated background decorations)
// ---------------------------------------------------------------------------

function FloatingOrbs() {
  const orbs = [
    { size: 240, x: "10%", y: "20%", delay: 0, duration: 10 },
    { size: 160, x: "75%", y: "60%", delay: 2, duration: 14 },
    { size: 120, x: "50%", y: "80%", delay: 4, duration: 11 },
    { size: 100, x: "88%", y: "10%", delay: 1, duration: 13 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background:
              "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            y: [-12, 12, -12],
            x: [-8, 8, -8],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            delay: orb.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
