import { Download } from "lucide-react";
import { resumeUrl } from "../constants/profile";

export const Header = ({ introComplete, homeHref = "#top" }: { introComplete: boolean; homeHref?: string }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/85 px-4 py-3 backdrop-blur-md sm:px-6 sm:py-4 min-[1380px]:bg-transparent min-[1380px]:backdrop-blur-none">
      <nav className="mx-auto flex max-w-screen-2xl items-center justify-between gap-3">
        <a
          href={homeHref}
          className="intro-nav-name inline-flex items-center gap-[0.3em] font-mono font-bold leading-none tracking-[-0.05em] text-brand whitespace-nowrap"
          style={{ pointerEvents: introComplete ? "auto" : "none" }}
          tabIndex={introComplete ? undefined : -1}
          aria-hidden={!introComplete}
        >
          <span id="intro-target-first" className={introComplete ? "block origin-top-left" : "invisible block origin-top-left"}>SAHIL</span>
          <span id="intro-target-last" className={introComplete ? "block origin-top-left" : "invisible block origin-top-left"}>SINGH</span>
        </a>

        <a
          href={resumeUrl}
          download
          aria-hidden={!introComplete}
          tabIndex={introComplete ? undefined : -1}
          className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-brand bg-transparent px-3 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:px-4 ${introComplete ? "visible" : "invisible"}`}
        >
          <Download size={16} aria-hidden="true" />
          <span className="sm:hidden">Resume</span><span className="hidden sm:inline">Download Resume</span>
        </a>
      </nav>
    </header>
  )
}
