"use client"
/* eslint-disable @next/next/no-img-element -- small remote avatars inside hover cards */

import React, { useEffect, useState } from "react"
import { BadgeCheck, BookMarked, Users } from "lucide-react"
import LinkedIn from "./icons/LinkedIn"
import Github from "./icons/Github"
import X from "./icons/X"
import Instagram from "./icons/Instagram"
import Whatsapp from "./icons/Whatsapp"

// Social sites refuse to be shown in an iframe, so their hover cards are profile cards instead.

type GitHubUser = {
  login: string
  name: string | null
  avatar_url: string
  public_repos: number
  followers: number
  following: number
}

let githubCache: Promise<GitHubUser | null> | null = null
const loadGitHub = (login: string) =>
  (githubCache ??= fetch(`https://api.github.com/users/${login}`)
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null))

function Shell({ icon, platform, children }: { icon: React.ReactNode; platform: string; children: React.ReactNode }) {
  return (
    <span className="block w-[260px] rounded-lg bg-neutral-50 p-3 text-left text-neutral-900">
      <span className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-500 [&_svg]:size-3.5">
        {icon}
        {platform}
      </span>
      {children}
    </span>
  )
}

function Identity({ avatar, name, handle }: { avatar: string; name: string; handle: string }) {
  return (
    <span className="mt-2.5 flex items-center gap-3">
      <img src={avatar} alt="" className="size-11 shrink-0 rounded-full object-cover ring-1 ring-neutral-200" />
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">{name}</span>
        <span className="block truncate text-xs text-neutral-500">{handle}</span>
      </span>
    </span>
  )
}

function GitHubCard({ login }: { login: string }) {
  const [user, setUser] = useState<GitHubUser | null | undefined>(undefined)
  useEffect(() => {
    let alive = true
    loadGitHub(login).then((u) => alive && setUser(u))
    return () => {
      alive = false
    }
  }, [login])

  return (
    <Shell icon={<Github size={14} />} platform="GitHub">
      <Identity avatar={user?.avatar_url ?? "/img.jpeg"} name="Rayudu Bharani" handle={`@${login}`} />
      <span className="mt-3 flex items-center gap-4 text-xs text-neutral-600">
        <span className="inline-flex items-center gap-1">
          <BookMarked className="size-3.5" />
          <b className="font-semibold text-neutral-900">{user ? user.public_repos : "—"}</b> repositories
        </span>
        <span className="inline-flex items-center gap-1">
          <Users className="size-3.5" />
          <b className="font-semibold text-neutral-900">{user ? user.followers : "—"}</b> followers
        </span>
      </span>
      <span className="mt-2 block text-xs text-neutral-500">Source for PrepFlow, CMS and other projects</span>
    </Shell>
  )
}

const PROFILES: Record<string, { icon: React.ReactNode; platform: string; handle: string; line: string }> = {
  LinkedIn: {
    icon: <LinkedIn />,
    platform: "LinkedIn",
    handle: "in/rayudu-bharani",
    line: "Full Stack Engineer at Tamada Media · Hyderabad",
  },
  X: { icon: <X />, platform: "X", handle: "@rayudu_bharani", line: "Software engineering, backend and web development" },
  Instagram: { icon: <Instagram />, platform: "Instagram", handle: "", line: "Personal profile" },
  WhatsApp: { icon: <Whatsapp />, platform: "WhatsApp", handle: "+91 70759 23575", line: "Message me directly" },
}

/** Hover-card content for a social link, keyed by the social's name. */
export function socialPreview(name: string, href: string): React.ReactNode {
  if (name === "GitHub") return <GitHubCard login="RayuduBharani" />
  const p = PROFILES[name]
  if (!p) return undefined
  const handle = p.handle || `@${href.replace(/\/+$/, "").split("/").pop()}`
  return (
    <Shell icon={p.icon} platform={p.platform}>
      <Identity avatar="/img.jpeg" name="Rayudu Bharani" handle={handle} />
      <span className="mt-3 block text-xs text-neutral-600">{p.line}</span>
    </Shell>
  )
}

/** Hover-card content for a certificate link. */
export function certificatePreview({
  issuer,
  title,
  detail,
  id,
}: {
  issuer: string
  title: string
  detail: string
  id: string
}): React.ReactNode {
  return (
    <span className="block w-[260px] rounded-lg bg-neutral-50 p-3 text-left text-neutral-900">
      <span className="flex items-center justify-between text-[11px] font-medium text-neutral-500">
        <span>{issuer}</span>
        <span className="inline-flex items-center gap-1 rounded bg-[#16a34a]/10 px-1.5 py-0.5 text-[#15803d]">
          <BadgeCheck className="size-3" /> Verified
        </span>
      </span>
      <span className="mt-2.5 block text-sm font-semibold leading-snug">{title}</span>
      <span className="mt-0.5 block text-xs text-neutral-600">Awarded to Rayudu Bharani</span>
      <span className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-2 text-[11px] text-neutral-500">
        <span>{detail}</span>
        <span className="font-mono">#{id.slice(0, 8)}</span>
      </span>
    </span>
  )
}

/** Hover-card content for the LeetCode profile link. */
export function leetcodePreview({
  username,
  solved,
  total,
  easy,
  medium,
  hard,
}: {
  username: string
  solved: number
  total: number
  easy: number
  medium: number
  hard: number
}): React.ReactNode {
  return (
    <span className="block w-[260px] rounded-lg bg-neutral-50 p-3 text-left text-neutral-900">
      <span className="text-[11px] font-medium text-neutral-500">LeetCode</span>
      <Identity avatar="/img.jpeg" name="Rayudu Bharani" handle={`@${username}`} />
      <span className="mt-3 flex items-end gap-1.5">
        <span className="text-xl font-semibold">{solved}</span>
        <span className="pb-0.5 text-xs text-neutral-500">/ {total} solved</span>
      </span>
      <span className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[11px]">
        <span className="rounded bg-[#16a34a]/10 py-1 text-[#15803d]">Easy {easy}</span>
        <span className="rounded bg-yellow-500/15 py-1 text-yellow-700">Med {medium}</span>
        <span className="rounded bg-red-500/10 py-1 text-red-600">Hard {hard}</span>
      </span>
    </span>
  )
}

/**
 * Hover-card content for the resume: the PDF itself, rendered by the browser's PDF viewer.
 * It's served from this site, so unlike external pages it can be embedded.
 */
export function ResumePreviewCard({ href }: { href: string }) {
  return (
    <span className="block w-[260px] rounded-lg bg-neutral-50 p-2 text-left text-neutral-900">
      <span className="relative block h-[336px] overflow-hidden rounded-md bg-white ring-1 ring-neutral-200">
        <iframe
          src={`${href}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
          title="Resume preview"
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 size-full border-0"
        />
      </span>
      <span className="mt-2 flex items-center justify-between px-1 text-[11px] text-neutral-500">
        <span className="font-medium text-neutral-900">Rayudu Bharani · Resume</span>
        <span>PDF · 1 page</span>
      </span>
    </span>
  )
}
