import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRightIcon } from "lucide-react"
import classNames from "classnames"
import Image from "next/image"

import { profileLinks } from "../constants/profile"
import { Section } from "../components/Section"

const GreetingWord = ({ greetings, intervalMs = 2200 }: { greetings: string[]; intervalMs?: number }) => {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || greetings.length < 2) return

    const timer = setInterval(() => setIndex(prev => (prev + 1) % greetings.length), intervalMs)

    return () => clearInterval(timer)
  }, [greetings.length, intervalMs, reduceMotion])

  return (
    <>
      <span className='sr-only'>{greetings[0]}</span>
      <span aria-hidden='true' className='mr-2 inline-grid overflow-hidden align-bottom'>
        {/* Invisible sizers reserve space for the widest greeting so surrounding text doesn't shift */}
        {greetings.map(word => (
          <span key={word} className='invisible col-start-1 row-start-1 whitespace-nowrap'>
            {word}
          </span>
        ))}

        <AnimatePresence mode='popLayout' initial={false}>
          <motion.span
            key={greetings[index]}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className='col-start-1 row-start-1 inline-block whitespace-nowrap'
          >
            {greetings[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  )
}

export const HeroSection = () => {
  const greetings = ['Hello', 'नमस्ते', '你好', 'Ciao']
  const name = 'Sahil'
  const connectAction = { label: "Let's connect", href: profileLinks.linkedin }
  const focusRing = 'focus-visible:ring-ring/60 focus-visible:border-ring outline-none focus-visible:ring-[3px]'

  return (
    <Section
      className='flex min-h-screen items-center pt-20 pb-10 sm:pb-24'
      contentClassName='space-y-10 py-6 sm:space-y-12 sm:py-10'
    >
      <div className='space-y-6'>
        <span className='bg-card text-primary border-border inline-flex h-6.5 w-fit items-center gap-1 rounded-full border px-2 text-xs font-medium'>
          <span className='relative inline-flex size-1.5' aria-hidden='true'>
            <span className='bg-green-500/80 absolute -inset-0.5 rounded-full opacity-75 motion-safe:animate-[ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite]' />
            <span className='bg-green-500 relative inline-flex size-1.5 rounded-full' />
          </span>
          Available for new opportunities
        </span>

        {/* <p className='text-2xl font-semibold text-neutral-300 sm:text-3xl'>
          <GreetingWord greetings={greetings} />I’m {name} 👋🏻
        </p> */}

        <div className='grid grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_18rem] sm:items-center sm:gap-x-8 sm:gap-y-6 lg:grid-cols-[minmax(0,1fr)_21rem]'>
          <div className='w-36 sm:col-start-2 sm:row-span-2 sm:row-start-2 sm:-mb-12 sm:w-full sm:self-end'>
            <Image
              src='/sahil-profile.png'
              alt='Sahil Singh'
              width={600}
              height={549}
              sizes='(min-width: 1024px) 336px, (min-width: 640px) 288px, 144px'
              className='block h-auto w-full'
            />
          </div>
          <h1 className='text-4xl font-semibold leading-[1.08] sm:col-span-2 sm:row-start-1 sm:text-5xl lg:text-5xl'>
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
      <dl aria-label='Selected results' className='grid gap-5 border-t border-white/15 pt-7 sm:grid-cols-3 sm:gap-6'>
        {[
          { value: '92% → 99%+', label: 'transaction success at Leap Wallet' },
          { value: '4 apps in 6 months', label: 'delivered at makeO' },
          { value: '40% faster', label: 'dashboard load time at CryptoControl' },
        ].map(({ value, label }) => (
          <div key={value}>
            <dt className='text-sm text-neutral-400'>{label}</dt>
            <dd className='mt-1 text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl'>{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
