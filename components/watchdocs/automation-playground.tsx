"use client"

import type React from "react"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  Calendar,
  Code2,
  Database,
  Filter,
  GitBranch,
  Globe,
  ChevronLeft,
  ChevronRight,
  Hand,
  HandMetal,
  Layers,
  Lock,
  Mail,
  MousePointer2,
  Play,
  Plus,
  PlugZap,
  Save,
  Send,
  Settings2,
  Share2,
  Sparkles,
  Trash2,
  Unlock,
  Variable,
  Webhook,
  X,
  ZoomIn,
  ZoomOut,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"

/* ------------------------------------------------------------------ */
/*  Node types and palette                                            */
/* ------------------------------------------------------------------ */

type NodeKind = "start" | "process" | "output"

type NodeType =
  | "http"
  | "webhook"
  | "schedule"
  | "manual"
  | "script"
  | "condition"
  | "transform"
  | "response"
  | "save"
  | "share"
  | "email"
  | "database"

interface PaletteItemDef {
  type: NodeType
  label: string
  icon: LucideIcon
  kind: NodeKind
  description: string
}

const PALETTE: Record<NodeKind, { title: string; items: PaletteItemDef[] }> = {
  start: {
    title: "Start",
    items: [
      { type: "http", label: "HTTP Request", icon: Globe, kind: "start", description: "Trigger on HTTP call" },
      { type: "webhook", label: "Webhook", icon: Webhook, kind: "start", description: "Listen for webhooks" },
      { type: "schedule", label: "Schedule", icon: Calendar, kind: "start", description: "Cron-based trigger" },
      { type: "manual", label: "Manual Trigger", icon: Hand, kind: "start", description: "Run on demand" },
    ],
  },
  process: {
    title: "Process",
    items: [
      { type: "script", label: "Custom Script", icon: Code2, kind: "process", description: "Run custom JS/TS" },
      { type: "condition", label: "Condition", icon: GitBranch, kind: "process", description: "If / Else branch" },
      { type: "transform", label: "Transform", icon: Filter, kind: "process", description: "Map & filter data" },
    ],
  },
  output: {
    title: "Output",
    items: [
      { type: "response", label: "Response", icon: Send, kind: "output", description: "Return HTTP result" },
      { type: "save", label: "Save Device", icon: Save, kind: "output", description: "Persist to disk" },
      { type: "share", label: "Share", icon: Share2, kind: "output", description: "Send to channel" },
      { type: "email", label: "Email", icon: Mail, kind: "output", description: "Send email notification" },
      { type: "database", label: "Database", icon: Database, kind: "output", description: "Write to DB" },
    ],
  },
}

const TYPE_META: Record<NodeType, { label: string; icon: LucideIcon; kind: NodeKind }> = Object.fromEntries(
  Object.values(PALETTE).flatMap((g) => g.items.map((i) => [i.type, { label: i.label, icon: i.icon, kind: i.kind }])),
) as Record<NodeType, { label: string; icon: LucideIcon; kind: NodeKind }>

/* ------------------------------------------------------------------ */
/*  Config shapes per node type                                       */
/* ------------------------------------------------------------------ */

type NodeConfig = Record<string, string>

const DEFAULT_CONFIG: Record<NodeType, NodeConfig> = {
  http: { method: "POST", url: "https://api.example.com/events", timeout: "30", auth: "bearer" },
  webhook: { path: "/hooks/incoming", method: "POST", secret: "whsec_***" },
  schedule: { cron: "*/15 * * * *", timezone: "UTC" },
  manual: { name: "Manual run" },
  script: { language: "javascript", code: "return { ok: true, payload: $input }" },
  condition: { variable: "$input.status", operator: "equals", value: "ok" },
  transform: { mapping: '{\n  "id": "$input.id",\n  "at": "$input.createdAt"\n}' },
  response: { status: "200", contentType: "application/json", body: '{ "ok": true }' },
  save: { path: "logs/run-{id}.json", format: "json" },
  share: { channel: "#ops", message: "Workflow {name} finished" },
  email: { to: "ops@example.com", subject: "Workflow report", template: "summary" },
  database: { connection: "primary", table: "events", operation: "insert" },
}

interface Variable {
  name: string
  value: string
}

interface CanvasNode {
  id: string
  type: NodeType
  x: number
  y: number
  label: string
  config: NodeConfig
  variables: Variable[]
}

interface Edge {
  id: string
  from: string
  to: string
}

const NODE_W = 240
const NODE_H = 84

