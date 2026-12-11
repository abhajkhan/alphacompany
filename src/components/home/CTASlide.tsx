"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

// ---------------------------------------------------------------------------
// CTASlide — Slide 3: Contact invitation
// ---------------------------------------------------------------------------

export function CTASlide() {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      aria-label="Start a project"
      className="relative py-28 lg:py-40 bg-[#050505] overflow-hidden"
    >
      {/* Layered glows */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.14) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.08) 0%, transparent 60%)",
        }}
      />

      {/* Top decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent" />

      <Container className="relative z-10">
        <div className="mx-auto flex flex-col items-center text-center gap-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono text-[#3B82F6] uppercase tracking-[0.25em] px-3 py-1.5 rounded-full border border-[#3B82F6]/25 bg-[#3B82F6]/08">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse" aria-hidden="true" />
              Let's Work Together
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            className="font-sans font-bold text-white leading-[106%] text-[clamp(2.25rem,6vw,4.5rem)] tracking-tight"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            Have an Idea?{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Let's Build It.
            </span>
          </motion.h2>

          {/* Supporting text */}
          <motion.p
            className="text-lg text-[#c7c7c7] font-sans leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.16, duration: 0.65, ease: "easeOut" }}
          >
            Whether you're starting with just a rough idea, or you have detailed
            plans ready — reach out. We'd love to hear from you and explore how
            we can bring your vision to life.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.24, duration: 0.6, ease: "easeOut" }}
          >
            <Link href="/contact" tabIndex={-1}>
              <Button variant="primary" size="lg" showArrow>
                Start a Project
              </Button>
            </Link>
            <a
              href="mailto:hello@alphacompany.com"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl border border-[#2a2a2a] text-[#c7c7c7] hover:text-white hover:border-[#3B82F6]/40 transition-all duration-200 font-sans text-sm font-medium"
            >
              <Mail size={16} className="text-[#3B82F6]" />
              hello@alphacompany.com
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-[#1f1f1f] w-full"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            {[
              "Free initial consultation",
              "No lock-in contracts",
              "Prototype before you commit",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-[#8d8d8d] font-sans"
              >
                <span className="text-[#3B82F6] text-base leading-none">✓</span>
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
