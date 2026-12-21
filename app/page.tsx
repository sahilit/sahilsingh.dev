"use client";

import { Header } from "./components/Header";
import { HeroSection } from "./contents/HeroSection";
import { About } from "./contents/About";
import { WorkExperience } from "./contents/WorkExperience";
import { Footer } from "./components/Footer";

import { useThemeStore } from "./store/theme";

export default function Home() {
  const isDark = useThemeStore((state) => state.isDark)

  return (
    <div 
      className="min-h-screen text-foreground transition-colors"
      style={{
        backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
        color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
      }}
    > 
      <Header />
      <main>
        <HeroSection />
        <About />
        <WorkExperience />
      </main>
      <Footer />
      <div className="h-screen"/>
    </div>
  );
}
