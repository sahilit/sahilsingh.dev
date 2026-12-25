"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Section } from "../components/Section";

const testimonials = [
  {
    name: "Sagar Behara",
    image: "/testimonials/sagar-behara.jpg",
    role: "Colleague at CryptoControl",
    quote: "Sahil is wonderful to work with and has exceptional expertise in React, Node, Javascript. He consistently demonstrated a solid work ethic at CryptoControl plus a dedication to success. His ability in frontend helped our team to come up with more efficient solutions and develop different projects. His contributions were really valuable to the community and would love to work together again.",
    url: "https://www.linkedin.com/in/sahilsingh27/details/recommendations",
  },
  {
    name: "Vaishali Kapadia",
    image: "/testimonials/vaishali-kapadia.jpg",
    role: "Lead Content Developer at Efurtherance",
    quote: "Sahil is responsible, intelligent and has a very positive attitude towards work. He is a quick learner! His attention to detail is impressive. Sahil is wonderful to work with, He is an Asset. I highly recommend him.",
    url: "https://www.linkedin.com/in/sahilsingh27/details/recommendations",
  },
  {
    name: "Milind Satam",
    image: "/testimonials/milind-satam.jpg",
    role: "Former manager at Efurtherance",
    quote: "Sahil has a great attitude towards work. His grasping power is amazing. I remember he joined as a fresher and we had to train him. But it didn’t take much time for Sahil to learn everything and become one of the brightest developer in my team. Along with programming, he is also good at Communication. I've been very fortunate to have Sahil on my team, and will strongly recommend him! He would be an asset to any organisation!",
    url: "https://www.linkedin.com/in/sahilsingh27/details/recommendations",
  },
] as const;

export const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);
  const person = testimonials[testimonials.length - 1 - index];

  return (
    <Section
      id="testimonials"
      title="Testimonials"
      eyebrow="What colleagues say"
      className="py-12 text-neutral-200 sm:py-20 lg:py-24"
      contentClassName="space-y-10 lg:space-y-16"
    >
      <div role="region" aria-roledescription="carousel" aria-label="LinkedIn recommendations" className="grid items-start gap-6 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10 lg:gap-12">
        <div aria-live="polite" aria-atomic="true">
          <div className="flex size-[140px] items-center justify-center rounded-2xl border border-white/10 bg-neutral-900">
            <Image src={person.image} alt="" width={120} height={120} className="size-[120px] rounded-xl object-cover" />
          </div>
          <p className="mt-4 text-lg text-neutral-300">{person.name}</p>
          <p className="mt-1 text-sm text-neutral-400">{person.role}</p>
        </div>
        <div>
          {/* <span aria-hidden="true" className="block h-14 text-[80px] leading-none text-brand">“</span> */}
          <blockquote aria-live="polite" aria-atomic="true" className="mt-4 line-clamp-6 min-h-[9.75em] text-lg font-normal leading-relaxed text-neutral-100 sm:text-xl lg:text-2xl">{person.quote}</blockquote>
          <a href={person.url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-brand hover:underline focus-visible:outline-2 focus-visible:outline-brand">View on LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          <div className="mt-6 flex gap-3">
            <button type="button" aria-label="Previous testimonial" disabled={index === 0} onClick={() => setIndex(index - 1)} className="flex size-11 items-center justify-center rounded-full border border-white/20 text-brand hover:border-brand focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-30"><ArrowLeft size={20} aria-hidden="true" /></button>
            <button type="button" aria-label="Next testimonial" disabled={index === testimonials.length - 1} onClick={() => setIndex(index + 1)} className="flex size-11 items-center justify-center rounded-full border border-white/20 text-brand hover:border-brand focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-30"><ArrowRight size={20} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </Section>
  );
};
