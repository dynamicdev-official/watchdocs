"use client"

import { useState } from "react"
import { Navbar, type ViewKey } from "@/components/watchdocs/navbar"
import { StatusBar } from "@/components/watchdocs/status-bar"
import { AutomationPlayground } from "@/components/watchdocs/automation-playground"
import { PreviewView } from "@/components/watchdocs/preview-view"
import { FastNote } from "@/components/watchdocs/fast-note"
import { PlaygroundDiagram } from "@/components/watchdocs/playground-diagram"

export default function Page() {
  const [view, setView] = useState<ViewKey>("automation")
  const [previewMode, setPreviewMode] = useState<"markdown" | "html">("markdown")

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-background text-foreground">
      <Navbar
        view={view}
        previewMode={previewMode}
        onViewChange={(v, mode) => {
          setView(v)
          if (mode) setPreviewMode(mode)
        }}
      />
      <main className="relative flex-1 overflow-hidden">
        {view === "automation" && <AutomationPlayground />}
        {view === "preview" && <PreviewView mode={previewMode} onModeChange={setPreviewMode} />}
        {view === "fastnote" && <FastNote />}
        {view === "diagram" && <PlaygroundDiagram />}
      </main>
      <StatusBar view={view} previewMode={previewMode} />
    </div>
  )
}
