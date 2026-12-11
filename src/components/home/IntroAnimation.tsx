"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";

// ---------------------------------------------------------------------------
// IntroAnimation
// Plays once per browser session (sessionStorage flag).
// Shows a phone frame assembling → app icons appearing → "LAUNCHING" →
// fade out, revealing the homepage beneath.
// ---------------------------------------------------------------------------

const SKIP_KEY = "alpha_intro_seen";

interface IntroAnimationProps {
  onComplete: () => void;
}

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = React.useState<
    "assembling" | "populating" | "launching" | "done"
  >("assembling");
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setPrefersReducedMotion(true);
      onComplete();
      return;
    }
  }, [onComplete]);

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(setTimeout(() => setPhase("populating"), 1000));
    timers.push(setTimeout(() => setPhase("launching"), 2400));
    timers.push(
      setTimeout(() => {
        setPhase("done");
        onComplete();
      }, 3800),
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#050505] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Background particle grid */}
          <GridBackground />

          {/* Blue glow behind phone */}
          <motion.div
            className="absolute w-[480px] h-[480px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(59,130,246,0.18) 0%, transparent 70%)",
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />

          {/* Phone frame */}
          <PhoneFrame phase={phase} />

          {/* Floating code snippets */}
          <FloatingCode phase={phase} />

          {/* Launch label */}
          <AnimatePresence>
            {phase === "launching" && (
              <motion.div
                className="absolute bottom-[12%] flex flex-col items-center gap-2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <span className="text-xs font-mono text-[#3B82F6] uppercase tracking-[0.35em]">
                  Launching
                </span>
                <LaunchDots />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---------------------------------------------------------------------------
// Grid background
// ---------------------------------------------------------------------------
function GridBackground() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
      style={{
        backgroundImage: `
          linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
      }}
    />
  );
}

// ---------------------------------------------------------------------------
// Phone frame that assembles
// ---------------------------------------------------------------------------
function PhoneFrame({ phase }: { phase: string }) {
  const APP_ICONS = [
    { color: "#3B82F6", label: "App", delay: 0 },
    { color: "#6366F1", label: "Web", delay: 0.08 },
    { color: "#0EA5E9", label: "Chat", delay: 0.16 },
    { color: "#3B82F6", label: "Pay", delay: 0.24 },
    { color: "#8B5CF6", label: "Map", delay: 0.32 },
    { color: "#3B82F6", label: "Cam", delay: 0.4 },
  ];

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 32, scale: 0.88 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Phone body */}
      <div
        className="relative w-[200px] h-[400px] rounded-[36px] border-2 border-[#2a2a2a] bg-[#111111]"
        style={{
          boxShadow:
            "0 0 0 1px rgba(59,130,246,0.15), 0 32px 64px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
        }}
      >
        {/* Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-[#1a1a1a] border border-[#2a2a2a]" />

        {/* Status bar */}
        <div className="absolute top-[36px] left-4 right-4 flex items-center justify-between">
          <div className="flex gap-1">
            {[6, 10, 14].map((h, i) => (
              <div
                key={i}
                className="w-1 rounded-sm bg-[#3B82F6]"
                style={{ height: h }}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-2 rounded-sm border border-[#444] bg-[#3B82F6]/60" />
          </div>
        </div>

        {/* Screen content */}
        <div className="absolute top-[68px] left-3 right-3 bottom-10 rounded-2xl bg-[#0a0a0a] overflow-hidden p-3 flex flex-col gap-3">
          {/* Top bar */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-[#3B82F6]/30 border border-[#3B82F6]/50" />
            <div className="h-2 rounded-full bg-[#2a2a2a] flex-1" />
          </div>

          {/* Hero card */}
          <motion.div
            className="h-[72px] rounded-xl bg-gradient-to-br from-[#1a2744] to-[#0d1a35] border border-[#3B82F6]/20 p-2 flex flex-col justify-between"
            initial={{ scaleY: 0.3, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
          >
            <div className="h-1.5 w-14 rounded-full bg-[#3B82F6]/60" />
            <div className="h-1 w-10 rounded-full bg-[#3B82F6]/30" />
            <div className="flex justify-end">
              <div className="w-12 h-5 rounded-md bg-[#3B82F6] flex items-center justify-center">
                <div className="w-6 h-1 rounded-full bg-white/80" />
              </div>
            </div>
          </motion.div>

          {/* App icon grid */}
          <div className="grid grid-cols-3 gap-2">
            {APP_ICONS.map((icon, i) => (
              <motion.div
                key={i}
                className="aspect-square rounded-xl flex items-center justify-center text-[8px] font-bold font-mono text-white/80"
                style={{
                  background: `${icon.color}22`,
                  border: `1px solid ${icon.color}44`,
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={
                  phase === "populating" || phase === "launching"
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.5 }
                }
                transition={{
                  delay: icon.delay,
                  duration: 0.35,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
              >
                <span style={{ color: icon.color }}>{icon.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Bottom bar items */}
          <div className="mt-auto flex gap-2">
            <div className="h-1 rounded-full bg-[#1f1f1f] flex-1" />
            <div className="h-1 rounded-full bg-[#1f1f1f] flex-1" />
            <div className="h-1 rounded-full bg-[#3B82F6]/40 flex-1" />
          </div>
        </div>

        {/* Home indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-[#444]" />

        {/* Launch pulse ring */}
        <AnimatePresence>
          {phase === "launching" && (
            <motion.div
              className="absolute inset-0 rounded-[36px] border-2 border-[#3B82F6]"
              initial={{ opacity: 0.8, scale: 1 }}
              animate={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Floating code/design artifacts around the phone
// ---------------------------------------------------------------------------
function FloatingCode({ phase }: { phase: string }) {
  const show = phase === "populating" || phase === "launching";

  const items = [
    {
      x: -180,
      y: -60,
      content: (
        <CodeCard label="component.tsx" color="#3B82F6" delay={0.1}>
          <span className="text-[#3B82F6]">{"<App />"}</span>
        </CodeCard>
      ),
    },
    {
      x: 155,
      y: -80,
      content: (
        <CodeCard label="api.ts" color="#6366F1" delay={0.2}>
          <span className="text-[#6366F1]">{"fetch('/v1')"}</span>
        </CodeCard>
      ),
    },
    {
      x: -185,
      y: 100,
      content: (
        <StatusCard
          label="Build"
          value="✓ Passed"
          color="#16a34a"
          delay={0.3}
        />
      ),
    },
    {
      x: 148,
      y: 90,
      content: (
        <StatusCard label="Deploy" value="→ Live" color="#3B82F6" delay={0.4} />
      ),
    },
  ];

  return (
    <>
      {items.map((item, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ x: item.x, y: item.y }}
          initial={{ opacity: 0, scale: 0.8, y: item.y + 12 }}
          animate={
            show
              ? { opacity: 1, scale: 1, y: item.y }
              : { opacity: 0, scale: 0.8, y: item.y + 12 }
          }
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {item.content}
        </motion.div>
      ))}
    </>
  );
}

function CodeCard({
  label,
  color,
  delay,
  children,
}: {
  label: string;
  color: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-lg border px-3 py-2 font-mono text-[10px] min-w-[120px]"
      style={{
        background: "#111",
        borderColor: `${color}33`,
        boxShadow: `0 4px 20px rgba(0,0,0,0.5)`,
      }}
    >
      <div className="text-[9px] mb-1" style={{ color: "#555" }}>
        {label}
      </div>
      <div>{children}</div>
    </div>
  );
}

function StatusCard({
  label,
  value,
  color,
  delay,
}: {
  label: string;
  value: string;
  color: string;
  delay: number;
}) {
  return (
    <div
      className="rounded-lg border px-3 py-2 min-w-[100px]"
      style={{
        background: "#111",
        borderColor: `${color}33`,
        boxShadow: `0 4px 20px rgba(0,0,0,0.5)`,
      }}
    >
      <div className="text-[9px] font-mono" style={{ color: "#555" }}>
        {label}
      </div>
      <div className="text-[11px] font-semibold font-mono" style={{ color }}>
        {value}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Animated dots for the launching phase
// ---------------------------------------------------------------------------
function LaunchDots() {
  return (
    <div className="flex gap-1.5">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
