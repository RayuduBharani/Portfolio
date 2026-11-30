"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, GraduationCap } from 'lucide-react'
import { education, gfg160Cert, hackerrankCerts } from '@/lib/data'
import { LinkPreview } from "@/components/ui/link-preview"
import { certificatePreview } from "@/components/social-preview"

export default function EducationPage() {
  return (
    <section className='w-full py-8 px-4'>
      <div className='max-w-4xl mx-auto space-y-10'>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='flex flex-col items-center'
        >
          <p className="text-xl text-primary font-bold text-center relative inline-block
            after:content-[''] after:absolute after:left-1/2 after:bottom-0
            after:-translate-x-1/2 after:h-[3px] after:w-[50%] after:bg-foreground after:rounded-lg
            after:transition-all after:duration-500 hover:after:w-full">Education &amp; Certifications</p>
          <p className='mt-1 text-sm text-center text-muted-foreground'>Academic background and certifications</p>
        </motion.div>

        <div className='grid gap-6 md:grid-cols-2'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='rounded-xl border bg-card p-6 shadow-sm'
          >
            <div className='grid size-11 place-items-center rounded-xl bg-primary/10 text-primary'>
              <GraduationCap className='size-5' />
            </div>
            <h3 className='mt-4 font-semibold'>{education.school}</h3>
            <p className='text-sm text-muted-foreground'>{education.degree}</p>
            <div className='mt-4 flex flex-wrap gap-2 text-xs'>
              <span className='rounded-md bg-secondary px-3 py-1'>{education.period}</span>
              <span className='rounded-md bg-primary/10 px-3 py-1 font-medium text-primary'>CGPA {education.cgpa}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='rounded-xl border bg-card p-6 shadow-sm space-y-5'
          >
            <div>
              <p className='font-semibold'>HackerRank</p>
              <p className='text-sm text-muted-foreground'>Skill certifications · 5-star Python badge</p>
              <div className='mt-3 flex flex-wrap gap-2'>
                {hackerrankCerts.map((c) => (
                  <LinkPreview
                    key={c.name}
                    url={c.href}
                    card={certificatePreview({ issuer: 'HackerRank', title: `${c.name} skill certificate`, detail: 'Skill certification', id: c.href.split('/').pop() ?? '' })}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center gap-1 rounded-md border px-3 py-1 text-xs font-medium text-foreground dark:text-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary dark:hover:text-primary'
                  >
                    {c.name} <ExternalLink className='size-3' />
                  </LinkPreview>
                ))}
              </div>
            </div>
            <div className='border-t pt-5'>
              <p className='font-semibold'>GeeksforGeeks</p>
              <p className='text-sm text-muted-foreground'>200+ problems solved · completed the 160 Days of Problem Solving program</p>
              <LinkPreview
                url={gfg160Cert}
                card={certificatePreview({ issuer: 'GeeksforGeeks', title: '160 Days of Problem Solving', detail: 'DSA program', id: gfg160Cert.split('/').pop() ?? '' })}
                target='_blank'
                rel='noopener noreferrer'
                className='mt-3 inline-flex items-center gap-1 rounded-md border px-3 py-1 text-xs font-medium text-foreground dark:text-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary dark:hover:text-primary'
              >
                View certificate <ExternalLink className='size-3' />
              </LinkPreview>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
