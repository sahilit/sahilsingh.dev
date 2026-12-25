import { ArrowRightIcon } from "lucide-react"
import classNames from "classnames"
import Image from "next/image"

import { profileLinks } from "../constants/profile"
import { Section } from "../components/Section"

const results = [
  { value: '5× productivity', label: 'with AI workflows at Circle' },
  { value: '4 apps in 6 months', label: 'Founding engineer, led a team of 3' },
  { value: '92% → 99%+', label: 'transaction success at Leap Wallet' },
]

export const HeroSection = () => {
  const connectAction = { label: "Let's connect", href: profileLinks.linkedin }
  const focusRing = 'focus-visible:ring-ring/60 focus-visible:border-ring outline-none focus-visible:ring-[3px]'

  return (
    <Section
      className='flex items-center pt-20 pb-10 sm:min-h-screen sm:pb-24'
      contentClassName='space-y-0 py-6 sm:space-y-12 sm:py-10'
    >
      <div className='space-y-6'>
        <span className='bg-card text-primary border-border inline-flex h-6.5 w-fit items-center gap-1 rounded-full border px-2 text-xs font-medium'>
          <span className='relative inline-flex size-1.5' aria-hidden='true'>
            <span className='bg-green-500/80 absolute -inset-0.5 rounded-full opacity-75 motion-safe:animate-[ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite]' />
            <span className='bg-green-500 relative inline-flex size-1.5 rounded-full' />
          </span>
          Available for new opportunities
        </span>

        <div className='grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_18rem] sm:items-center sm:gap-x-8 sm:gap-y-6 lg:grid-cols-[minmax(0,1fr)_21rem]'>
          <div className='flex items-center gap-4 sm:col-start-2 sm:row-span-2 sm:row-start-2 sm:-mb-12 sm:block sm:w-full sm:self-end'>
            <Image
              src='/sahil-profile.png'
              alt='Sahil Singh'
              width={600}
              height={549}
              sizes='(min-width: 1024px) 336px, (min-width: 640px) 288px, 144px'
              className='-mx-[10px] block h-auto w-32 shrink-0 sm:mx-0 sm:w-full'
            />
            <div className='min-w-0 flex-1 sm:hidden'>
              <div className='mobile-results-window' aria-hidden='true'>
                <div className='mobile-results-track'>
                  {[...results, results[0]].map(({ value, label }, index) => (
                    <div key={`${value}-${index}`} className='mobile-result'>
                      <p className='text-lg font-semibold leading-tight tracking-tight text-neutral-100'>{value}</p>
                      <p className='mt-1 text-sm leading-snug text-neutral-400'>{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <h1 className='text-3xl font-semibold leading-[1.08] sm:col-span-2 sm:row-start-1 sm:text-5xl lg:text-5xl'>
            Frontend and mobile engineer building reliable products at scale.
          </h1>
          <p className='text-xl leading-relaxed text-muted sm:col-start-1 sm:row-start-2'>
            I bring 9+ years of experience in React and React Native, from payment
            flows and digital wallets to real-time analytics. I also lead frontend
            teams and build AI-assisted development workflows.
          </p>

        <div className='flex flex-wrap items-center gap-3 pt-2 sm:col-start-1 sm:row-start-3'>
          <a href='#projects' className='group inline-flex h-11 items-center justify-center gap-2.5 rounded-full border border-brand bg-transparent pr-5 pl-5 text-base font-semibold text-brand transition-[padding,background-color] duration-300 hover:bg-brand/10 hover:pl-3 focus-visible:pl-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand'>
            <span className='relative flex size-2.5 items-center justify-center overflow-hidden rounded-full bg-brand transition-all duration-300 group-hover:size-6.5 group-focus-visible:size-6.5'>
              <ArrowRightIcon aria-hidden='true' className='absolute size-4.5 -translate-x-3 text-neutral-950 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100' />
            </span>
            View my work
          </a>
          <a
            href={connectAction.href}
            className={classNames(
              'border-border bg-card group inline-flex h-11 items-center justify-center gap-2.5 rounded-full border pr-4 pl-4 text-base font-medium whitespace-nowrap shadow-sm transition-[padding] duration-300 hover:pl-2 focus-visible:pl-2',
              focusRing
            )}
          >
            <span className='bg-white relative flex size-2.5 items-center justify-center overflow-hidden rounded-full transition-all duration-300 group-hover:size-6.5 group-focus-visible:size-6.5'>
              <ArrowRightIcon
                aria-hidden='true'
                className='text-black absolute size-4.5 -translate-x-3 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
              />
            </span>
            {connectAction.label}
          </a>
        </div>
        </div>
      </div>
      <dl aria-label='Selected results' className='sr-only sm:not-sr-only sm:grid sm:grid-cols-3 sm:gap-6 sm:border-t sm:border-white/15 sm:pt-7'>
        {results.map(({ value, label }) => (
          <div key={value}>
            <dt className='text-sm text-neutral-400'>{label}</dt>
            <dd className='mt-1 text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl'>{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