/* ------------------------------------------------------------------ */
/*  Seed workflow                                                     */
/* ------------------------------------------------------------------ */

const SEED_NODES: CanvasNode[] = [
  {
    id: "n1",
    type: "webhook",
    x: 60,
    y: 120,
    label: "Incoming Event",
    config: { ...DEFAULT_CONFIG.webhook },
    variables: [{ name: "payload", value: "$body" }],
  },
  {
    id: "n2",
    type: "condition",
    x: 380,
    y: 60,
    label: "Status Check",
    config: { variable: "$payload.status", operator: "equals", value: "ok" },
    variables: [],
  },
  {
    id: "n3",
    type: "script",
    x: 380,
    y: 240,
    label: "Normalize",
    config: { language: "javascript", code: "return { id: $payload.id, ts: Date.now() }" },
    variables: [{ name: "normalized", value: "$output" }],
  },
  {
    id: "n4",
    type: "response",
    x: 720,
    y: 60,
    label: "Return 200",
    config: { status: "200", contentType: "application/json", body: '{ "accepted": true }' },
    variables: [],
  },
  {
    id: "n5",
    type: "database",
    x: 720,
    y: 240,
    label: "Write Events",
    config: { connection: "primary", table: "events", operation: "insert" },
    variables: [],
  },
  {
    id: "n6",
    type: "share",
    x: 1040,
    y: 150,
    label: "Notify Ops",
    config: { channel: "#ops", message: "Event {id} processed" },
    variables: [],
  },
]

const SEED_EDGES: Edge[] = [
  { id: "e1", from: "n1", to: "n2" },
  { id: "e2", from: "n1", to: "n3" },
  { id: "e3", from: "n2", to: "n4" },
  { id: "e4", from: "n3", to: "n5" },
  { id: "e5", from: "n4", to: "n6" },
  { id: "e6", from: "n5", to: "n6" },
]

/* ------------------------------------------------------------------ */
/*  Main component                                                    */
/* ------------------------------------------------------------------ */

