import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRightIcon } from "lucide-react"
import classNames from "classnames"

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

export const About = () => {
  const greetings = ['Hello', 'नमस्ते', '你好', 'Ciao']
  const name = 'Sahil'
  const role = 'Frontend Engineer'
  const description = "Frontend engineer based in India. I don't just bridge design and engineering - I own the entire experience, from the first sketch to the final shipped product."
  const downloadAction = { label: 'Download CV', href: '#' }
  const connectAction = { label: "Let's connect", href: '#' }
  const focusRing = 'focus-visible:ring-ring/60 focus-visible:border-ring outline-none focus-visible:ring-[3px]'

  return (
    <Section 
      title={"About me"} 
      eyebrow={"The person behind the pixels"} 
      children={
        <div className='mx-auto max-w-5xl py-10 px-4 sm:px-6 lg:px-8'>
          <div className='space-y-6 lg:max-w-lg'>
            <span className='bg-card text-primary border-border inline-flex h-6.5 w-fit items-center gap-1 rounded-full border px-2 text-xs font-medium'>
              <span className='relative inline-flex size-1.5' aria-hidden='true'>
                <span className='bg-green-500/80 absolute -inset-0.5 rounded-full opacity-75 motion-safe:animate-[ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite]' />
                <span className='bg-green-500 relative inline-flex size-1.5 rounded-full' />
              </span>
              Available
            </span>

            <h1 className='mb-2 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[64px] lg:font-bold'>
              <GreetingWord greetings={greetings} />I am {name} 👋🏻
            </h1>

            <p className='text-muted-foreground text-xl font-medium sm:text-2xl lg:text-3xl'>{role}</p>

            <p className='text-muted-foreground mb-8 max-w-2xl text-base'>{description}</p>

            <div className='flex items-center gap-2.5 pt-2'>
              <a
                href={downloadAction.href}
                className={classNames(
                  'border-border bg-background hover:bg-muted inline-flex h-11 items-center justify-center rounded-full border px-4 text-base font-medium whitespace-nowrap transition-colors',
                  focusRing
                )}
              >
                {downloadAction.label}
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
      } 
    />
  )
}