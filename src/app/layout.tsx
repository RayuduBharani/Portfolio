import type { Metadata, Viewport } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Poppins } from "next/font/google"
import Navbar from "@/components/navbar/navbar"

const title = "Rayudu Bharani — Software Engineer (Backend & Full Stack)"
const description =
  "Software Engineer at Tamada Media building production backends with Node.js, Next.js, PostgreSQL, Supabase and Redis. Experience with REST APIs, authentication, RLS, caching and rate limiting. Projects include PrepFlow and a 500+ user Student Ambassador Platform."

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s | Rayudu Bharani",
  },
  description,
  keywords: [
    "Rayudu Bharani",
    "Software Engineer",
    "Software Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Node.js Developer",
    "Next.js Developer",
    "PostgreSQL",
    "Redis",
    "Supabase",
    "Hyderabad",
    "PrepFlow",
  ],
  authors: [{ name: "Rayudu Bharani", url: "https://rayudubharani.vercel.app" }],
  creator: "Rayudu Bharani",
  publisher: "Rayudu Bharani",
  metadataBase: new URL("https://rayudubharani.vercel.app"),
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "ihoz1zUg40vn3eEUAVe9NYCopYvdRTUjlJWljX9U8rM",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://rayudubharani.vercel.app",
    siteName: "Rayudu Bharani",
    title,
    description,
    images: [
      {
        url: "/logo-light.png",
        width: 512,
        height: 512,
        alt: "Rayudu Bharani — Software Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/logo-light.png"],
    creator: "@rayudu_bharani",
  },
  icons: {
    icon: [
      { url: "/logo-dark.png", media: "(prefers-color-scheme: dark)" },
      { url: "/logo-light.png", media: "(prefers-color-scheme: light)" },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
}

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rayudu Bharani",
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Tamada Media" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Kakinada Institute of Engineering and Technology" },
  url: "https://rayudubharani.vercel.app",
  sameAs: [
    "https://github.com/RayuduBharani",
    "https://www.linkedin.com/in/rayudu-bharani",
    "https://leetcode.com/RayuduBharani",
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="overflow-x-hidden">
      <body className={`${poppins.variable} antialiased w-full h-dvh overflow-x-hidden`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
