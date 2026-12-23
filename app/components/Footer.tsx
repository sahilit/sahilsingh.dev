"use client";

import { useThemeStore } from "../store/theme";
import { profileLinks } from "../constants/profile";

const socials = [
  { name: "LinkedIn", url: profileLinks.linkedin },
  { name: "GitHub", url: profileLinks.github },
  { name: "Instagram", url: profileLinks.instagram },
];

const socialIcons = [
  <svg key="linkedin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M8 10v7M8 7v.1M12 17v-7m0 3a3 3 0 0 1 6 0v4" />
  </svg>,
  <svg key="github" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.3a2.9 2.9 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.8 11.8 0 0 0-6.2 0C6.3 2.9 5.3 3.2 5.3 3.2a4.4 4.4 0 0 0-.1 3.3 4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.8 5.7 5.5 6a2.9 2.9 0 0 0-.8 2.2v3.3" />
  </svg>,
  <svg key="instagram" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </svg>,
];

export const Footer = () => {
  const isDark = useThemeStore((state) => state.isDark);

  return (
  <footer
    className={`relative z-50 px-4 py-4 sm:fixed sm:bottom-0 sm:left-0 sm:right-0 sm:px-6 sm:backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none ${isDark ? "bg-black/85" : "bg-neutral-50/85"}`}
  >
    <div className="flex items-center max-w-screen-2xl mx-auto">
      <div className="flex items-center gap-1">
        {socials.map(({ name, url }, index) =>
          url ? (
            <a key={name} href={url} aria-label={name} target="_blank" rel="noopener noreferrer" className="flex size-11 items-center justify-center transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-brand [&>svg]:size-6">
              {socialIcons[index]}
            </a>
          ) : (
            <span key={name} role="img" aria-label={name} className="size-6 [&>svg]:size-full">
              {socialIcons[index]}
            </span>
          )
        )}
        <a href="mailto:sahilit27996@gmail.com" aria-label="Email sahilit27996@gmail.com" className="flex size-11 items-center justify-center transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-brand [&>svg]:size-6">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 19V5l9 7 9-7v14M3 5l9 7 9-7" />
          </svg>
        </a>
      </div>
    </div>
  </footer>
  );
};