export function AutomationPlayground() {
  const [nodes, setNodes] = useState<CanvasNode[]>(SEED_NODES)
  const [edges, setEdges] = useState<Edge[]>(SEED_EDGES)
  const [selectedId, setSelectedId] = useState<string | null>("n1")
  const [zoom, setZoom] = useState(100)
  const [panLocked, setPanLocked] = useState(false)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [linkingFrom, setLinkingFrom] = useState<string | null>(null)
  const [inspectorOpen, setInspectorOpen] = useState(false)
  const [inspectorCollapsed, setInspectorCollapsed] = useState(false)

  const viewportRef = useRef<HTMLDivElement>(null)
  const scale = zoom / 100
  const selected = nodes.find((n) => n.id === selectedId) ?? null

  /* ---------- Palette actions ---------- */

  const addNode = useCallback(
    (def: PaletteItemDef) => {
      const id = `n${Date.now()}`
      const rect = viewportRef.current?.getBoundingClientRect()
      const centerX = rect ? (rect.width / 2 - pan.x) / scale - NODE_W / 2 : 400
      const centerY = rect ? (rect.height / 2 - pan.y) / scale - NODE_H / 2 : 200
      const node: CanvasNode = {
        id,
        type: def.type,
        x: Math.max(20, centerX + Math.random() * 40 - 20),
        y: Math.max(20, centerY + Math.random() * 40 - 20),
        label: def.label,
        config: { ...DEFAULT_CONFIG[def.type] },
        variables: [],
      }
      setNodes((prev) => [...prev, node])
      setSelectedId(id)
      setInspectorOpen(true)
      toast.success(`${def.label} added`)
    },
    [pan.x, pan.y, scale],
  )

  /* ---------- Node interactions ---------- */

  const updateNode = useCallback((id: string, patch: Partial<CanvasNode>) => {
    setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)))
  }, [])

  const updateConfig = useCallback((id: string, key: string, value: string) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, config: { ...n.config, [key]: value } } : n)),
    )
  }, [])

  const deleteNode = useCallback((id: string) => {
    setNodes((prev) => prev.filter((n) => n.id !== id))
    setEdges((prev) => prev.filter((e) => e.from !== id && e.to !== id))
    setSelectedId(null)
    toast.info("Node removed")
  }, [])

  const duplicateNode = useCallback((id: string) => {
    setNodes((prev) => {
      const src = prev.find((n) => n.id === id)
      if (!src) return prev
      const copy: CanvasNode = {
        ...src,
        id: `n${Date.now()}`,
        x: src.x + 40,
        y: src.y + 40,
        label: `${src.label} copy`,
      }
      return [...prev, copy]
    })
    toast.success("Node duplicated")
  }, [])

  const startLinking = useCallback((id: string) => setLinkingFrom(id), [])

  const finishLinking = useCallback(
    (toId: string) => {
      if (!linkingFrom || linkingFrom === toId) {
        setLinkingFrom(null)
        return
      }
      const exists = edges.some((e) => e.from === linkingFrom && e.to === toId)
      if (!exists) {
        setEdges((prev) => [...prev, { id: `e${Date.now()}`, from: linkingFrom, to: toId }])
        toast.success("Connection created")
      }
      setLinkingFrom(null)
    },
    [edges, linkingFrom],
  )

  /* ---------- Node drag (pointer events, mouse + touch) ---------- */

  const dragState = useRef<{
    id: string
    startX: number
    startY: number
    origX: number
    origY: number
  } | null>(null)

  const onNodePointerDown = (e: React.PointerEvent<HTMLDivElement>, node: CanvasNode) => {
    if ((e.target as HTMLElement).closest("[data-no-drag]")) return
    e.stopPropagation()
    setSelectedId(node.id)
    dragState.current = {
      id: node.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: node.x,
      origY: node.y,
    }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }

  const onNodePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = dragState.current
    if (!s) return
    const dx = (e.clientX - s.startX) / scale
    const dy = (e.clientY - s.startY) / scale
    setNodes((prev) =>
      prev.map((n) => (n.id === s.id ? { ...n, x: s.origX + dx, y: s.origY + dy } : n)),
    )
  }

  const onNodePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragState.current = null
    try {
      ;(e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)
    } catch {
      /* noop */
    }
  }

  /* ---------- Canvas pan drag ---------- */

  const panState = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(
    null,
  )

  const onCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (panLocked) return
    if ((e.target as HTMLElement).closest("[data-node]")) return
    setSelectedId(null)
    panState.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }

  const onCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = panState.current
    if (!s) return
    setPan({ x: s.origX + (e.clientX - s.startX), y: s.origY + (e.clientY - s.startY) })
  }

  const onCanvasPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    panState.current = null
    try {
      ;(e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)
    } catch {
      /* noop */
    }
  }

  /* ---------- Keyboard: delete selected ---------- */

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "Delete" || e.key === "Backspace") && selectedId) {
        const target = e.target as HTMLElement
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
          return
        e.preventDefault()
        deleteNode(selectedId)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [selectedId, deleteNode])

  /* ---------- Auto-open inspector on selection (mobile) ---------- */

  useEffect(() => {
    if (selectedId && typeof window !== "undefined" && window.innerWidth < 1024) {
      setInspectorOpen(true)
    }
  }, [selectedId])

  const resetView = () => {
    setZoom(100)
    setPan({ x: 0, y: 0 })
  }

  const runWorkflow = () => toast.success(`Test run queued · ${nodes.length} nodes · ${edges.length} edges`)
  const saveWorkflow = () =>
    toast.success("Workflow saved", { description: `${nodes.length} nodes · ${edges.length} edges` })
  const clearCanvas = () => {
    setNodes([])
    setEdges([])
    setSelectedId(null)
    toast.success("Canvas cleared")
  }

  /* ---------- Render ---------- */

  return (
    <div className="flex h-full w-full">
      {/* Desktop: Left palette sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar md:flex">
        <PaletteContent onAdd={addNode} />
      </aside>

      {/* Main canvas area */}
      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-background">
        {/* Top toolbar */}
        <div className="absolute left-3 right-3 top-3 z-20 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {/* Mobile palette */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1.5 md:hidden">
                  <PlugZap className="h-4 w-4" />
                  Nodes
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[85vw] max-w-[300px] p-0">
                <SheetHeader className="px-4 pt-4">
                  <SheetTitle className="font-mono">Node Palette</SheetTitle>
                </SheetHeader>
                <PaletteContent onAdd={addNode} />
              </SheetContent>
            </Sheet>

            <Badge variant="outline" className="gap-1.5 border-primary/40 bg-primary/10 text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Live Workflow
            </Badge>
            <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
              {nodes.length} nodes · {edges.length} edges
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Button variant="outline" size="sm" className="h-8 gap-1.5 text-red-500 hover:bg-red-500/10 hover:text-red-600" onClick={clearCanvas}>
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </Button>
            <Button variant="outline" size="sm" className="h-8 gap-1.5" onClick={saveWorkflow}>
              <Save className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Save</span>
            </Button>
            <Button size="sm" className="h-8 gap-1.5" onClick={runWorkflow}>
              <Play className="h-3.5 w-3.5" />
              Run
            </Button>
            {/* Mobile inspector toggle */}
            <Sheet open={inspectorOpen} onOpenChange={setInspectorOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1.5 lg:hidden">
                  <Settings2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Inspect</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[92vw] max-w-[380px] p-0 sm:w-[380px]">
                <SheetHeader className="px-4 pt-4">
                  <SheetTitle className="font-mono">Inspector</SheetTitle>
                </SheetHeader>
                <InspectorContent
                  node={selected}
                  onLabelChange={(v) => selected && updateNode(selected.id, { label: v })}
                  onConfigChange={(k, v) => selected && updateConfig(selected.id, k, v)}
                  onVariablesChange={(vars) => selected && updateNode(selected.id, { variables: vars })}
                  onDelete={() => selected && deleteNode(selected.id)}
                  onDuplicate={() => selected && duplicateNode(selected.id)}
                  onStartLink={() => selected && startLinking(selected.id)}
                />
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Canvas viewport */}
        <div
          ref={viewportRef}
          className={cn(
            "relative flex-1 touch-none select-none overflow-hidden",
            panLocked ? "cursor-default" : "cursor-grab active:cursor-grabbing",
          )}
          onPointerDown={onCanvasPointerDown}
          onPointerMove={onCanvasPointerMove}
          onPointerUp={onCanvasPointerUp}
          onPointerCancel={onCanvasPointerUp}
        >
          {/* Grid that pans with the canvas */}
          <div
            className="canvas-grid-lg absolute inset-0"
            style={{
              backgroundPosition: `${pan.x}px ${pan.y}px`,
            }}
          />

          {/* Transform container */}
          <div
            className="absolute left-0 top-0 origin-top-left"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
              width: 2400,
              height: 1600,
            }}
          >
            {/* Edges */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              width={2400}
              height={1600}
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="arrow-head"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
                </marker>
              </defs>
              {edges.map((edge) => {
                const a = nodes.find((n) => n.id === edge.from)
                const b = nodes.find((n) => n.id === edge.to)
                if (!a || !b) return null
                const x1 = a.x + NODE_W
                const y1 = a.y + NODE_H / 2
                const x2 = b.x
                const y2 = b.y + NODE_H / 2
                const mx = (x1 + x2) / 2
                const d = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`
                return (
                  <path
                    key={edge.id}
                    d={d}
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="1.75"
                    strokeDasharray="5 4"
                    markerEnd="url(#arrow-head)"
                    opacity="0.85"
                  />
                )
              })}
            </svg>

            {/* Nodes */}
            {nodes.map((node) => (
              <NodeCard
                key={node.id}
                node={node}
                selected={node.id === selectedId}
                linkingActive={linkingFrom !== null}
                isLinkingFrom={linkingFrom === node.id}
                onPointerDown={(e) => onNodePointerDown(e, node)}
                onPointerMove={onNodePointerMove}
                onPointerUp={onNodePointerUp}
                onStartLink={() => startLinking(node.id)}
                onFinishLink={() => finishLinking(node.id)}
                onDelete={() => deleteNode(node.id)}
              />
            ))}
          </div>

          {/* Linking hint */}
          {linkingFrom && (
            <div className="pointer-events-none absolute left-1/2 top-16 z-30 -translate-x-1/2 rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 font-mono text-[11px] text-primary backdrop-blur">
              Click a node&apos;s input to finish the connection · Esc to cancel
            </div>
          )}
        </div>

        {/* Floating zoom / pan controls */}
        <div className="pointer-events-auto absolute bottom-4 right-4 z-20 flex flex-col gap-1 rounded-lg border border-border bg-card/95 p-1 shadow-lg backdrop-blur">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setZoom((z) => Math.min(200, z + 10))}
            aria-label="Zoom in"
            className="h-9 w-9"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <div className="px-1 text-center font-mono text-[10px] text-muted-foreground">{zoom}%</div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setZoom((z) => Math.max(40, z - 10))}
            aria-label="Zoom out"
            className="h-9 w-9"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Separator />
          <Button variant="ghost" size="icon" onClick={resetView} aria-label="Reset view" className="h-9 w-9">
            <MousePointer2 className="h-4 w-4" />
          </Button>
          <Separator />
          <Button
            variant={panLocked ? "default" : "ghost"}
            size="icon"
            onClick={() => setPanLocked((v) => !v)}
            aria-label="Toggle pan lock"
            aria-pressed={panLocked}
            className={cn("h-9 w-9", panLocked && "bg-primary text-primary-foreground hover:bg-primary/90")}
          >
            {panLocked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
          </Button>
        </div>

        {/* Hint */}
        <div className="pointer-events-none absolute bottom-4 left-4 hidden items-center gap-2 rounded-md border border-border bg-card/80 px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground backdrop-blur md:flex">
          <HandMetal className="h-3 w-3" />
          Drag to pan · Tap to select · Hold output dot to link
        </div>
      </div>

      {/* Desktop: Right inspector (collapsible) */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-l border-border bg-sidebar transition-[width] duration-200 ease-out lg:flex",
          inspectorCollapsed ? "w-10" : "w-80",
        )}
      >
        {inspectorCollapsed ? (
          <div className="flex h-full flex-col items-center gap-2 py-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setInspectorCollapsed(false)}
              aria-label="Expand inspector"
              title="Expand inspector"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="h-px w-6 bg-border" />
            <div className="flex flex-1 flex-col items-center justify-start pt-2">
              <div
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                Inspector
              </div>
              {selected && (
                <div
                  className="mt-3 font-mono text-[10px] text-primary/80"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  title={selected.label}
                >
                  {selected.label.slice(0, 18)}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-end border-b border-border/70 px-2 py-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-foreground"
                onClick={() => setInspectorCollapsed(true)}
                aria-label="Collapse inspector"
                title="Collapse inspector"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex-1 overflow-hidden">
              <InspectorContent
                node={selected}
                onLabelChange={(v) => selected && updateNode(selected.id, { label: v })}
                onConfigChange={(k, v) => selected && updateConfig(selected.id, k, v)}
                onVariablesChange={(vars) => selected && updateNode(selected.id, { variables: vars })}
                onDelete={() => selected && deleteNode(selected.id)}
                onDuplicate={() => selected && duplicateNode(selected.id)}
                onStartLink={() => selected && startLinking(selected.id)}
              />
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Palette sidebar                                                   */
/* ------------------------------------------------------------------ */

function PaletteContent({ onAdd }: { onAdd: (def: PaletteItemDef) => void }) {
  return (
    <ScrollArea className="h-full">
      <div className="px-4 pb-6 pt-4">
        <div className="mb-1 flex items-center gap-2">
          <PlugZap className="h-4 w-4 text-primary" />
          <h2 className="font-mono text-sm font-semibold uppercase tracking-wider">Node Palette</h2>
        </div>
        <p className="mb-4 text-xs text-muted-foreground">Click a node to drop it on the canvas.</p>

        {(["start", "process", "output"] as NodeKind[]).map((kind) => (
          <div key={kind} className="mb-5">
            <div className="mb-2 flex items-center gap-2">
              <div
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  kind === "start" && "bg-emerald-500",
                  kind === "process" && "bg-amber-500",
                  kind === "output" && "bg-primary",
                )}
              />
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                {PALETTE[kind].title}
              </h3>
            </div>
            <div className="flex flex-col gap-1.5">
              {PALETTE[kind].items.map((item) => (
                <button
                  key={item.type}
                  onClick={() => onAdd(item)}
                  className={cn(
                    "group flex items-center gap-3 rounded-md border border-border/60 bg-card/50 px-2.5 py-2 text-left transition-all",
                    "hover:border-primary/50 hover:bg-primary/5 active:scale-[0.99]",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors",
                      item.kind === "start" && "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
                      item.kind === "process" && "border-amber-500/40 bg-amber-500/10 text-amber-500",
                      item.kind === "output" && "border-primary/40 bg-primary/10 text-primary",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold">{item.label}</div>
                    <div className="truncate text-[10px] text-muted-foreground">{item.description}</div>
                  </div>
                  <Plus className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-2 rounded-md border border-border bg-background/50 p-3">
          <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <Sparkles className="h-3 w-3" />
            Tip
          </div>
          <p className="text-[11px] leading-snug text-muted-foreground">
            Select a node to edit its variables and action. Drag the red output dot to wire nodes together.
          </p>
        </div>
      </div>
    </ScrollArea>
  )
}

/* ------------------------------------------------------------------ */
/*  Node card                                                         */
/* ------------------------------------------------------------------ */

interface NodeCardProps {
  node: CanvasNode
  selected: boolean
  linkingActive: boolean
  isLinkingFrom: boolean
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void
  onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void
  onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => void
  onStartLink: () => void
  onFinishLink: () => void
  onDelete: () => void
}

function NodeCard({
  node,
  selected,
  linkingActive,
  isLinkingFrom,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onStartLink,
  onFinishLink,
  onDelete,
}: NodeCardProps) {
  const meta = TYPE_META[node.type]
  const Icon = meta.icon
  const summary = useMemo(() => summarizeConfig(node), [node])

  return (
    <div
      data-node
      className={cn(
        "absolute flex items-center gap-3 rounded-lg border bg-card/95 p-3 shadow-md backdrop-blur transition-shadow",
        "hover:shadow-lg",
        selected ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : "",
        meta.kind === "start" && "border-emerald-500/40",
        meta.kind === "process" && "border-amber-500/40",
        meta.kind === "output" && "border-primary/50",
      )}
      style={{ left: node.x, top: node.y, width: NODE_W, height: NODE_H, touchAction: "none" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* input dot */}
      <button
        data-no-drag
        onClick={(e) => {
          e.stopPropagation()
          if (linkingActive) onFinishLink()
        }}
        aria-label="Input connector"
        className={cn(
          "absolute -left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-background bg-muted-foreground transition-all",
          linkingActive && !isLinkingFrom && "scale-125 bg-primary",
        )}
      />

      {/* output dot */}
      <button
        data-no-drag
        onClick={(e) => {
          e.stopPropagation()
          onStartLink()
        }}
        aria-label="Output connector — click to start a connection"
        className={cn(
          "absolute -right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-background bg-primary transition-all",
          "hover:scale-125",
          isLinkingFrom && "ring-2 ring-primary/50",
        )}
      />

      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-md border",
          meta.kind === "start" && "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
          meta.kind === "process" && "border-amber-500/40 bg-amber-500/10 text-amber-500",
          meta.kind === "output" && "border-primary/40 bg-primary/10 text-primary",
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-semibold">{node.label}</span>
          <Badge variant="outline" className="h-4 border-border bg-background px-1 text-[9px] uppercase">
            {meta.label}
          </Badge>
        </div>
        <div className="truncate font-mono text-[10px] text-muted-foreground">{summary}</div>
      </div>

      {selected && (
        <button
          data-no-drag
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          aria-label="Delete node"
          className="absolute -right-2 -top-2 rounded-full border border-border bg-background p-1 text-muted-foreground shadow-sm transition-colors hover:bg-destructive hover:text-destructive-foreground"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  )
}

function summarizeConfig(node: CanvasNode): string {
  const c = node.config
  switch (node.type) {
    case "http":
      return `${c.method} ${c.url}`
    case "webhook":
      return `${c.method} ${c.path}`
    case "schedule":
      return `cron: ${c.cron}`
    case "manual":
      return c.name || "Manual"
    case "script":
      return `${c.language} script`
    case "condition":
      return `${c.variable} ${c.operator} ${c.value}`
    case "transform":
      return "JSON mapping"
    case "response":
      return `${c.status} ${c.contentType}`
    case "save":
      return c.path
    case "share":
      return `${c.channel}`
    case "email":
      return `to: ${c.to}`
    case "database":
      return `${c.operation} ${c.table}`
  }
}

/* ------------------------------------------------------------------ */
/*  Inspector (right panel)                                           */
/* ------------------------------------------------------------------ */

interface InspectorContentProps {
  node: CanvasNode | null
  onLabelChange: (v: string) => void
  onConfigChange: (key: string, value: string) => void
  onVariablesChange: (vars: Variable[]) => void
  onDelete: () => void
  onDuplicate: () => void
  onStartLink: () => void
}

function InspectorContent({
  node,
  onLabelChange,
  onConfigChange,
  onVariablesChange,
  onDelete,
  onDuplicate,
  onStartLink,
}: InspectorContentProps) {
  if (!node) {
    return (
      <div className="flex h-full flex-col">
        <div className="border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <Settings2 className="h-4 w-4 text-muted-foreground" />
            <h2 className="font-mono text-sm font-semibold uppercase tracking-wider">Inspector</h2>
          </div>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
            <MousePointer2 className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium">Select a node</p>
          <p className="max-w-[220px] text-xs text-muted-foreground">
            Tap any node on the canvas to edit its action, config and variables.
          </p>
        </div>
      </div>
    )
  }

  const meta = TYPE_META[node.type]
  const Icon = meta.icon

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-md border",
              meta.kind === "start" && "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
              meta.kind === "process" && "border-amber-500/40 bg-amber-500/10 text-amber-500",
              meta.kind === "output" && "border-primary/40 bg-primary/10 text-primary",
            )}
          >
            <Icon className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {meta.kind} · {meta.label}
            </div>
            <div className="truncate text-sm font-semibold">{node.label}</div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="config" className="flex min-h-0 flex-1 flex-col">
        <TabsList className="mx-3 mt-3 grid grid-cols-3">
          <TabsTrigger value="config" className="text-xs">
            Config
          </TabsTrigger>
          <TabsTrigger value="vars" className="text-xs">
            Variables
          </TabsTrigger>
          <TabsTrigger value="actions" className="text-xs">
            Actions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="config" className="min-h-0 flex-1">
          <ScrollArea className="h-full">
            <div className="flex flex-col gap-3 p-4">
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs">Label</Label>
                <Input
                  value={node.label}
                  onChange={(e) => onLabelChange(e.target.value)}
                  className="h-8 text-xs"
                />
              </div>
              <Separator />
              <ConfigFields node={node} onChange={onConfigChange} />
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="vars" className="min-h-0 flex-1">
          <VariablesPanel variables={node.variables} onChange={onVariablesChange} />
        </TabsContent>

        <TabsContent value="actions" className="min-h-0 flex-1 p-4">
          <div className="flex flex-col gap-2">
            <Button variant="outline" size="sm" className="justify-start gap-2" onClick={onStartLink}>
              <PlugZap className="h-4 w-4" />
              Start connection from this node
            </Button>
            <Button variant="outline" size="sm" className="justify-start gap-2" onClick={onDuplicate}>
              <Layers className="h-4 w-4" />
              Duplicate node
            </Button>
            <Separator className="my-1" />
            <Button variant="destructive" size="sm" className="justify-start gap-2" onClick={onDelete}>
              <Trash2 className="h-4 w-4" />
              Delete node
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Config fields per node type                                       */
/* ------------------------------------------------------------------ */

function ConfigFields({
  node,
  onChange,
}: {
  node: CanvasNode
  onChange: (key: string, value: string) => void
}) {
  const c = node.config

  switch (node.type) {
    case "http":
      return (
        <>
          <FieldSelect
            label="Method"
            value={c.method}
            onChange={(v) => onChange("method", v)}
            options={["GET", "POST", "PUT", "PATCH", "DELETE"]}
          />
          <FieldText label="URL" value={c.url} onChange={(v) => onChange("url", v)} />
          <FieldText label="Timeout (s)" value={c.timeout} onChange={(v) => onChange("timeout", v)} />
          <FieldSelect
            label="Auth"
            value={c.auth}
            onChange={(v) => onChange("auth", v)}
            options={["none", "bearer", "basic", "apiKey"]}
          />
        </>
      )
    case "webhook":
      return (
        <>
          <FieldText label="Path" value={c.path} onChange={(v) => onChange("path", v)} />
          <FieldSelect
            label="Method"
            value={c.method}
            onChange={(v) => onChange("method", v)}
            options={["GET", "POST", "PUT", "DELETE"]}
          />
          <FieldText label="Secret" value={c.secret} onChange={(v) => onChange("secret", v)} />
        </>
      )
    case "schedule":
      return (
        <>
          <FieldText label="Cron expression" value={c.cron} onChange={(v) => onChange("cron", v)} />
          <FieldText label="Timezone" value={c.timezone} onChange={(v) => onChange("timezone", v)} />
        </>
      )
    case "manual":
      return <FieldText label="Name" value={c.name} onChange={(v) => onChange("name", v)} />
    case "script":
      return (
        <>
          <FieldSelect
            label="Language"
            value={c.language}
            onChange={(v) => onChange("language", v)}
            options={["javascript", "typescript", "python"]}
          />
          <FieldTextarea
            label="Code"
            value={c.code}
            onChange={(v) => onChange("code", v)}
            mono
            rows={8}
          />
        </>
      )
    case "condition":
      return (
        <>
          <FieldText label="Variable" value={c.variable} onChange={(v) => onChange("variable", v)} mono />
          <FieldSelect
            label="Operator"
            value={c.operator}
            onChange={(v) => onChange("operator", v)}
            options={["equals", "notEquals", "greaterThan", "lessThan", "contains", "exists"]}
          />
          <FieldText label="Value" value={c.value} onChange={(v) => onChange("value", v)} />
        </>
      )
    case "transform":
      return (
        <FieldTextarea
          label="JSON mapping"
          value={c.mapping}
          onChange={(v) => onChange("mapping", v)}
          mono
          rows={8}
        />
      )
    case "response":
      return (
        <>
          <FieldText label="Status" value={c.status} onChange={(v) => onChange("status", v)} />
          <FieldSelect
            label="Content-Type"
            value={c.contentType}
            onChange={(v) => onChange("contentType", v)}
            options={["application/json", "text/plain", "text/html"]}
          />
          <FieldTextarea label="Body" value={c.body} onChange={(v) => onChange("body", v)} mono rows={5} />
        </>
      )
    case "save":
      return (
        <>
          <FieldText label="Path" value={c.path} onChange={(v) => onChange("path", v)} mono />
          <FieldSelect
            label="Format"
            value={c.format}
            onChange={(v) => onChange("format", v)}
            options={["json", "csv", "yaml", "txt"]}
          />
        </>
      )
    case "share":
      return (
        <>
          <FieldText label="Channel" value={c.channel} onChange={(v) => onChange("channel", v)} />
          <FieldTextarea label="Message" value={c.message} onChange={(v) => onChange("message", v)} rows={4} />
        </>
      )
    case "email":
      return (
        <>
          <FieldText label="To" value={c.to} onChange={(v) => onChange("to", v)} />
          <FieldText label="Subject" value={c.subject} onChange={(v) => onChange("subject", v)} />
          <FieldSelect
            label="Template"
            value={c.template}
            onChange={(v) => onChange("template", v)}
            options={["summary", "alert", "digest", "raw"]}
          />
        </>
      )
    case "database":
      return (
        <>
          <FieldText label="Connection" value={c.connection} onChange={(v) => onChange("connection", v)} />
          <FieldText label="Table" value={c.table} onChange={(v) => onChange("table", v)} />
          <FieldSelect
            label="Operation"
            value={c.operation}
            onChange={(v) => onChange("operation", v)}
            options={["insert", "update", "upsert", "delete", "query"]}
          />
        </>
      )
  }
}

/* ------------------------------------------------------------------ */
/*  Field helpers                                                     */
/* ------------------------------------------------------------------ */

function FieldText({
  label,
  value,
  onChange,
  mono,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  mono?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs">{label}</Label>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn("h-8 text-xs", mono && "font-mono")}
      />
    </div>
  )
}

function FieldTextarea({
  label,
  value,
  onChange,
  rows = 4,
  mono,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  rows?: number
  mono?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs">{label}</Label>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className={cn("resize-none text-xs", mono && "font-mono")}
      />
    </div>
  )
}

function FieldSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: string[]
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs">{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-8 text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={o} className="text-xs">
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Variables panel                                                   */
/* ------------------------------------------------------------------ */

function VariablesPanel({
  variables,
  onChange,
}: {
  variables: Variable[]
  onChange: (v: Variable[]) => void
}) {
  const update = (idx: number, patch: Partial<Variable>) => {
    onChange(variables.map((v, i) => (i === idx ? { ...v, ...patch } : v)))
  }
  const remove = (idx: number) => onChange(variables.filter((_, i) => i !== idx))
  const add = () => onChange([...variables, { name: `var${variables.length + 1}`, value: "" }])

  return (
    <ScrollArea className="h-full">
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <Variable className="h-3 w-3" />
            Variables
          </div>
          <Button size="sm" variant="outline" className="h-7 gap-1 text-xs" onClick={add}>
            <Plus className="h-3 w-3" />
            Add
          </Button>
        </div>

        {variables.length === 0 ? (
          <p className="mt-2 rounded-md border border-dashed border-border bg-background/40 p-3 text-center text-[11px] text-muted-foreground">
            No variables yet. Variables are exposed to downstream nodes as <span className="font-mono">$name</span>.
          </p>
        ) : (
          variables.map((v, i) => (
            <div key={i} className="flex items-center gap-1.5 rounded-md border border-border bg-card/50 p-1.5">
              <Input
                value={v.name}
                onChange={(e) => update(i, { name: e.target.value })}
                placeholder="name"
                className="h-7 flex-1 font-mono text-[11px]"
              />
              <span className="font-mono text-[11px] text-muted-foreground">=</span>
              <Input
                value={v.value}
                onChange={(e) => update(i, { value: e.target.value })}
                placeholder="value"
                className="h-7 flex-1 font-mono text-[11px]"
              />
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                onClick={() => remove(i)}
                aria-label="Remove variable"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))
        )}
      </div>
    </ScrollArea>
  )
}
