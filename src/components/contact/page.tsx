"use client"

import React from 'react'
import Github from '../icons/Github'
import Instagram from '../icons/Instagram'
import LinkedIn from '../icons/LinkedIn'
import Whatsapp from '../icons/Whatsapp'
import X from '../icons/X'
import { buttonVariants } from '../ui/button'
import { cn } from '@/lib/utils'
import { motion } from "framer-motion"
import { Mail, Phone } from 'lucide-react'
import { LinkPreview } from "@/components/ui/link-preview"
import { socialPreview } from "@/components/social-preview"

export default function ContactPage() {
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
      href: "https://www.instagram.com/rayudu_bharani/"
    },
    {
      name: "WhatsApp",
      icon: <Whatsapp />,
      href: "https://wa.me/917075923575"
    }
  ]

  return (
    <div className="flex flex-col items-center justify-center py-5">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-6"
      >
        <h1 className="text-xl text-primary font-bold mb-2 relative inline-block
          after:content-[''] after:absolute after:left-1/2 after:bottom-0
          after:-translate-x-1/2 after:h-[3px] after:w-[50%] after:bg-foreground after:rounded-lg
          after:transition-all after:duration-500 hover:after:w-full">
          Contact
        </h1>
        <p className='text-muted-foreground'>I am open to Software Developer, Backend Developer and Full Stack Developer roles. Email is the best way to reach me.</p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-8 flex w-full max-w-2xl flex-col gap-4 px-4 sm:flex-row"
      >
        <a href="mailto:rayudubharani7288@gmail.com" className="flex flex-1 items-center gap-3 rounded-xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Mail className="size-5" /></span>
          <span className="min-w-0">
            <span className="block text-xs text-muted-foreground">Email</span>
            <span className="block truncate text-sm font-medium">rayudubharani7288@gmail.com</span>
          </span>
        </a>
        <a href="tel:+917075923575" className="flex flex-1 items-center gap-3 rounded-xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Phone className="size-5" /></span>
          <span className="min-w-0">
            <span className="block text-xs text-muted-foreground">Phone</span>
            <span className="block truncate text-sm font-medium">+91 70759 23575</span>
          </span>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex gap-5 flex-wrap justify-center"
      >
        {socials.map((social, id) => (
          <LinkPreview
            key={id}
            url={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            card={socialPreview(social.name, social.href)}
            className={cn(buttonVariants({ variant: "outline", size: "icon" }), "cursor-pointer dark:text-foreground transition-all duration-200 hover:scale-110 hover:border-primary hover:bg-primary/10 dark:hover:bg-primary/10 dark:hover:border-primary")}
          >
            {social.icon}
          </LinkPreview>
        ))}
      </motion.div>
    </div>
  )
}
