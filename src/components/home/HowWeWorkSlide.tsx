"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/layout/Container";

// ---------------------------------------------------------------------------
// HowWeWorkSlide — Slide 2
// Plain language explanation of the Alpha Company process.
// No jargon. Illustrated with custom SVG icons.
// ---------------------------------------------------------------------------

const STEPS = [
  {
    id: "listen",
    number: "01",
    title: "We Listen to You",
    body: "Tell us your idea — big or small. We take time to understand what you need, who your users are, and what success looks like for you. No technical knowledge required.",
    icon: <ListenIcon />,
    color: "#3B82F6",
  },
  {
    id: "prototype",
    number: "02",
    title: "We Show You First",
    body: "Before building anything, we create a visual preview of your app — so you can see exactly how it will look and feel. You approve it. Changes are easy at this stage.",
    icon: <PrototypeIcon />,
    color: "#6366F1",
  },
  {
    id: "build",
    number: "03",
    title: "We Build It Right",
    body: "Once you're happy, we build your product using the best tools in the industry. For smaller apps, you get the full product. For larger ones, we deliver it in stages — so you can start using it sooner.",
    icon: <BuildIcon />,
    color: "#0EA5E9",
  },
  {
    id: "deliver",
    number: "04",
    title: "You Launch, We Support",
    body: "Your app goes live, and we're still here. We make sure everything runs smoothly and help you grow from there. It's a partnership, not a one-time job.",
    icon: <LaunchIcon />,
    color: "#3B82F6",
  },
] as const;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function HowWeWorkSlide() {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="how-we-work"
      ref={ref}
      aria-label="How we work"
      className="relative py-28 lg:py-36 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Subtle blue top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent" />

      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.04) 0%, transparent 65%)",
        }}
      />

      <Container className="relative z-10 flex flex-col gap-20">
        {/* Section header */}
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono text-[#3B82F6] uppercase tracking-[0.25em] w-fit px-3 py-1.5 rounded-full border border-[#3B82F6]/25 bg-[#3B82F6]/08">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
            How It Works
          </span>
          <h2 className="font-sans font-bold text-white leading-[108%] text-[clamp(2rem,5vw,3.75rem)] tracking-tight">
            Your Idea.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Our Craft.
            </span>
          </h2>
          <p className="text-lg text-[#c7c7c7] font-sans leading-relaxed">
            We make building an app simple and stress-free. Here's exactly what
            working with us looks like — from your first message to your product
            going live.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {STEPS.map((step, i) => (
            <StepCard key={step.id} step={step} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-6 p-6 lg:p-8 rounded-2xl border border-[#2a2a2a] bg-[#0d0d0d]"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex-1">
            <p className="font-sans font-semibold text-white text-lg">
              We work with the{" "}
              <span className="text-[#3B82F6]">best tools available</span> —
              so your product is fast, reliable, and built to last.
            </p>
            <p className="text-sm text-[#8d8d8d] mt-1 font-sans">
              You don't need to know what that means — you just need to know it's
              in safe hands.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {/* Tech dots — simple visual indicator */}
            {["Mobile", "Web", "Cloud"].map((t) => (
              <div
                key={t}
                className="px-3 py-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/08 text-[11px] font-mono text-[#3B82F6] whitespace-nowrap"
              >
                {t}
              </div>
            ))}
          </div>
        </motion.div>
      </Container>

      {/* Subtle bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/20 to-transparent" />
    </section>
  );
}

// ---------------------------------------------------------------------------
// Step card
// ---------------------------------------------------------------------------

function StepCard({
  step,
  index,
  inView,
}: {
  step: (typeof STEPS)[number];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      className="group relative flex flex-col gap-5 p-6 lg:p-8 rounded-2xl border border-[#1f1f1f] bg-[#0d0d0d] overflow-hidden transition-colors hover:border-[#3B82F6]/30"
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: 0.1 + index * 0.12,
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, ${step.color}08 0%, transparent 60%)`,
        }}
      />

      {/* Top row: number + icon */}
      <div className="flex items-center justify-between">
        <span
          className="text-4xl font-black font-sans leading-none"
          style={{ color: `${step.color}20` }}
        >
          {step.number}
        </span>
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: `${step.color}12`,
            border: `1px solid ${step.color}30`,
          }}
        >
          {step.icon}
        </div>
      </div>

      {/* Text */}
      <div className="flex flex-col gap-2">
        <h3 className="font-sans font-bold text-white text-xl leading-tight">
          {step.title}
        </h3>
        <p className="text-[#8d8d8d] font-sans text-sm leading-relaxed">
          {step.body}
        </p>
      </div>

      {/* Connecting line (decorative) */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ background: `linear-gradient(90deg, ${step.color}, transparent)` }}
      />
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Step icons (inline SVG)
// ---------------------------------------------------------------------------

function ListenIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="8" cy="11" r="4" stroke="#3B82F6" strokeWidth="1.5" />
      <path d="M12 11a4 4 0 0 1 4-4v8a4 4 0 0 1-4-4Z" stroke="#3B82F6" strokeWidth="1.5" />
      <path d="M16 7v8" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 11H2M20 11h-2" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function PrototypeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="12" height="14" rx="2" stroke="#6366F1" strokeWidth="1.5" />
      <path d="M7 8h4M7 11h4M7 14h2" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="17" cy="6" r="2.5" stroke="#6366F1" strokeWidth="1.5" />
      <circle cx="17" cy="16" r="2.5" stroke="#6366F1" strokeWidth="1.5" />
      <path d="M14.5 6.5 10 9M14.5 15.5 10 13" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function BuildIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="2" y="6" width="18" height="12" rx="2" stroke="#0EA5E9" strokeWidth="1.5" />
      <path d="M2 10h18" stroke="#0EA5E9" strokeWidth="1.5" />
      <circle cx="5" cy="8" r="0.75" fill="#0EA5E9" />
      <circle cx="8" cy="8" r="0.75" fill="#0EA5E9" />
      <path d="M6 14l2-2 2 2 4-4" stroke="#0EA5E9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 2l2 4M18 2l-2 4" stroke="#0EA5E9" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LaunchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M11 2C11 2 16 6 16 12H6C6 6 11 2 11 2Z" stroke="#3B82F6" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M6 12v2a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2" stroke="#3B82F6" strokeWidth="1.5" />
      <circle cx="11" cy="9" r="1.5" stroke="#3B82F6" strokeWidth="1.5" />
      <path d="M8 20h6M11 16v4" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
