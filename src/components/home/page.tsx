'use client';

import Link from 'next/link'
import React from 'react'
import { Button, buttonVariants } from '../ui/button'
import LinkedIn from '../icons/LinkedIn'
import Github from '../icons/Github'
import X from '../icons/X'
import Instagram from '../icons/Instagram'
import Whatsapp from '../icons/Whatsapp'
import { motion, useReducedMotion } from "framer-motion"
import { ContainerTextFlip } from '../ui/container-text-flip';
import { cn } from '@/lib/utils';
import { LinkPreview } from "@/components/ui/link-preview"
import { ResumePreviewCard, socialPreview } from "@/components/social-preview"

export default function HomePage() {
  const socials = [
    {
      name: "LinkedIn",
      icon: <LinkedIn />,
      href: "https://www.linkedin.com/in/rayudu-bharani/"
    },
    {
      name: "GitHub",
      icon: <Github />,
      href: "https://www.github.com/RayuduBharani/"
    },
    {
      name: "X",
      icon: <X />,
      href: "https://www.x.com/rayudu_bharani/"
    },
    {
      name: "Instagram",
      icon: <Instagram />,
      href: "https://www.instagram.com/bharani_rayudu/"
    },
    {
      name: "WhatsApp",
      icon: <Whatsapp />,
      href: "https://wa.me/917075923575"
    }
  ]
  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  }
  // Hero timeline: badge -> heading word by word -> subtitle -> socials -> buttons.
  const reduce = useReducedMotion()
  const plain = ["Hi,", "I'm", "Bharani,", "a", "software", "engineer", "focused", "on"]
  const accent = ["backend", "development"]
  const WORD_START = 0.35
  const WORD_STEP = 0.09
  const afterWords = WORD_START + (plain.length + accent.length) * WORD_STEP + 0.2
  const t = (delay: number) => (reduce ? 0 : delay)
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" as const, delay: t(delay) },
  })
  const word = (i: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, ease: "easeOut" as const, delay: t(WORD_START + i * WORD_STEP) },
  })

  return (

    <div className="relative flex h-full w-full items-center justify-center bg-white dark:bg-black">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_50%,black)] dark:bg-black"></div>
      {/* Radial gradient for the container to give a faded look */}
      <div className='backdrop-blur-[1px] w-full h-full bg-white/10 dark:bg-black/10 rounded-xl flex items-center justify-center'>
        <div className=' flex flex-col items-center justify-center gap-5 max-sm:px-0.5'>
          <motion.div {...rise(0)}>
          <Link href="#contact">
            <ContainerTextFlip
              animationDuration={700}
              className='cursor-pointer relative bg-primary/10 text-black dark:text-white dark:bg-primary/10 border-[0.1px] dark:border-yellow-600 shadow-sm '
              words={["Full Stack Engineer at Tamada Media", "Open to new opportunities"]}
              interval={3000}
            /></Link>
          </motion.div>
          <h1
            aria-label="Hi, I'm Bharani, a software engineer focused on backend development."
            className='text-4xl text-foreground font-bold max-w-3xl text-center max-sm:text-2xl'>
            {plain.map((w, i) => (
              <motion.span key={`p-${i}`} aria-hidden {...word(i)} className='inline-block mr-[0.28em]'>
                {w}
              </motion.span>
            ))}
            {accent.map((w, i) => (
              <motion.span key={`a-${i}`} aria-hidden {...word(plain.length + i)} className='inline-block text-primary mr-[0.28em] last:mr-0'>
                {w}
                {i === accent.length - 1 && <span className='text-foreground'>.</span>}
              </motion.span>
            ))}
          </h1>
          <motion.p
            {...rise(afterWords)}
            className='max-w-xl text-center text-muted-foreground max-sm:max-w-md max-sm:text-sm'>
            I design and build <span className='text-foreground font-semibold'>REST APIs</span>, authentication and data layers using <span className='text-foreground font-semibold'>Node.js</span>, <span className='text-foreground font-semibold'>Next.js</span>, <span className='text-foreground font-semibold'>PostgreSQL</span> and <span className='text-foreground font-semibold'>Redis</span>.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { delayChildren: t(afterWords + 0.3), staggerChildren: 0.08 } },
            }}
            initial="hidden"
            animate="visible"
            className="flex gap-5"
          >
            {socials.map((social, id) => (
              <motion.div key={id} variants={item}>
                <LinkPreview
                  url={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  card={socialPreview(social.name, social.href)}
                  className={cn(buttonVariants({ variant: "outline", size: "icon" }), "cursor-pointer dark:text-foreground transition-all duration-200 hover:scale-110 hover:border-primary hover:bg-primary/10 dark:hover:bg-primary/10 dark:hover:border-primary")}
                >
                  {social.icon}
                </LinkPreview>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            {...rise(afterWords + 0.8)}
            className='flex gap-5'>
            <LinkPreview
              url="/Rayudu_Bharani_Resume.pdf"
              card={<ResumePreviewCard href="/Rayudu_Bharani_Resume.pdf" />}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants(), "dark:text-primary-foreground")}
            >
              Resume
            </LinkPreview>
            <Button asChild variant="outline">
              <Link href="#projects">My Work</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </div>

  )
}
