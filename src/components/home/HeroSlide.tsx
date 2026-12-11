"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

// ---------------------------------------------------------------------------
// HeroSlide — full-screen hero (Slide 1)
// ---------------------------------------------------------------------------

export function HeroSlide() {
  return (
    <section
      id="hero"
      aria-label="Homepage hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#050505]"
    >
      {/* Background grid */}
      <HeroGrid />

      {/* Blue radial glow */}
      <div
        className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.09) 0%, transparent 60%)",
        }}
      />

      <Container className="relative z-10 pt-32 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <motion.div
            className="flex flex-col gap-8"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            {/* Eye-brow */}
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 text-xs font-mono text-[#3B82F6] uppercase tracking-[0.25em] px-3 py-1.5 rounded-full border border-[#3B82F6]/25 bg-[#3B82F6]/08">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse" aria-hidden="true" />
                Mobile &amp; Web App Studio
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-sans font-bold text-white leading-[103%] text-[clamp(3rem,6.5vw,5.5rem)] tracking-tight"
            >
              We Build&nbsp;
              <span
                className="relative inline-block"
                style={{
                  background: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Apps
              </span>
              <br />
              That&nbsp;
              <span className="relative">
                Ship.
                <motion.span
                  className="absolute -bottom-1 left-0 h-[3px] rounded-full bg-[#3B82F6]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.9, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: "left" }}
                />
              </span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-[#c7c7c7] font-sans leading-relaxed"
            >
              From your idea to a live product — we design and build beautiful
              mobile apps and web applications, tailored to your vision.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <Link href="/contact" tabIndex={-1}>
                <Button variant="primary" size="lg" showArrow>
                  Start a Project
                </Button>
              </Link>
              <Link href="/case-studies" tabIndex={-1}>
                <Button variant="secondary" size="lg">
                  See Our Work
                </Button>
              </Link>
            </motion.div>

            {/* Social proof micro-stats */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-6 pt-2 border-t border-[#2a2a2a]"
            >
              {[
                { n: "120+", label: "Apps Shipped" },
                { n: "40+", label: "Happy Clients" },
                { n: "5★", label: "Client Ratings" },
              ].map(({ n, label }) => (
                <div key={label} className="flex flex-col">
                  <span className="text-xl font-bold text-white font-sans">{n}</span>
                  <span className="text-xs text-[#8d8d8d] font-sans">{label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: illustration */}
          <motion.div
            className="hidden lg:flex justify-center items-center relative"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </Container>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        aria-hidden="true"
      >
        <span className="text-[10px] font-mono text-[#555] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-[#3B82F6]/60 to-transparent"
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Hero illustration — phone + browser side by side with floating elements
// ---------------------------------------------------------------------------

function HeroIllustration() {
  return (
    <div className="relative w-[420px] h-[460px]">
      {/* Rotating ring */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full border border-[#3B82F6]/12"
        animate={{ rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full border border-[#3B82F6]/08"
        animate={{ rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      />

      {/* Phone mockup */}
      <motion.div
        className="absolute left-6 top-10"
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <PhoneMockup />
      </motion.div>

      {/* Browser mockup */}
      <motion.div
        className="absolute right-0 bottom-10"
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <BrowserMockup />
      </motion.div>

      {/* Floating badge: "Live" */}
      <motion.div
        className="absolute top-8 right-16 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#111] border border-[#16a34a]/40 text-[11px] font-semibold font-mono text-[#16a34a]"
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse" />
        Live
      </motion.div>

      {/* Floating badge: "Design → Code" */}
      <motion.div
        className="absolute bottom-20 left-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#111] border border-[#3B82F6]/30 text-[10px] font-mono text-[#3B82F6]"
        animate={{ y: [3, -3, 3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        Design → Code
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Phone mockup (simplified)
// ---------------------------------------------------------------------------
function PhoneMockup() {
  return (
    <div
      className="w-[120px] h-[230px] rounded-[24px] border-2 border-[#2a2a2a] bg-[#111] flex flex-col overflow-hidden"
      style={{ boxShadow: "0 20px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(59,130,246,0.12)" }}
    >
      {/* Notch */}
      <div className="flex justify-center pt-2">
        <div className="w-12 h-3 rounded-full bg-[#1a1a1a]" />
      </div>
      {/* Screen */}
      <div className="flex-1 m-2 mt-1 rounded-xl bg-[#0a0a0a] p-2 flex flex-col gap-2">
        <div className="h-16 rounded-lg bg-gradient-to-br from-[#1a2744] to-[#0d1a35] border border-[#3B82F6]/20" />
        <div className="grid grid-cols-3 gap-1.5">
          {["#3B82F6", "#6366F1", "#0EA5E9", "#3B82F6", "#8B5CF6", "#3B82F6"].map((c, i) => (
            <div
              key={i}
              className="aspect-square rounded-lg"
              style={{ background: `${c}22`, border: `1px solid ${c}44` }}
            />
          ))}
        </div>
        <div className="flex gap-1 mt-auto">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-1 rounded-full bg-[#1f1f1f] flex-1" />
          ))}
        </div>
      </div>
      <div className="flex justify-center pb-2">
        <div className="w-10 h-1 rounded-full bg-[#333]" />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Browser mockup (simplified)
// ---------------------------------------------------------------------------
function BrowserMockup() {
  return (
    <div
      className="w-[180px] rounded-xl border border-[#2a2a2a] bg-[#111] overflow-hidden"
      style={{ boxShadow: "0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.1)" }}
    >
      {/* Chrome bar */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#1a1a1a] border-b border-[#2a2a2a]">
        {["#dc2626", "#f59e0b", "#16a34a"].map((c) => (
          <div key={c} className="w-2 h-2 rounded-full" style={{ background: c + "80" }} />
        ))}
        <div className="ml-2 flex-1 h-3 rounded-full bg-[#2a2a2a]" />
      </div>
      {/* Content */}
      <div className="p-3 flex flex-col gap-2">
        <div className="h-20 rounded-lg bg-gradient-to-br from-[#0d1a35] to-[#111] border border-[#3B82F6]/15" />
        <div className="h-2 rounded-full bg-[#1f1f1f] w-3/4" />
        <div className="h-2 rounded-full bg-[#1f1f1f] w-1/2" />
        <div className="h-6 rounded-lg bg-[#3B82F6]/20 border border-[#3B82F6]/30 mt-1" />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Shared: architectural grid background
// ---------------------------------------------------------------------------
function HeroGrid() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.025 }}
      aria-hidden="true"
    >
      <div
        className="w-full h-full"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
