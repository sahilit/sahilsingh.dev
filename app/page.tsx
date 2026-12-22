"use client";

import { useCallback, useEffect, useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./contents/HeroSection";
import { IntroSection } from "./contents/IntroSection";
import { AboutSection } from "./contents/AboutSection";
import { ProjectsSection } from "./contents/ProjectsSection";
import { WorkExperience } from "./contents/WorkExperience";
import { CredentialsSection } from "./contents/CredentialsSection";
import { TestimonialsSection } from "./contents/TestimonialsSection";
import { Footer } from "./components/Footer";

import { useThemeStore } from "./store/theme";

export default function Home() {
  const isDark = useThemeStore((state) => state.isDark)
  const [introComplete, setIntroComplete] = useState(false)
  const completeIntro = useCallback(() => setIntroComplete(true), [])

  useEffect(() => {
    if (!introComplete || !window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView();
  }, [introComplete]);

  return (
    <div
      id="top"
      className="site-dotted-background min-h-screen text-foreground"
      data-theme={isDark ? "dark" : "light"}
      style={{
        color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
      }}
    > 
      <Header introComplete={introComplete} />
      <main>
        <IntroSection introComplete={introComplete} onIntroComplete={completeIntro} />
        <div hidden={!introComplete} className={introComplete ? "page-reveal sm:pb-24" : undefined}>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <WorkExperience />
          <CredentialsSection />
          <TestimonialsSection />
        </div>
      </main>
      {introComplete && <Footer />}
    </div>
  );
}
