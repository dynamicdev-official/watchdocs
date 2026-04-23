"use client"

import { useMemo, useState } from "react"
import { Code2, Download, Eye, FileText, Minus, Plus, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'
const INITIAL_MARKDOWN = `<div align="center">

<!-- Organization Logo -->
<img src="https://raw.githubusercontent.com/dynamicdev-jamesdynamicdev/dynamicdev-jamesdynamicdev/main/dynamicdev.png" width="240" alt="dynamicdev_ logo">

<!-- Typing Animation -->
<a href="https://git.io/typing-svg"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=26&duration=3000&pause=1000&color=B03A2E&center=true&vCenter=true&width=820&lines=👋+WatchDocs+%E2%80%94+Engineer+Workspace;Automation+%E2%80%A2+Preview+%E2%80%A2+Notes+%E2%80%A2+Diagram;Site+Survey+Tooling+for+Network+%26+CCTV" alt="WatchDocs banner"/></a>

<br>

<p>
  <img src="https://img.shields.io/badge/Version-1.0.0-B03A2E?style=for-the-badge&labelColor=1a1a1a" />
  <img src="https://img.shields.io/badge/Status-Production-4CAF50?style=for-the-badge&labelColor=1a1a1a" />
  <img src="https://img.shields.io/badge/Stack-Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Runtime-Node_20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Container-Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
</p>

<p>
  <img src="https://img.shields.io/badge/Field-IT_Infrastructure_%26_Network-00B4D8?style=flat-square&labelColor=1a1a1a" />
  <img src="https://img.shields.io/badge/Location-Bangkok%2C_Thailand-FF6B6B?style=flat-square&labelColor=1a1a1a" />
  <a href="mailto:support@dynamicdev.asia"><img src="https://img.shields.io/badge/Support-support%40dynamicdev.asia-D14836?style=flat-square&logo=gmail&logoColor=white" /></a>
  <a href="https://github.com/dynamicdev-official"><img src="https://img.shields.io/badge/Org-dynamicdev--official-181717?style=flat-square&logo=github&logoColor=white" /></a>
</p>

</div>

---

## Clean this canvas for using Your Markdown Preview ....`

const INITIAL_HTML = `<div style="font-family: 'Courier New', Courier, monospace; background-color: #0a0a0a; color: #e5e5e5; padding: 2rem; border-radius: 12px; border: 1px solid #262626; box-shadow: 0 4px 20px rgba(220, 38, 38, 0.15);">
  <h1 style="color: #dc2626; border-bottom: 2px solid #dc2626; padding-bottom: 10px; text-transform: uppercase;">⚡ dynamicdev_ HTML Engine</h1>
  <p style="font-size: 1.1rem; color: #a3a3a3;">Welcome to the WatchDocs live rendering environment. Engineered specifically for Network Admins & Developers.</p>

  <div style="background-color: #171717; padding: 1rem; border-left: 4px solid #dc2626; margin: 1.5rem 0; border-radius: 0 8px 8px 0;">
    <strong style="color: #fff;">System Status:</strong> <span style="color: #22c55e;">Online</span><br>
    <strong style="color: #fff;">Core Module:</strong> Real-time UI/UX Parsing
  </div>

  <h3 style="color: #fff;">Quick Actions:</h3>
  <ul style="color: #d4d4d4; line-height: 1.8;">
    <li>Test custom UI components & Network Dashboards.</li>
    <li>Draft email templates or automated system reports.</li>
    <li>Preview raw HTML exports directly from NVR/Router logs.</li>
  </ul>

  <button style="padding: 12px 24px; font-weight: bold; font-family: monospace; letter-spacing: 1px; background-color: #dc2626; color: #fff; border: none; border-radius: 6px; cursor: pointer; margin-top: 15px; box-shadow: 0 0 10px rgba(220, 38, 38, 0.5);">
    RUN SYSTEM DIAGNOSTIC
  </button>

  <hr style="border: 0; border-top: 1px dashed #404040; margin: 2rem 0;">

  <p style="color: #ef4444; font-style: italic; font-weight: bold;">
    🚀 ACTION REQUIRED: To start your actual workspace, click "Clear Canvas" or delete this placeholder code. Let's get to work!
  </p>
</div>`

export function PreviewView({
  mode,
  onModeChange,
}: {
  mode: "markdown" | "html"
  onModeChange: (m: "markdown" | "html") => void
}) {
  const [markdown, setMarkdown] = useState(INITIAL_MARKDOWN)
  const [html, setHtml] = useState(INITIAL_HTML)
  const [fontSize, setFontSize] = useState(14)

  const value = mode === "markdown" ? markdown : html
  const onChange = mode === "markdown" ? setMarkdown : setHtml

  const handleExport = () => {
    const ext = mode === "markdown" ? "md" : "html"
    const blob = new Blob([value], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `watchdocs-preview.${ext}`
    a.click()
    URL.revokeObjectURL(url)
    toast.success(`Exported as .${ext}`)
  }

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "WatchDocs Preview",
          text: value.slice(0, 500),
        })
      } else {
        await navigator.clipboard.writeText(value)
        toast.success("Copied content to clipboard")
      }
    } catch {
      toast.error("Unable to share")
    }
  }

  return (
    <div className="flex h-full w-full flex-col">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-card/60 px-3 py-2 backdrop-blur">
        <Tabs value={mode} onValueChange={(v) => onModeChange(v as "markdown" | "html")}>
          <TabsList className="h-8">
            <TabsTrigger value="markdown" className="gap-1.5 text-xs">
              <FileText className="h-3.5 w-3.5" />
              Markdown
            </TabsTrigger>
            <TabsTrigger value="html" className="gap-1.5 text-xs">
              <Code2 className="h-3.5 w-3.5" />
              HTML
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Middle: font size */}
        <div className="mx-auto flex items-center gap-1 rounded-md border border-border bg-background/60 px-1 py-0.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setFontSize((s) => Math.max(10, s - 1))}
            aria-label="Decrease font size"
          >
            <Minus className="h-3.5 w-3.5" />
          </Button>
          <span className="w-12 text-center font-mono text-xs tabular-nums">{fontSize}px</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setFontSize((s) => Math.min(28, s + 1))}
            aria-label="Increase font size"
          >
            <Plus className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" className="h-8 gap-1.5" onClick={handleExport}>
            <Download className="h-3.5 w-3.5" />
            Export
          </Button>
          <Button size="sm" className="h-8 gap-1.5" onClick={handleShare}>
            <Share2 className="h-3.5 w-3.5" />
            Share
          </Button>
        </div>
      </div>

      {/* Split panes */}
      <div className="min-h-0 flex-1">
        <ResizablePanelGroup direction="horizontal" className="hidden h-full md:flex">
          <ResizablePanel defaultSize={50} minSize={25}>
            <EditorPane value={value} onChange={onChange} fontSize={fontSize} mode={mode} />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50} minSize={25}>
            <PreviewPane content={value} mode={mode} fontSize={fontSize} />
          </ResizablePanel>
        </ResizablePanelGroup>

        {/* Mobile: stacked */}
        <div className="flex h-full flex-col md:hidden">
          <div className="h-1/2 min-h-0 border-b border-border">
            <EditorPane value={value} onChange={onChange} fontSize={fontSize} mode={mode} />
          </div>
          <div className="h-1/2 min-h-0">
            <PreviewPane content={value} mode={mode} fontSize={fontSize} />
          </div>
        </div>
      </div>
    </div>
  )
}

