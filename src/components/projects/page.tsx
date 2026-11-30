"use client"
import React from 'react'
import { buttonVariants } from '../ui/button'
import { cn } from '@/lib/utils'
import Github from '../icons/Github'
import Image from 'next/image'
import { motion } from "framer-motion"
import { LinkPreview } from "@/components/ui/link-preview"

// embeddable: the live site allows iframes, so its hover card shows the real page.
const projects: { title: string; featured?: boolean; description: string; tech: string[]; image: string; github: string; demo: string; embeddable?: boolean }[] = [
  {
    title: "PrepFlow",
    featured: true,
    description: "Interview preparation platform with 6,300+ coding problems, a browser-based compiler for five languages, an AI-assisted resume analyzer and Redis caching for frequent queries.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis"],
    image: "/Prepflow.png",
    github: "https://github.com/RayuduBharani/PrepFlow",
    demo: "https://prepflow.vercel.app"
  },
  {
    title: "Course Management System",
    featured: true,
    description: "Learning platform with Admin, Instructor, Lead and Student roles. Role-based REST APIs with JWT, course enrollment and order workflows, Redis caching and rate limiting.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Redis"],
    image: "/CMS.png",
    github: "https://github.com/RayuduBharani/Course_management_system",
    demo: "https://cms4.vercel.app",
    embeddable: true
  },
  {
    title: "HireQuest",
    description: "Job portal where employers post openings and candidates apply and track their applications.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    image: "/Hirequest.png",
    github: "https://github.com/RayuduBharani/HireQuest_Portel",
    demo: "https://hirequest-six.vercel.app/",
    embeddable: true
  },
  {
    title: "Songs Downloader",
    description: "Music search and download tool backed by an Express API.",
    tech: ["React", "Node.js", "Express.js"],
    image: "/ytsongs.png",
    github: "https://github.com/RayuduBharani/songs-download",
    demo: "https://songs-download.vercel.app/",
    embeddable: true
  },
  {
    title: "Telugu Techpad Reviews",
    description: "Review website built as a freelance project for the Telugu Techpad YouTube channel.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    image: "/ytReview.png",
    github: "https://github.com/RayuduBharani/YT_Reviews",
    demo: "https://telugu-techpad.vercel.app/",
    embeddable: true
  },
  {
    title: "Blog Platform",
    description: "Full-stack blogging application with post creation and management.",
    tech: ["React.js", "Node.js", "MongoDB"],
    image: "/blog.png",
    github: "https://github.com/RayuduBharani/Next_Blog",
    demo: "https://bharani-blog.vercel.app/",
    embeddable: true
  }
]

export default function ProjectsPage() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section className='w-full py-8 max-sm:px-4 pt-24'>
      <div className='max-w-4xl mx-auto space-y-8'>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 , delay: 0.5 }}
          className='space-y-2 flex flex-col items-center'
        >
          <p className='text-[1.3rem] font-bold text-primary text-center relative inline-block
          after:content-[""] after:absolute after:left-1/2 after:bottom-0
          after:-translate-x-1/2 after:h-[3px] after:w-[50%] after:bg-foreground after:rounded-lg
          after:transition-all after:duration-500 hover:after:w-full'>Projects</p>
          <p className='text-md text-muted-foreground text-center max-w-2xl mx-auto'>
            Selected personal projects
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              className='group flex flex-col rounded-xl border bg-background overflow-hidden w-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg'
            >
              <div className='relative w-full h-48 overflow-hidden bg-muted border-b'>
                <Image
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={200}
                  className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
                  priority={index === 0}
                />
                {project.featured && (
                  <span className='absolute left-3 top-3 rounded-md bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground'>
                    Featured
                  </span>
                )}
              </div>

              <div className='flex flex-1 flex-col p-4 space-y-2'>
                <h3 className='text-lg font-semibold text-foreground line-clamp-1'>{project.title}</h3>
                <p className='text-muted-foreground text-sm line-clamp-4'>{project.description}</p>

                <div className='flex flex-wrap gap-2'>
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className='px-2.5 py-0.5 bg-primary/10 text-primary rounded-md text-xs font-medium'
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className='flex gap-3 pt-2 mt-auto'>
                  <LinkPreview
                    url={project.github}
                    isStatic
                    imageSrc={project.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }), 'gap-2 dark:text-foreground')}
                  >
                    <Github size={16} />
                    Code
                  </LinkPreview>
                  <LinkPreview
                    url={project.demo}
                    isStatic
                    imageSrc={project.image}
                    live={project.embeddable}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ size: "sm" }), 'dark:text-primary-foreground')}
                  >
                    Live Demo
                  </LinkPreview>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
