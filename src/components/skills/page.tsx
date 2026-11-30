"use client"
import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons"

// light: logo is dark, so it sits on a white tile to stay visible in dark mode
type Tech = { name: string; icon: string; light?: boolean }

const groups: { category: string; items: Tech[] }[] = [
  {
    category: "Languages",
    items: [
      { name: "Java", icon: `${DEV}/java/java-original.svg` },
      { name: "Python", icon: "/python.png" },
      { name: "JavaScript", icon: "/js.png" },
      { name: "TypeScript", icon: "/TS.png" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: "/node.png" },
      { name: "Express.js", icon: "/express.png" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "Next.js", icon: "https://img.icons8.com/?size=100&id=yUdJlcKanVbh&format=png&color=000000" },
      { name: "React.js", icon: "/react.png" },
      { name: "Tailwind", icon: "/tailwind.png" },
      { name: "HTML", icon: "/html.png" },
      { name: "CSS", icon: "/css.png" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", icon: `${DEV}/postgresql/postgresql-original.svg` },
      { name: "MySQL", icon: "/mySQL.png" },
      { name: "MongoDB", icon: "/mongodb.png" },
      { name: "Supabase", icon: `${DEV}/supabase/supabase-original.svg` },
      { name: "Prisma", icon: `${DEV}/prisma/prisma-original.svg`, light: true },
    ],
  },
  {
    category: "Infrastructure & Tools",
    items: [
      { name: "Redis", icon: `${DEV}/redis/redis-original.svg` },
      { name: "AWS EC2", icon: `${DEV}/amazonwebservices/amazonwebservices-original-wordmark.svg`, light: true },
      { name: "Git & GitHub", icon: `${DEV}/git/git-original.svg` },
      { name: "Postman", icon: `${DEV}/postman/postman-original.svg` },
    ],
  },
]

export default function SkillsPage() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04
      }
    }
  }

  const skillItem = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  }

  return (
    <div className='w-full h-fit flex flex-col items-center justify-center gap-14 px-2'>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className='flex flex-col items-center justify-center'
      >
        <p className="text-xl text-primary font-bold text-center relative inline-block
          after:content-[''] after:absolute after:left-1/2 after:bottom-0
          after:-translate-x-1/2 after:h-[3px] after:w-[65%] after:bg-foreground after:rounded-lg
          after:transition-all after:duration-500 hover:after:w-full">Skills &amp; Technologies</p>
        <p className='mt-1 text-sm text-center text-muted-foreground'>Languages, frameworks and tools I work with</p>
      </motion.div>

      <div className='w-full h flex items-center justify-center'>
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className='w-full h-auto max-w-4xl flex items-center justify-center gap-5 flex-wrap'
            >
              {groups.flatMap((group) => group.items).map((tech) => (
                <motion.div
                  key={tech.name}
                  variants={skillItem}
                  className='min-w-[10rem] h-[3.5rem] border rounded-xl flex shadow-sm py-2 px-3 items-center flex-1 justify-center gap-3 cursor-pointer hover:scale-105 transition-all duration-200 ease-in-out hover:bg-primary/10 hover:border-primary/40'
                >
                  <div className={`grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg ${tech.light ? 'bg-white p-1' : ''}`}>
                      <Image
                        src={tech.icon}
                        alt={tech.name}
                        width={32}
                        height={32}
                        className='h-full w-full object-contain'
                        unoptimized={tech.icon.startsWith('http')}
                      />
                    </div>
                  <p className='font-semibold whitespace-nowrap'>{tech.name}</p>
                </motion.div>
              ))}
            </motion.div>
      </div>
    </div>
  )
}
