"use client"

import { useEffect, useState } from "react"
import { Circle, GitBranch, Signal, Wifi } from "lucide-react"
import type { PreviewMode, ViewKey } from "./navbar"

const VIEW_LABELS: Record<ViewKey, string> = {
  automation: "Automation Playground",
  preview: "Preview",
  fastnote: "Fast-Note",
  diagram: "Playground Diagram",
}

export function StatusBar({ view, previewMode }: { view: ViewKey; previewMode: PreviewMode }) {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const update = () => {
      const d = new Date()
      setTime(
        d.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  const label = view === "preview" ? `Preview · ${previewMode.toUpperCase()}` : VIEW_LABELS[view]

  return (
    <footer className="relative z-30 flex h-7 shrink-0 items-center justify-between border-t border-border/80 bg-card/80 px-3 font-mono text-[11px] text-muted-foreground backdrop-blur-md">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5">
          <Circle className="h-2 w-2 fill-primary text-primary" />
          <span className="uppercase tracking-wider">{label}</span>
        </span>
        <span className="hidden items-center gap-1.5 sm:flex">
          <GitBranch className="h-3 w-3" />
          main
        </span>
      </div>
      
      <div className="absolute left-1/2 -translate-x-1/2 hidden text-[10px] sm:block">
        Copyright &copy; 2026 dynamicdev_ All Rights Reserved. | watchdocs.
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-1.5 sm:flex">
          <Wifi className="h-3 w-3" />
          Online
        </span>
        <span className="flex items-center gap-1.5">
          <Signal className="h-3 w-3" />
          v1.0.0
        </span>
        <span suppressHydrationWarning>{time || "--:--:--"}</span>
      </div>
    </footer>
  )
}
