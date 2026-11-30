"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { experience } from '@/lib/data'

export default function ExperiencePage() {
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
            after:transition-all after:duration-500 hover:after:w-full">Experience</p>
          <p className='mt-1 text-sm text-center text-muted-foreground'>Professional experience</p>
        </motion.div>

        <div className='relative space-y-6 border-l-2 border-primary/20 pl-6 sm:pl-8'>
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className='relative'
            >
              <span className={`absolute -left-[33px] sm:-left-[41px] top-6 size-4 rounded-full border-4 border-background ${job.current ? 'bg-primary' : 'bg-muted-foreground/50'}`} />
              <div className='rounded-xl border bg-card p-5 sm:p-6 shadow-sm transition-colors hover:border-primary/40'>
                <div className='flex flex-wrap items-start justify-between gap-2'>
                  <div>
                    <h3 className='text-lg font-semibold'>{job.role}</h3>
                    <p className='text-sm text-primary font-medium'>{job.company} · {job.location}</p>
                  </div>
                  <span className={`rounded-md px-3 py-1 text-xs font-medium ${job.current ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'}`}>
                    {job.period}
                  </span>
                </div>
                <ul className='mt-4 space-y-2 text-sm text-muted-foreground list-disc pl-5 marker:text-primary'>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className='mt-4 flex flex-wrap gap-2'>
                  {job.stack.map((t) => (
                    <span key={t} className='px-2.5 py-0.5 bg-primary/10 text-primary rounded-md text-xs font-medium'>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
