"use client"

import { useEffect, useRef, useState } from "react"
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  List,
  ListOrdered,
  Minus,
  Plus,
  Save,
  Share2,
  Underline,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const FONT_OPTIONS = [
  { label: "Sarabun", value: "var(--font-sarabun), 'Sarabun', sans-serif" },
  { label: "Prompt", value: "var(--font-prompt), 'Prompt', sans-serif" },
  { label: "Inter", value: "Inter, system-ui, sans-serif" },
  { label: "Arial", value: "Arial, Helvetica, sans-serif" },
  { label: "Serif", value: "Georgia, 'Times New Roman', serif" },
  { label: "Mono", value: "var(--font-mono), monospace" },
]

export function FastNote() {
  const editorRef = useRef<HTMLDivElement>(null)
  const [fontFamily, setFontFamily] = useState(FONT_OPTIONS[0].value)
  const [fontSize, setFontSize] = useState(16)
  const [align, setAlign] = useState<"left" | "center" | "right">("left")
  const [active, setActive] = useState({ bold: false, italic: false, underline: false })

  // initialize content once
  useEffect(() => {
    if (editorRef.current && !editorRef.current.innerHTML) {
      editorRef.current.innerHTML = `<h3>📝 WatchDocs Field Notes // by dynamicdev_</h3>
<hr>
<h4>Site Survey & Infrastructure Log · Zone A</h4>
<p>Welcome to your rapid notation workspace. Designed for field engineers to quickly jot down network configs, IP ranges, and hardware deployment notes.</p>
<p>📌 <b>Example Survey Checklist - Server Room:</b></p>
<ul>
  <li>[ ] Verify Core Router uplink status & throughput.</li>
  <li>[ ] Check PoE Switch port availability for CCTV-01 to CCTV-04.</li>
  <li>[ ] Measure cable run distance (Cat6) to the main lobby.</li>
  <li>[ ] Test NVR storage array health and retention policy.</li>
  <li>[ ] Document IP scheme for Management VLAN.</li>
</ul>
<blockquote><i>"Network infrastructure isn't just cables; it's the central nervous system of the organization."</i></blockquote>
<p style="color: #ef4444;"><b>⚠️ READY TO DEPLOY:</b> Highlight and delete this placeholder text (or hit the Clear button) to start logging your actual field data. Clean the slate and get to work!</p>`
    }
  }, [])

  const exec = (cmd: string, value?: string) => {
    editorRef.current?.focus()
    document.execCommand(cmd, false, value)
    refreshActive()
  }

  const refreshActive = () => {
    try {
      setActive({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
      })
    } catch {
      // ignore
    }
  }

  const handleAlign = (a: "left" | "center" | "right") => {
    setAlign(a)
    exec(a === "left" ? "justifyLeft" : a === "center" ? "justifyCenter" : "justifyRight")
  }

  const handleSave = () => {
    const html = editorRef.current?.innerHTML ?? ""
    const blob = new Blob(
      [
        `<!doctype html><html><head><meta charset="utf-8"><title>Fast-Note</title></head><body style="font-family:${fontFamily};font-size:${fontSize}px;text-align:${align};padding:2rem;">${html}</body></html>`,
      ],
      { type: "text/html" },
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `fast-note-${Date.now()}.html`
    a.click()
    URL.revokeObjectURL(url)
    toast.success("Note saved to device")
  }

  const handleShare = async () => {
    const text = editorRef.current?.innerText ?? ""
    try {
      if (navigator.share) {
        await navigator.share({ title: "WatchDocs Fast-Note", text })
      } else {
        await navigator.clipboard.writeText(text)
        toast.success("Note copied to clipboard")
      }
    } catch {
      toast.error("Unable to share")
    }
  }

  return (
    <div className="flex h-full w-full flex-col bg-background">
      {/* Toolbar */}
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-1.5 border-b border-border bg-card/80 px-2 py-2 backdrop-blur md:gap-2 md:px-4">
        {/* Font family */}
        <Select value={fontFamily} onValueChange={setFontFamily}>
          <SelectTrigger className="h-8 w-[110px] text-xs md:w-[140px]">
            <SelectValue placeholder="Font" />
          </SelectTrigger>
          <SelectContent>
            {FONT_OPTIONS.map((f) => (
              <SelectItem key={f.value} value={f.value} style={{ fontFamily: f.value }}>
                {f.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Font size */}
        <div className="flex items-center gap-0.5 rounded-md border border-border bg-background/60 px-1 py-0.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => setFontSize((s) => Math.max(10, s - 1))}
            aria-label="Decrease font size"
          >
            <Minus className="h-3 w-3" />
          </Button>
          <span className="w-8 text-center font-mono text-[11px] tabular-nums">{fontSize}</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => setFontSize((s) => Math.min(36, s + 1))}
            aria-label="Increase font size"
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>

        <div className="hidden h-5 w-px bg-border md:block" />

        {/* Formatting */}
        <ToolbarToggle
          active={active.bold}
          onClick={() => exec("bold")}
          label="Bold"
          icon={<Bold className="h-3.5 w-3.5" />}
        />
        <ToolbarToggle
          active={active.italic}
          onClick={() => exec("italic")}
          label="Italic"
          icon={<Italic className="h-3.5 w-3.5" />}
        />
        <ToolbarToggle
          active={active.underline}
          onClick={() => exec("underline")}
          label="Underline"
          icon={<Underline className="h-3.5 w-3.5" />}
        />

        <div className="hidden h-5 w-px bg-border md:block" />

        {/* Alignment */}
        <ToolbarToggle
          active={align === "left"}
          onClick={() => handleAlign("left")}
          label="Align left"
          icon={<AlignLeft className="h-3.5 w-3.5" />}
        />
        <ToolbarToggle
          active={align === "center"}
          onClick={() => handleAlign("center")}
          label="Align center"
          icon={<AlignCenter className="h-3.5 w-3.5" />}
        />
        <ToolbarToggle
          active={align === "right"}
          onClick={() => handleAlign("right")}
          label="Align right"
          icon={<AlignRight className="h-3.5 w-3.5" />}
        />

        <div className="hidden h-5 w-px bg-border md:block" />

        <ToolbarToggle
          active={false}
          onClick={() => exec("insertUnorderedList")}
          label="Bulleted list"
          icon={<List className="h-3.5 w-3.5" />}
        />
        <ToolbarToggle
          active={false}
          onClick={() => exec("insertOrderedList")}
          label="Numbered list"
          icon={<ListOrdered className="h-3.5 w-3.5" />}
        />

        <div className="ml-auto hidden items-center gap-2 font-mono text-[11px] text-muted-foreground md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Autosaved locally
        </div>
      </div>

      {/* Document area */}
      <div className="min-h-0 flex-1 overflow-auto thin-scrollbar pb-24 md:pb-28">
        <div className="mx-auto w-full max-w-3xl px-3 py-4 md:px-8 md:py-10">
          <div className="rounded-lg border border-border bg-card shadow-sm">
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onKeyUp={refreshActive}
              onMouseUp={refreshActive}
              className={cn(
                "min-h-[60vh] w-full rounded-lg px-5 py-6 outline-none md:min-h-[70vh] md:px-10 md:py-12",
              )}
              style={{
                fontFamily,
                fontSize: `${fontSize}px`,
                lineHeight: 1.6,
                textAlign: align,
              }}
            />
          </div>
          <div className="mt-3 px-1 font-mono text-[11px] text-muted-foreground">
            Tip: Tap the toolbar to format. Use floating buttons to save or share.
          </div>
        </div>
      </div>

      {/* Floating action buttons (bottom) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center px-3 md:bottom-8">
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-border bg-card/95 p-1 shadow-lg backdrop-blur sm:gap-2 sm:p-1.5">
          <Button size="sm" variant="ghost" className="h-9 gap-2 rounded-full px-3" onClick={handleSave}>
            <Save className="h-4 w-4" />
            <span className="hidden sm:inline">Save to Device</span>
            <span className="sm:hidden">Save</span>
          </Button>
          <div className="h-5 w-px bg-border" />
          <Button size="sm" className="h-9 gap-2 rounded-full px-3" onClick={handleShare}>
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">Share Note</span>
            <span className="sm:hidden">Share</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

function ToolbarToggle({
  active,
  onClick,
  label,
  icon,
}: {
  active: boolean
  onClick: () => void
  label: string
  icon: React.ReactNode
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={label}
      aria-pressed={active}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={cn(
        "h-8 w-8",
        active && "border border-primary/40 bg-primary/10 text-primary hover:bg-primary/15",
      )}
    >
      {icon}
    </Button>
  )
}
