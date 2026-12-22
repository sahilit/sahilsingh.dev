"use client";

import { useLayoutEffect, useRef } from "react";
import { BlurText } from "../components/BlurText";

export const IntroSection = ({
  introComplete,
  onIntroComplete,
}: {
  introComplete: boolean;
  onIntroComplete: () => void;
}) => {
  const nameRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const name = nameRef.current;
    const first = document.getElementById("intro-target-first");
    const last = document.getElementById("intro-target-last");
    if (!name || !first || !last || introComplete) return;

    const words = Array.from(name.querySelectorAll<HTMLElement>("[data-intro-word]"));
    const targets = [first, last];
    if (window.location.hash || window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !first.animate || window.scrollY > 0) {
      onIntroComplete();
      return;
    }

    let active = true;
    let timer: number | undefined;
    const animations: Animation[] = [];
    const duration = 1300;
    let generation = 0;

    const watchLanding = () => {
      const currentGeneration = ++generation;
      Promise.all(animations.map(animation => animation.finished))
        .then(() => {
          if (active && currentGeneration === generation) onIntroComplete();
        })
        .catch(() => {});
    };

    const fromRect = (from: DOMRect, to: DOMRect) =>
      `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;

    const start = () => {
      if (!active) return;
      const sourceRects = words.map(word => word.getBoundingClientRect());
      const targetRects = targets.map(target => target.getBoundingClientRect());
      targets.forEach((target, index) => {
        target.style.visibility = "visible";
        animations.push(target.animate(
          [{ transform: fromRect(sourceRects[index], targetRects[index]) }, { transform: "none" }],
          { duration, easing: "cubic-bezier(0.65, 0, 0.2, 1)", fill: "both" },
        ));
      });
      name.style.opacity = "0";
      watchLanding();
    };

    const resize = () => {
      if (!animations.length) return;
      ++generation;
      animations.forEach((animation, index) => {
        if (animation.playState === "finished") return;
        const target = targets[index];
        const current = target.getBoundingClientRect();
        const elapsed = Number(animation.currentTime ?? 0);
        const effect = animation.effect as KeyframeEffect;
        const currentDuration = Number(effect.getTiming().duration);
        animation.currentTime = currentDuration;
        const destination = target.getBoundingClientRect();
        effect.setKeyframes([
          { transform: fromRect(current, destination) },
          { transform: "none" },
        ]);
        effect.updateTiming({ duration: Math.max(1, currentDuration - elapsed) });
        animation.currentTime = 0;
      });
      watchLanding();
    };

    document.fonts.ready.then(() => {
      if (!active) return;
      timer = window.setTimeout(start, 1100);
      window.addEventListener("resize", resize);
    });

    return () => {
      active = false;
      window.clearTimeout(timer);
      window.removeEventListener("resize", resize);
      animations.forEach(animation => animation.cancel());
      targets.forEach(target => { target.style.visibility = ""; });
      name.style.opacity = "";
    };
  }, [introComplete, onIntroComplete]);

  return (
    <div className={introComplete ? "hidden" : "pointer-events-none relative z-[60] flex min-h-screen items-center justify-center"}>
      <h1
        ref={nameRef}
        aria-label="Sahil Singh"
        className="flex flex-col items-center gap-1 font-mono font-bold text-brand whitespace-nowrap"
      >
        <span data-intro-word className="text-[min(20vw,30svh)] leading-none tracking-[-0.05em]">
          <BlurText as="span" text="SAHIL" animateBy="chars" className="block" />
        </span>
        <span data-intro-word className="text-[min(20vw,30svh)] leading-none tracking-[-0.05em]">
          <BlurText as="span" text="SINGH" animateBy="chars" className="block" />
        </span>
      </h1>
    </div>
  );
};
