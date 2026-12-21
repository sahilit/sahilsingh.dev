import { BlurText } from "../components/BlurText";
import { ChevronDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="relative text-center">
        {/* Centered Main Name - Always Perfectly Centered */}
        <BlurText
          text="SAHIL"
          animateBy="chars"
          delay={0.05}
          className="mb-5 font-[monospace] text-[100px] sm:text-[140px] md:text-[180px] lg:text-[210px] text-brand font-bold leading-[0.75] tracking-tighter uppercase justify-center whitespace-nowrap"  
        />
        <BlurText
          text="SINGH"
          animateBy="chars"
          delay={0.05}
          className="font-[monospace] text-[100px] sm:text-[140px] md:text-[180px] lg:text-[210px] text-brand font-bold leading-[0.75] tracking-tighter uppercase justify-center whitespace-nowrap"  
        />
      </div>
      
      {/* Tagline - Proper Distance Below Hero */}
      <div className="absolute bottom-16 sm:bottom-20 md:bottom-24 lg:bottom-26 xl:bottom-28 w-full px-6">
        <BlurText
          text="Designing human experiences in code."
          delay={0.1}
          animateBy="words"
          className="text-[15px] sm:text-[18px] md:text-[20px] lg:text-[22px] text-center transition-colors duration-300 text-neutral-500 hover:text-black dark:hover:text-white"
        />
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        className="absolute bottom-6 md:bottom-10"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-5 h-5 md:w-8 md:h-8 text-neutral-500 hover:text-black dark:hover:text-white transition-colors duration-300" />
      </button>
    </div>
  )   
}