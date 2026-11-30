// Single source of truth for portfolio content. Keep this in sync with the resume.

export const profile = {
  name: "Rayudu Bharani",
  fullName: "Rayudu Bharani Satya Siva Durga Prasad",
  role: "Software Engineer",
  focus: "Backend & Full Stack",
  location: "Hyderabad, India",
  email: "rayudubharani7288@gmail.com",
  phone: "+91 70759 23575",
  phoneHref: "tel:+917075923575",
  whatsapp: "https://wa.me/917075923575",
  resume: "/Rayudu_Bharani_Resume.pdf",
  site: "https://rayudubharani.vercel.app",
  summary:
    "Software Engineer building and deploying production applications with Next.js, Node.js, React, PostgreSQL, MongoDB and Redis. I work mostly on the backend: REST APIs, authentication, caching, rate limiting, database optimization and concurrency-safe workflows.",
}

export const socials = {
  github: "https://github.com/RayuduBharani",
  linkedin: "https://www.linkedin.com/in/rayudu-bharani",
  leetcode: "https://leetcode.com/RayuduBharani",
  x: "https://www.x.com/rayudu_bharani/",
}

export const navItems = [
  { title: "/about", href: "#about" },
  { title: "/experience", href: "#experience" },
  { title: "/projects", href: "#projects" },
  { title: "/stack", href: "#stack" },
  { title: "/profiles", href: "#profiles" },
  { title: "/contact", href: "#contact" },
]

export const stats = [
  { value: "465+", label: "DSA problems solved" },
  { value: "500+", label: "students on a platform I built" },
  { value: "1,000+", label: "DailyMattr downloads in 2 weeks" },
  { value: "6,300+", label: "problems served by PrepFlow" },
]

export type Experience = {
  role: string
  company: string
  location: string
  period: string
  current?: boolean
  points: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    role: "Full Stack Engineer",
    company: "Tamada Media",
    location: "Hyderabad",
    period: "Nov 2026 — Present",
    current: true,
    points: [
      "Develop and maintain production applications, delivering backend features and API enhancements across multiple projects.",
      "Optimize REST APIs built on Node.js, Next.js, PostgreSQL and Redis.",
      "Handle secure authentication and authorization, production issues and AWS EC2 deployments.",
    ],
    stack: ["Node.js", "Next.js", "PostgreSQL", "Redis", "AWS EC2"],
  },
  {
    role: "Full Stack Engineer Intern",
    company: "Dridha Technologies Pvt. Ltd.",
    location: "Hyderabad",
    period: "Jul 2026 — Oct 2026",
    points: [
      "Built a production Student Ambassador Platform used by 500+ students, supporting campaigns, surveys, referrals and tasks.",
      "Contributed to DailyMattr, which reached 1,000+ downloads within two weeks of launch.",
      "Implemented Redis caching, API rate limiting, database optimization, Supabase Auth, PostgreSQL Row Level Security and concurrency-safe backend workflows.",
    ],
    stack: ["Next.js", "Supabase", "PostgreSQL", "Redis", "Node.js"],
  },
]

export type Project = {
  title: string
  tagline: string
  description?: string
  points?: string[]
  tech: string[]
  image?: string
  github?: string
  demo?: string
}

export const featuredProjects: Project[] = [
  {
    title: "PrepFlow",
    tagline: "Technical interview preparation platform",
    points: [
      "Serves 6,300+ coding problems from LeetCode and GeeksforGeeks with filtering, progress tracking and company-wise questions.",
      "Browser-based multi-language compiler (C, C++, Java, JavaScript, Python) using Monaco Editor, WebSockets and an external execution service.",
      "AI resume ATS analyzer with Gemini: extracts resumes, compares job descriptions and flags missing skills.",
      "Redis TTL caching for DSA, job and internship queries; transactional, batched data ingestion.",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "WebSockets"],
    image: "/Prepflow.png",
    github: "https://github.com/RayuduBharani/PrepFlow",
    demo: "https://prepflow.vercel.app/",
  },
  {
    title: "Course Management System",
    tagline: "Multi-role learning platform",
    points: [
      "Admin, Instructor, Lead and Student workflows: courses, enrollments, orders, instructor earnings and withdrawals.",
      "Role-based REST APIs with JWT, HTTP-only cookies and server-side authorization middleware.",
      "Upstash Redis caching and rate limiting, with TTL-based invalidation on public course APIs.",
      "MongoDB schema indexes and connection pooling for concurrent multi-role access.",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Redis", "JWT"],
    image: "/CMS.png",
    github: "https://github.com/RayuduBharani/Course_management_system",
    demo: "https://cms4.vercel.app/",
  },
]

export const otherProjects: Project[] = [
  {
    title: "HireQuest",
    tagline: "Job portal connecting job seekers and employers.",
    tech: ["Next.js", "TypeScript", "MongoDB"],
    github: "https://github.com/RayuduBharani/HireQuest_Portel",
    demo: "https://hirequest-six.vercel.app/",
  },
  {
    title: "Songs Downloader",
    tagline: "Search and download songs through a small Express API.",
    tech: ["React", "Node.js", "Express.js"],
    github: "https://github.com/RayuduBharani/songs-download",
    demo: "https://songs-download.vercel.app/",
  },
  {
    title: "Telugu Techpad Reviews",
    tagline: "Review site built for a YouTube tech channel.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/RayuduBharani/YT_Reviews",
    demo: "https://telugu-techpad.vercel.app/",
  },
  {
    title: "Blog Platform",
    tagline: "Simple full-stack blog with a clean reading layout.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/RayuduBharani/Next_Blog",
    demo: "https://bharani-blog.vercel.app/",
  },
]

export const skills: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"] },
  { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT", "RBAC"] },
  { category: "Frontend", items: ["Next.js", "React.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { category: "Databases & ORM", items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Prisma"] },
  { category: "Infrastructure", items: ["Redis", "AWS EC2", "Vercel", "Render"] },
  { category: "Tools", items: ["Git", "GitHub", "Postman", "VS Code"] },
  { category: "Concepts", items: ["DSA", "OOP", "DBMS", "System Design", "SDLC", "Agile"] },
]

export const hackerrankCerts = [
  { name: "Python", href: "https://www.hackerrank.com/certificates/3ae5bf940741" },
  { name: "SQL", href: "https://www.hackerrank.com/certificates/c220a064560b" },
  { name: "JavaScript", href: "https://www.hackerrank.com/certificates/5d7f19321ec4" },
  { name: "Java", href: "https://www.hackerrank.com/certificates/aca19788101e" },
]

export const gfg160Cert = "https://www.geeksforgeeks.org/certificate/491e68ae6a4d889d8ae1d3a48514effe"

export const education = {
  school: "Kakinada Institute of Engineering and Technology",
  degree: "B.Tech, Computer Science",
  period: "Aug 2022 — Apr 2026",
  cgpa: "7.56 / 10",
}

export const achievements = [
  { title: "300+ LeetCode, 200+ GeeksforGeeks", detail: "Problems solved in data structures and algorithms." },
  { title: "GeeksforGeeks 160 Days of Problem Solving", detail: "Completed the full DSA challenge.", href: gfg160Cert },
  { title: "HackerRank 5-Star Python", detail: "Plus skill certifications in Python, SQL, JavaScript and Java." },
]
