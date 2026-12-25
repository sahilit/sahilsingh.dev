import { ArrowUpRight, Download, Mail } from "lucide-react";
import { LinkedInIcon } from "../components/LinkedInIcon";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { Section } from "../components/Section";
import { profileLinks, resumeUrl } from "../constants/profile";

const contactLinkClass = "group flex min-h-16 items-center gap-4 border-b border-white/10 py-3 text-neutral-100 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";

export const ContactSection = () => (
  <Section id="contact" title="Contact" eyebrow="Let's connect" className="py-12 sm:py-20 lg:py-24">
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 text-neutral-100">
      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_0.9fr] md:gap-12 lg:p-10">
        <div className="flex flex-col items-start">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-brand">
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" /> Open to opportunities
          </span>
          <p className="mt-5 max-w-md text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
            Have a role or project in mind?
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300">
            I&apos;m open to senior and staff-level frontend and mobile engineering opportunities. I&apos;d love to hear from you.
          </p>
          <a href={resumeUrl} download className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
            <Download size={17} aria-hidden="true" /> Download resume
          </a>
        </div>
        <div>
          <a href="mailto:sahilit27996@gmail.com" className={contactLinkClass}>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><Mail size={19} strokeWidth={1.8} aria-hidden="true" /></span>
            <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">Email</span><span className="block break-all text-sm text-neutral-400">sahilit27996@gmail.com</span></span>
            <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-neutral-400 group-hover:text-brand" />
          </a>
          <a href="https://wa.me/917709917336" target="_blank" rel="noopener noreferrer" className={contactLinkClass}>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><WhatsAppIcon className="size-[19px]" /></span>
            <span className="flex-1"><span className="block text-sm font-semibold">WhatsApp</span><span className="block text-sm text-neutral-400">Send me a message</span></span>
            <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-neutral-400 group-hover:text-brand" />
          </a>
          <a href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer" className={contactLinkClass}>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><LinkedInIcon className="size-[19px]" /></span>
            <span className="flex-1"><span className="block text-sm font-semibold">LinkedIn</span><span className="block text-sm text-neutral-400">Connect with me</span></span>
            <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-neutral-400 group-hover:text-brand" />
          </a>
        </div>
      </div>
    </div>
  </Section>
);
