"use client";

import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { IntroAnimation } from "@/components/home/IntroAnimation";
import { HeroSlide } from "@/components/home/HeroSlide";
import { HowWeWorkSlide } from "@/components/home/HowWeWorkSlide";
import { CTASlide } from "@/components/home/CTASlide";

// ---------------------------------------------------------------------------
// Homepage — 3-slide structure
// ---------------------------------------------------------------------------

export default function Home() {
  const [showIntro, setShowIntro] = React.useState(false);
  const [introDone, setIntroDone] = React.useState(false);

  // Check sessionStorage on mount — only show intro once per session
  React.useEffect(() => {
    const seen = sessionStorage.getItem("alpha_intro_seen");
    if (!seen) {
      setShowIntro(true);
    } else {
      setIntroDone(true);
    }
  }, []);

  const handleIntroComplete = React.useCallback(() => {
    sessionStorage.setItem("alpha_intro_seen", "1");
    setShowIntro(false);
    setIntroDone(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      {/* Global Navbar */}
      <Navbar />

      {/* Intro animation overlay — plays once per session */}
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}

      {/* Main content (always rendered, visible after intro completes) */}
      <main
        className="flex-1"
        style={{
          // Prevent flash: hide content until intro done (but keep it in DOM)
          visibility: introDone ? "visible" : "hidden",
        }}
      >
        {/* Slide 1: Hero */}
        <HeroSlide />

        {/* Slide 2: How We Work */}
        <HowWeWorkSlide />

        {/* Slide 3: CTA / Contact */}
        <CTASlide />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
