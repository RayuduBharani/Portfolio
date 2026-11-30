"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import { ChevronDown, Info } from "lucide-react"
import type { LeetCodeCalendar } from "@/app/actions/action"

const DAY = 86400
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// Same 4-step green scale LeetCode uses; empty days use the theme's secondary colour.
const LEVELS = ["bg-secondary", "bg-[#166534]", "bg-[#16a34a]", "bg-[#22c55e]", "bg-[#86efac]"]
const level = (n: number) => (n <= 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4)

const utcMidnight = (d: Date) => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 1000

type Cell = { ts: number; count: number } | null

function buildMonths(startTs: number, endTs: number, counts: Record<string, number>) {
  const months: { label: string; weeks: Cell[][] }[] = []
  const start = new Date(startTs * 1000)
  let y = start.getUTCFullYear()
  let m = start.getUTCMonth()

  while (Date.UTC(y, m, 1) / 1000 <= endTs) {
    const first = Date.UTC(y, m, 1) / 1000
    const daysInMonth = new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
    const offset = new Date(first * 1000).getUTCDay() // 0 = Sunday, first row
    const cells: Cell[] = Array(offset).fill(null)
    for (let d = 0; d < daysInMonth; d++) {
      const ts = first + d * DAY
      cells.push(ts < startTs || ts > endTs ? null : { ts, count: counts[String(ts)] ?? 0 })
    }
    while (cells.length % 7) cells.push(null)
    const weeks: Cell[][] = []
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
    months.push({ label: MONTHS[m], weeks })
    m++
    if (m === 12) {
      m = 0
      y++
    }
  }
  return months
}

export default function LeetCodeHeatmap({ data }: { data: LeetCodeCalendar }) {
  const [view, setView] = useState<"current" | number>("current")
  const scroller = useRef<HTMLDivElement>(null)
  const [tip, setTip] = useState<{ x: number; y: number; count: number; ts: number } | null>(null)

  // Fixed-position tooltip: hide it whenever the page or heatmap scrolls.
  useEffect(() => {
    if (!tip) return
    const hide = () => setTip(null)
    window.addEventListener("scroll", hide, { passive: true, capture: true })
    return () => window.removeEventListener("scroll", hide, { capture: true })
  }, [tip])

  const show = (e: React.MouseEvent<HTMLDivElement>, count: number, ts: number) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTip({ x: r.left + r.width / 2, y: r.top, count, ts })
  }

  const { months, total, activeDays, streak, streakLabel } = useMemo(() => {
    const merged: Record<string, number> = {}
    for (const y of data.years) Object.assign(merged, data.calendars[y])

    let startTs: number
    let endTs: number
    if (view === "current") {
      // Like LeetCode: the last 12 calendar months, ending today.
      const now = new Date()
      endTs = utcMidnight(now)
      startTs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11, 1) / 1000
    } else {
      startTs = Date.UTC(view, 0, 1) / 1000
      endTs = Date.UTC(view, 11, 31) / 1000
    }

    let total = 0
    let activeDays = 0
    for (const [ts, c] of Object.entries(merged)) {
      const t = Number(ts)
      if (t >= startTs && t <= endTs && c > 0) {
        total += c
        activeDays++
      }
    }

    const allTimeMax = Math.max(0, ...data.years.map((y) => data.streaks[y] ?? 0))
    return {
      months: buildMonths(startTs, endTs, merged),
      total,
      activeDays,
      streak: view === "current" ? allTimeMax : data.streaks[view] ?? 0,
      streakLabel: view === "current" ? "All-time max streak" : "Max streak",
    }
  }, [data, view])

  // Size the squares so the year fills the full width (header edge to dropdown edge).
  const [cell, setCell] = useState(10)
  const GAP = 2
  const MONTH_GAP = 6
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const cols = months.reduce((n, m) => n + m.weeks.length, 0)
    const fit = () => {
      const fixed = (cols - months.length) * GAP + (months.length - 1) * MONTH_GAP
      const size = (el.clientWidth - fixed) / cols
      setCell(Math.max(8, Math.min(18, Math.floor(size * 10) / 10)))
      // On narrow screens it scrolls: keep the latest month in view.
      el.scrollLeft = el.scrollWidth
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [months])

  const fmt = (ts: number) =>
    new Date(ts * 1000).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    })

  return (
    <div className="mt-6 py-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-base text-muted-foreground">
            <span className="text-xl font-semibold text-foreground">{total}</span>
            submissions in {view === "current" ? "the past one year" : view}
            <span title="Submissions are counted in UTC, like on LeetCode." className="cursor-help">
              <Info className="size-4" />
            </span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Total active days: <span className="font-medium text-foreground">{activeDays}</span>
            <span className="ml-5">
              {streakLabel}: <span className="font-medium text-foreground">{streak}</span>
            </span>
          </p>
        </div>

        <label className="relative">
          <span className="sr-only">Select year</span>
          <select
            value={String(view)}
            onChange={(e) => setView(e.target.value === "current" ? "current" : Number(e.target.value))}
            className="h-9 cursor-pointer appearance-none rounded-lg border bg-secondary py-1 pl-3 pr-9 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <option value="current">Current</option>
            {data.years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </label>
      </div>

      <div ref={scroller} className="mt-4 overflow-x-auto pb-1">
        <div className="mx-auto flex w-max" style={{ gap: MONTH_GAP }}>
          {months.map((month, mi) => (
            <div key={`${month.label}-${mi}`} className="flex flex-col items-center">
              <div className="flex" style={{ gap: GAP }}>
                {month.weeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col" style={{ gap: GAP }}>
                    {week.map((c, di) =>
                      c ? (
                        <div
                          key={di}
                          role="img"
                          aria-label={`${c.count} submissions on ${fmt(c.ts)}`}
                          onMouseEnter={(e) => show(e, c.count, c.ts)}
                          onMouseLeave={() => setTip(null)}
                          style={{ width: cell, height: cell, borderRadius: cell > 12 ? 3 : 2 }}
                          className={`cursor-pointer transition-[outline] hover:outline hover:outline-1 hover:outline-foreground/60 ${LEVELS[level(c.count)]}`}
                        />
                      ) : (
                        <div key={di} style={{ width: cell, height: cell }} />
                      )
                    )}
                  </div>
                ))}
              </div>
              <span className="mt-2 text-xs text-muted-foreground">{month.label}</span>
            </div>
          ))}
        </div>
      </div>

      {tip && (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-[60] -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border bg-popover px-3 py-2 text-center text-xs text-popover-foreground shadow-lg"
          style={{ left: tip.x, top: tip.y - 8 }}
        >
          <p className="font-semibold">
            {tip.count === 0 ? "No submissions" : `${tip.count} submission${tip.count === 1 ? "" : "s"}`}
          </p>
          <p className="mt-0.5 text-muted-foreground">{fmt(tip.ts)}</p>
          <span className="absolute left-1/2 top-full size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r bg-popover" />
        </div>
      )}
    </div>
  )
}
