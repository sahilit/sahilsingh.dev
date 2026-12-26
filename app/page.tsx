"use client";

import { useCallback, useEffect, useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./contents/HeroSection";
import { IntroSection } from "./contents/IntroSection";
import { AboutSection } from "./contents/AboutSection";
import { ProjectsSection } from "./contents/ProjectsSection";
import { WorkExperience } from "./contents/WorkExperience";
import { CredentialsSection, SkillsSection } from "./contents/CredentialsSection";
import { TestimonialsSection } from "./contents/TestimonialsSection";
import { ContactSection } from "./contents/ContactSection";
import { Footer } from "./components/Footer";
import { profileLinks } from "./constants/profile";
import { siteUrl } from "./constants/site";
import { Analytics } from "@vercel/analytics/next"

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
      <Analytics />
      <Header introComplete={introComplete} />
      <main id="main-content" tabIndex={-1}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Sahil Singh",
          jobTitle: "Senior Frontend Engineer",
          url: siteUrl,
          image: `${siteUrl}/sahil-profile.png`,
          sameAs: Object.values(profileLinks),
        }).replace(/</g, "\\u003c") }} />
        <noscript><style>{".intro-screen { display: none !important; }"}</style></noscript>
        <IntroSection introComplete={introComplete} onIntroComplete={completeIntro} />
        <div className={introComplete ? "page-reveal sm:pb-24" : "sm:pb-24"}>
          <HeroSection />
          <ProjectsSection />
          <WorkExperience />
          <SkillsSection />
          <AboutSection />
          <CredentialsSection />
          <TestimonialsSection />
          <ContactSection />
        </div>
      </main>
      {introComplete && <Footer />}
    </div>
  );
}
