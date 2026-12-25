"use client";

import { useThemeStore } from "../store/theme";
import { profileLinks } from "../constants/profile";
import { Mail } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import { LinkedInIcon } from "./LinkedInIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

const socials = [
  { name: "LinkedIn", url: profileLinks.linkedin },
  { name: "GitHub", url: profileLinks.github },
  { name: "WhatsApp", url: "https://wa.me/917709917336" },
];

const socialIcons = [
  <LinkedInIcon key="linkedin" />,
  <GitHubIcon key="github" />,
  <WhatsAppIcon key="whatsapp" />, 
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
          <Mail strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>
    </div>
  </footer>
  );
};
