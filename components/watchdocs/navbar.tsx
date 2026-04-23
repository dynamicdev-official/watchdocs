"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import {
  BookCopy,
  ChevronDown,
  Eye,
  FileText,
  Moon,
  Network,
  Sun,
  Workflow,
  Menu,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

export type ViewKey = "automation" | "preview" | "fastnote" | "diagram"
export type PreviewMode = "markdown" | "html"

interface NavbarProps {
  view: ViewKey
  previewMode: PreviewMode
  onViewChange: (view: ViewKey, previewMode?: PreviewMode) => void
}

export function Navbar({ view, previewMode, onViewChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="relative z-40 flex h-14 shrink-0 items-center justify-between border-b border-border/80 bg-card/80 px-3 backdrop-blur-md md:px-5">
      {/* Crimson accent line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      {/* Left: Brand + Desktop Nav */}
      <div className="flex items-center gap-2 md:gap-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary">
            <BookCopy className="h-4 w-4" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-sm font-semibold tracking-tight">
              Watch<span className="text-primary">Docs</span>
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:block">
              workspace
            </span>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <NavButton
            active={view === "automation"}
            onClick={() => onViewChange("automation")}
            icon={<Workflow className="h-4 w-4" />}
            label="Automation Playground"
          />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "h-9 gap-2 font-medium",
                  view === "preview" &&
                    "border border-primary/40 bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary",
                )}
              >
                <Eye className="h-4 w-4" />
                Preview
                {view === "preview" && (
                  <span className="ml-1 rounded-sm border border-primary/40 bg-primary/15 px-1 font-mono text-[10px] uppercase">
                    {previewMode}
                  </span>
                )}
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuLabel className="text-xs uppercase tracking-wider text-muted-foreground">
                Preview Mode
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onViewChange("preview", "markdown")}>
                <FileText className="mr-2 h-4 w-4" />
                Markdown
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onViewChange("preview", "html")}>
                <Eye className="mr-2 h-4 w-4" />
                HTML
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <NavButton
            active={view === "fastnote"}
            onClick={() => onViewChange("fastnote")}
            icon={<FileText className="h-4 w-4" />}
            label="Fast-Note"
          />
          <NavButton
            active={view === "diagram"}
            onClick={() => onViewChange("diagram")}
            icon={<Network className="h-4 w-4" />}
            label="Playground Diagram"
          />
        </nav>
      </div>

      {/* Right: theme toggle + mobile menu */}
      <div className="flex items-center gap-1">
        <ThemeToggle />
        {/* Mobile nav trigger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open navigation menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle className="font-mono">Navigation</SheetTitle>
            </SheetHeader>
            <div className="mt-4 flex flex-col gap-1">
              <MobileNavItem
                active={view === "automation"}
                onClick={() => {
                  onViewChange("automation")
                  setMobileOpen(false)
                }}
                icon={<Workflow className="h-4 w-4" />}
                label="Automation Playground"
              />
              <div className="mt-2 px-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Preview
              </div>
              <MobileNavItem
                active={view === "preview" && previewMode === "markdown"}
                onClick={() => {
                  onViewChange("preview", "markdown")
                  setMobileOpen(false)
                }}
                icon={<FileText className="h-4 w-4" />}
                label="Markdown"
              />
              <MobileNavItem
                active={view === "preview" && previewMode === "html"}
                onClick={() => {
                  onViewChange("preview", "html")
                  setMobileOpen(false)
                }}
                icon={<Eye className="h-4 w-4" />}
                label="HTML"
              />
              <div className="mt-2 h-px bg-border" />
              <MobileNavItem
                active={view === "fastnote"}
                onClick={() => {
                  onViewChange("fastnote")
                  setMobileOpen(false)
                }}
                icon={<FileText className="h-4 w-4" />}
                label="Fast-Note"
              />
              <MobileNavItem
                active={view === "diagram"}
                onClick={() => {
                  onViewChange("diagram")
                  setMobileOpen(false)
                }}
                icon={<Network className="h-4 w-4" />}
                label="Playground Diagram"
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

function NavButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      className={cn(
        "h-9 gap-2 font-medium",
        active && "border border-primary/40 bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary",
      )}
    >
      {icon}
      {label}
    </Button>
  )
}

function MobileNavItem({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors",
        active
          ? "border border-primary/40 bg-primary/10 text-primary"
          : "text-foreground hover:bg-muted",
      )}
    >
      {icon}
      {label}
    </button>
  )
}

function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const isDark = mounted && (resolvedTheme ?? theme) === "dark"

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative"
    >
      <Sun className={cn("h-4 w-4 transition-all", isDark ? "scale-0 -rotate-90" : "scale-100 rotate-0")} />
      <Moon
        className={cn(
          "absolute h-4 w-4 transition-all",
          isDark ? "scale-100 rotate-0" : "scale-0 rotate-90",
        )}
      />
    </Button>
  )
}