function EditorPane({
  value,
  onChange,
  fontSize,
  mode,
}: {
  value: string
  onChange: (v: string) => void
  fontSize: number
  mode: "markdown" | "html"
}) {
  return (
    <div className="flex h-full flex-col bg-background">
      <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
        <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          <Code2 className="h-3 w-3" />
          Editor · {mode}
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">
          {value.length} chars
        </span>
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "min-h-0 flex-1 resize-none rounded-none border-0 bg-transparent font-mono shadow-none focus-visible:ring-0",
          "thin-scrollbar",
        )}
        style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
        spellCheck={false}
      />
    </div>
  )
}

function PreviewPane({ content, mode, fontSize }: { content: string; mode: "markdown" | "html"; fontSize: number }) {
  return (
    <div className="flex h-full flex-col bg-card/30">
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        <Eye className="h-3 w-3" />
        Rendered
      </div>
      <ScrollArea className="min-h-0 flex-1">
        <div
          className="prose-preview px-4 py-4"
          style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
        >
          {mode === "markdown" ? (
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
              {content}
            </ReactMarkdown>
          ) : (
            <div dangerouslySetInnerHTML={{ __html: content }} />
          )}
        </div>
      </ScrollArea>
      <style jsx>{`
        .prose-preview :global(h1) {
          font-size: 1.6em;
          font-weight: 700;
          margin: 0.4em 0 0.4em;
          color: var(--foreground);
        }
        .prose-preview :global(h2) {
          font-size: 1.3em;
          font-weight: 600;
          margin: 0.8em 0 0.4em;
          color: var(--foreground);
        }
        .prose-preview :global(h3) {
          font-size: 1.1em;
          font-weight: 600;
          margin: 0.6em 0 0.3em;
        }
        .prose-preview :global(p) {
          margin: 0.5em 0;
          color: var(--foreground);
        }
        .prose-preview :global(ul) {
          list-style: disc;
          padding-left: 1.25rem;
          margin: 0.5em 0;
        }
        .prose-preview :global(ol) {
          list-style: decimal;
          padding-left: 1.25rem;
          margin: 0.5em 0;
        }
        .prose-preview :global(li) {
          margin: 0.15em 0;
        }
        .prose-preview :global(code) {
          font-family: var(--font-mono);
          background: var(--muted);
          padding: 0.1em 0.35em;
          border-radius: 4px;
          font-size: 0.9em;
        }
        .prose-preview :global(pre) {
          background: var(--muted);
          padding: 0.75rem;
          border-radius: 8px;
          overflow-x: auto;
          border: 1px solid var(--border);
        }
        .prose-preview :global(pre code) {
          background: transparent;
          padding: 0;
        }
        .prose-preview :global(blockquote) {
          border-left: 3px solid var(--primary);
          padding-left: 0.75rem;
          color: var(--muted-foreground);
          font-style: italic;
          margin: 0.5em 0;
        }
        .prose-preview :global(hr) {
          border: 0;
          border-top: 1px solid var(--border);
          margin: 1em 0;
        }
        .prose-preview :global(a) {
          color: var(--primary);
          text-decoration: underline;
        }
        .prose-preview :global(strong) {
          font-weight: 700;
        }
        .prose-preview :global(em) {
          font-style: italic;
        }
        .prose-preview :global(img) {
          display: inline-block;
          margin: 0 4px 4px 0;
          vertical-align: middle;
        }
      `}</style>
    </div>
  )
}

