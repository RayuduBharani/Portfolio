"use client"

import React from 'react'
import Image from "next/image"
import LeetcodePage from './leetcode'
import LeetCodeHeatmap from './heatmap'
import type { LeetCodeCalendar } from '@/app/actions/action'
import { motion } from "framer-motion"

export default function AboutInfo({ 
  leetcodeProfileInfo, 
  recentSubmissions,
  calendar
}: { 
  leetcodeProfileInfo: LeetCodeProfile | null,
  recentSubmissions: Array<{
    title: string;
    titleSlug: string;
    time: string;
    status: string;
    language: string;
  }>,
  calendar: LeetCodeCalendar | null
}) {
  return (
    <div className="max-w-7xl mx-auto space-y-8 md:space-y-12 lg:space-y-16 py-4 px-4 sm:px-6 md:py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className='space-y-2 flex flex-col items-center'
      >
        <p className='text-lg sm:text-xl md:text-[1.3rem] font-bold text-primary text-center relative inline-block
          after:content-[""] after:absolute after:left-1/2 after:bottom-0
          after:-translate-x-1/2 after:h-[3px] after:w-[50%] after:bg-foreground after:rounded-lg
          after:transition-all after:duration-500 hover:after:w-full'>About Me</p>        </motion.div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-xl overflow-hidden flex-shrink-0"
        >
          <Image
            width={256}
            height={256}
            src="/img.jpeg"
            alt="Bharani Rayudu"
            className="w-full h-full rounded-xl object-cover"
          />
        </motion.div>

        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="w-full"
        >
          <h2 className="text-lg sm:text-xl font-semibold mb-3 md:mb-4 text-center md:text-left">Rayudu Bharani</h2>
          <div className="space-y-3 md:space-y-4 text-muted-foreground text-sm sm:text-base text-center md:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              I am a Full Stack Engineer at Tamada Media, Hyderabad, where I develop and maintain backend services for production web and mobile applications. My work covers API design, authentication and authorization, Redis caching, rate limiting, PostgreSQL and AWS EC2 deployments.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              Previously, as an intern at Dridha Technologies, I built the Student Ambassador Platform, now used by more than 500 students, and contributed to DailyMattr. I hold a B.Tech in Computer Science from KIET (2026) and have solved over 465 data structures and algorithms problems.
            </motion.p>

          </div>
        </motion.div>
      </div>


      {/* LeetCode Section */}
      {leetcodeProfileInfo && <LeetcodePage leetcodeProfileInfo={leetcodeProfileInfo} recentSubmissions={recentSubmissions} />}
      {calendar && <div className="-mt-6 md:-mt-8 lg:-mt-12"><LeetCodeHeatmap data={calendar} /></div>}
    </div>
  )
}
