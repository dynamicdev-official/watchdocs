"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  ZoomIn, ZoomOut, Maximize2, Lock, Unlock, Grid3X3, Download, Trash2,
  PanelRightOpen, PanelRightClose, Save, Play, Pause, Settings2, Plus,
  Type, Square, Layers, Eye, EyeOff, Copy, X,
  Link2, MousePointer2, Hand, Image as ImageIcon, Upload
} from "lucide-react";
import {
  ProxmoxLogo, DockerLogo, CloudflareLogo, CiscoLogo, MikroTikLogo, UnifiLogo, HikvisionLogo, DahuaLogo,
  VPSIcon, CloudIcon, AWSIcon, AzureIcon, GCPIcon,
  RouterIcon, SwitchIcon, FirewallIcon, NVRIcon, AccessPointIcon,
  CCTVIcon, PTZIcon, DomeIcon, AccessControlIcon,
  ServerIcon, PCIcon, LaptopIcon, SmartphoneIcon,
  RackIcon, UPSIcon, PatchPanelIcon,
  MailFlowIcon, DataFlowIcon, PingFlowIcon, VideoFlowIcon
} from "./diagram-icons";
import { toast } from "sonner";

// Types
interface DeviceType {
  id: string;
  type: string;
  category: "network" | "security" | "compute" | "cloud" | "brand" | "endpoint" | "infrastructure";
  label: string;
  icon: React.FC<{ size?: number; color?: string }>;
  defaultColor: string;
}

interface Device {
  id: string;
  type: string;
  category: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  color: string;
  iconColor: string;
  properties: Record<string, string>;
  zIndex: number;
  locked: boolean;
  visible: boolean;
}

interface Connection {
  id: string;
  fromId: string;
  toId: string;
  connectionType: "ethernet" | "fiber" | "power" | "wifi" | "vpn" | "api" | "serial" | "custom";
  lineStyle: "solid" | "dashed" | "dotted";
  lineWidth: number;
  color: string;
  label: string;
  labelPosition: number;
  animated: boolean;
  animationSpeed: number;
  routingType: "straight" | "orthogonal" | "curved";
}

interface TextBox {
  id: string;
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  backgroundType: "solid" | "transparent" | "gradient";
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
  borderRadius: number;
  textColor: string;
  fontSize: number;
  textAlign: "left" | "center" | "right";
  padding: number;
  zIndex: number;
  locked: boolean;
}

interface Region {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fillColor: string;
  strokeColor: string;
  strokeWidth: number;
  strokeStyle: "solid" | "dashed";
  zIndex: number;
}

interface FlowAnimation {
  id: string;
  name: string;
  connectionIds: string[];
  icon: "mail" | "data" | "ping" | "video";
  iconColor: string;
  speed: number;
  active: boolean;
}

// Device catalog
const DEVICE_CATALOG: DeviceType[] = [
  // Network
  { id: "router", type: "router", category: "network", label: "Router", icon: RouterIcon, defaultColor: "#3b82f6" },
  { id: "switch", type: "switch", category: "network", label: "Switch", icon: SwitchIcon, defaultColor: "#3b82f6" },
  { id: "firewall", type: "firewall", category: "network", label: "Firewall", icon: FirewallIcon, defaultColor: "#dc2626" },
  { id: "access_point", type: "access_point", category: "network", label: "Access Point", icon: AccessPointIcon, defaultColor: "#8b5cf6" },
  { id: "patch_panel", type: "patch_panel", category: "network", label: "Patch Panel", icon: PatchPanelIcon, defaultColor: "#6b7280" },
  // Security
  { id: "cctv", type: "cctv", category: "security", label: "CCTV", icon: CCTVIcon, defaultColor: "#dc2626" },
  { id: "ptz", type: "ptz", category: "security", label: "PTZ Camera", icon: PTZIcon, defaultColor: "#dc2626" },
  { id: "dome", type: "dome", category: "security", label: "Dome Camera", icon: DomeIcon, defaultColor: "#dc2626" },
  { id: "nvr", type: "nvr", category: "security", label: "NVR", icon: NVRIcon, defaultColor: "#1f2937" },
  { id: "access_control", type: "access_control", category: "security", label: "Access Control", icon: AccessControlIcon, defaultColor: "#22c55e" },
  // Compute
  { id: "server", type: "server", category: "compute", label: "Server", icon: ServerIcon, defaultColor: "#1f2937" },
  { id: "pc", type: "pc", category: "compute", label: "PC", icon: PCIcon, defaultColor: "#374151" },
  { id: "laptop", type: "laptop", category: "compute", label: "Laptop", icon: LaptopIcon, defaultColor: "#374151" },
  { id: "smartphone", type: "smartphone", category: "compute", label: "Smartphone", icon: SmartphoneIcon, defaultColor: "#374151" },
  // Cloud
  { id: "vps", type: "vps", category: "cloud", label: "VPS", icon: VPSIcon, defaultColor: "#6366f1" },
  { id: "cloud", type: "cloud", category: "cloud", label: "Cloud", icon: CloudIcon, defaultColor: "#0ea5e9" },
  { id: "aws", type: "aws", category: "cloud", label: "AWS", icon: AWSIcon, defaultColor: "#f59e0b" },
  { id: "azure", type: "azure", category: "cloud", label: "Azure", icon: AzureIcon, defaultColor: "#0078d4" },
  { id: "gcp", type: "gcp", category: "cloud", label: "GCP", icon: GCPIcon, defaultColor: "#ea4335" },
  // Brand
  { id: "proxmox", type: "proxmox", category: "brand", label: "Proxmox", icon: ProxmoxLogo, defaultColor: "#e57000" },
  { id: "docker", type: "docker", category: "brand", label: "Docker", icon: DockerLogo, defaultColor: "#2496ed" },
  { id: "cloudflare", type: "cloudflare", category: "brand", label: "Cloudflare", icon: CloudflareLogo, defaultColor: "#f38020" },
  { id: "cisco", type: "cisco", category: "brand", label: "Cisco", icon: CiscoLogo, defaultColor: "#1ba0d7" },
  { id: "mikrotik", type: "mikrotik", category: "brand", label: "MikroTik", icon: MikroTikLogo, defaultColor: "#293239" },
  { id: "unifi", type: "unifi", category: "brand", label: "UniFi", icon: UnifiLogo, defaultColor: "#0559c9" },
  { id: "hikvision", type: "hikvision", category: "brand", label: "Hikvision", icon: HikvisionLogo, defaultColor: "#cc0000" },
  { id: "dahua", type: "dahua", category: "brand", label: "Dahua", icon: DahuaLogo, defaultColor: "#0066cc" },
  // Infrastructure
  { id: "rack", type: "rack", category: "infrastructure", label: "Server Rack", icon: RackIcon, defaultColor: "#1f2937" },
  { id: "ups", type: "ups", category: "infrastructure", label: "UPS", icon: UPSIcon, defaultColor: "#22c55e" },
];

const CONNECTION_TYPES = [
  { id: "ethernet", label: "Ethernet (UTP)", color: "#3b82f6", defaultStyle: "solid" as const },
  { id: "fiber", label: "Fiber Optic", color: "#f97316", defaultStyle: "solid" as const },
  { id: "power", label: "Power Cable", color: "#dc2626", defaultStyle: "solid" as const },
  { id: "wifi", label: "Wi-Fi", color: "#8b5cf6", defaultStyle: "dashed" as const },
  { id: "vpn", label: "VPN Tunnel", color: "#22c55e", defaultStyle: "dashed" as const },
  { id: "api", label: "API Connection", color: "#f59e0b", defaultStyle: "dotted" as const },
  { id: "serial", label: "Serial", color: "#6b7280", defaultStyle: "solid" as const },
  { id: "custom", label: "Custom", color: "#9ca3af", defaultStyle: "solid" as const },
];

const FLOW_ICONS: Record<string, React.FC<{ size?: number; color?: string }>> = {
  mail: MailFlowIcon,
  data: DataFlowIcon,
  ping: PingFlowIcon,
  video: VideoFlowIcon,
};

const PRESET_COLORS = [
  "#dc2626", "#f97316", "#f59e0b", "#22c55e", "#14b8a6",
  "#0ea5e9", "#3b82f6", "#6366f1", "#8b5cf6", "#d946ef",
  "#ec4899", "#1f2937", "#374151", "#6b7280", "#9ca3af",
];

// Initial demo data
const INITIAL_DEVICES: Device[] = [
  { id: "d1", type: "router", category: "network", label: "Core Router", x: 200, y: 150, width: 60, height: 60, rotation: 0, color: "#3b82f6", iconColor: "#ffffff", properties: { ip: "192.168.1.1", model: "Cisco ISR 4331" }, zIndex: 1, locked: false, visible: true },
  { id: "d2", type: "switch", category: "network", label: "PoE Switch", x: 400, y: 150, width: 60, height: 60, rotation: 0, color: "#3b82f6", iconColor: "#ffffff", properties: { ip: "192.168.1.2", model: "Cisco C9200L-24P" }, zIndex: 1, locked: false, visible: true },
  { id: "d3", type: "nvr", category: "security", label: "NVR-01", x: 600, y: 150, width: 60, height: 60, rotation: 0, color: "#1f2937", iconColor: "#ffffff", properties: { ip: "192.168.1.10", model: "Hikvision DS-7616NI" }, zIndex: 1, locked: false, visible: true },
  { id: "d4", type: "cctv", category: "security", label: "CAM-01", x: 500, y: 350, width: 50, height: 50, rotation: 0, color: "#dc2626", iconColor: "#ffffff", properties: { ip: "192.168.1.21", model: "Hikvision DS-2CD2143G2" }, zIndex: 1, locked: false, visible: true },
  { id: "d5", type: "dome", category: "security", label: "CAM-02", x: 700, y: 350, width: 50, height: 50, rotation: 0, color: "#dc2626", iconColor: "#ffffff", properties: { ip: "192.168.1.22", model: "Dahua IPC-HDBW2831E" }, zIndex: 1, locked: false, visible: true },
];

const INITIAL_CONNECTIONS: Connection[] = [
  { id: "c1", fromId: "d1", toId: "d2", connectionType: "ethernet", lineStyle: "solid", lineWidth: 2, color: "#3b82f6", label: "10G Uplink", labelPosition: 0.5, animated: false, animationSpeed: 1, routingType: "straight" },
  { id: "c2", fromId: "d2", toId: "d3", connectionType: "ethernet", lineStyle: "solid", lineWidth: 2, color: "#3b82f6", label: "1G", labelPosition: 0.5, animated: false, animationSpeed: 1, routingType: "straight" },
  { id: "c3", fromId: "d2", toId: "d4", connectionType: "ethernet", lineStyle: "solid", lineWidth: 2, color: "#22c55e", label: "PoE+", labelPosition: 0.5, animated: false, animationSpeed: 1, routingType: "orthogonal" },
  { id: "c4", fromId: "d2", toId: "d5", connectionType: "ethernet", lineStyle: "solid", lineWidth: 2, color: "#22c55e", label: "PoE+", labelPosition: 0.5, animated: false, animationSpeed: 1, routingType: "orthogonal" },
];

export function PlaygroundDiagram() {
  // Canvas state
  const [zoom, setZoom] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panLocked, setPanLocked] = useState(false);
  const [gridEnabled, setGridEnabled] = useState(true);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [gridSize] = useState(20);
  
  // Background
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [backgroundOpacity, setBackgroundOpacity] = useState(0.3);
  
  // Elements
  const [devices, setDevices] = useState<Device[]>(INITIAL_DEVICES);
  const [connections, setConnections] = useState<Connection[]>(INITIAL_CONNECTIONS);
  const [textBoxes, setTextBoxes] = useState<TextBox[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);
  const [flowAnimations, setFlowAnimations] = useState<FlowAnimation[]>([]);
  
  // Selection & Mode
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [selectedConnectionId, setSelectedConnectionId] = useState<string | null>(null);
  const [selectedTextBoxId, setSelectedTextBoxId] = useState<string | null>(null);
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [currentTool, setCurrentTool] = useState<"select" | "pan" | "connect" | "textbox" | "region">("select");
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null);
  const [selectedConnectionType, setSelectedConnectionType] = useState("ethernet");
  
  // UI state
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inspectorTab, setInspectorTab] = useState("properties");
  const [libraryTab, setLibraryTab] = useState("network");
  const [mobileLibraryOpen, setMobileLibraryOpen] = useState(false);
  const [mobileInspectorOpen, setMobileInspectorOpen] = useState(false);
  
  // Drag state
  const [dragging, setDragging] = useState<{ id: string; type: "device" | "textbox" | "region"; offsetX: number; offsetY: number } | null>(null);
  const [ghostLine, setGhostLine] = useState<{ x1: number; y1: number; x2: number; y2: number } | null>(null);
  
  // Refs
  const canvasRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const panStart = useRef({ x: 0, y: 0 });
  
  // Snap to grid helper
  const snap = useCallback((value: number) => {
    if (!snapToGrid) return value;
    return Math.round(value / gridSize) * gridSize;
  }, [snapToGrid, gridSize]);
  
  // Get canvas position from screen position
  const screenToCanvas = useCallback((x: number, y: number) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: (x - rect.left - panOffset.x) / zoom,
      y: (y - rect.top - panOffset.y) / zoom,
    };
  }, [zoom, panOffset]);
  
  // Add device
  const addDevice = useCallback((deviceType: DeviceType, x?: number, y?: number) => {
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    const centerX = x ?? (canvasRect ? (canvasRect.width / 2 - panOffset.x) / zoom : 400);
    const centerY = y ?? (canvasRect ? (canvasRect.height / 2 - panOffset.y) / zoom : 300);
    
    const newDevice: Device = {
      id: `device-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      type: deviceType.type,
      category: deviceType.category,
      label: deviceType.label,
      x: snap(centerX - 30),
      y: snap(centerY - 30),
      width: 60,
      height: 60,
      rotation: 0,
      color: deviceType.defaultColor,
      iconColor: "#ffffff",
      properties: {},
      zIndex: devices.length,
      locked: false,
      visible: true,
    };
    
    setDevices(prev => [...prev, newDevice]);
    setSelectedDeviceId(newDevice.id);
    setCurrentTool("select");
    toast.success(`${deviceType.label} added to canvas`);
  }, [devices.length, panOffset, snap, zoom]);
  
  // Add text box
  const addTextBox = useCallback((x?: number, y?: number) => {
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    const centerX = x ?? (canvasRect ? (canvasRect.width / 2 - panOffset.x) / zoom : 400);
    const centerY = y ?? (canvasRect ? (canvasRect.height / 2 - panOffset.y) / zoom : 300);
    
    const newTextBox: TextBox = {
      id: `textbox-${Date.now()}`,
      content: "Enter text here...",
      x: snap(centerX - 100),
      y: snap(centerY - 50),
      width: 200,
      height: 100,
      backgroundType: "solid",
      backgroundColor: "#1f2937",
      borderColor: "#374151",
      borderWidth: 1,
      borderRadius: 8,
      textColor: "#ffffff",
      fontSize: 14,
      textAlign: "left",
      padding: 12,
      zIndex: 0,
      locked: false,
    };
    
    setTextBoxes(prev => [...prev, newTextBox]);
    setSelectedTextBoxId(newTextBox.id);
    setCurrentTool("select");
    toast.success("Text box added");
  }, [panOffset, snap, zoom]);
  
  // Add region
  const addRegion = useCallback((x?: number, y?: number) => {
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    const centerX = x ?? (canvasRect ? (canvasRect.width / 2 - panOffset.x) / zoom : 400);
    const centerY = y ?? (canvasRect ? (canvasRect.height / 2 - panOffset.y) / zoom : 300);
    
    const newRegion: Region = {
      id: `region-${Date.now()}`,
      name: "Zone",
      x: snap(centerX - 100),
      y: snap(centerY - 75),
      width: 200,
      height: 150,
      fillColor: "#3b82f620",
      strokeColor: "#3b82f6",
      strokeWidth: 2,
      strokeStyle: "dashed",
      zIndex: -1,
    };
    
    setRegions(prev => [...prev, newRegion]);
    setSelectedRegionId(newRegion.id);
    setCurrentTool("select");
    toast.success("Region added");
  }, [panOffset, snap, zoom]);
  
  // Add connection
  const addConnection = useCallback((fromId: string, toId: string) => {
    if (fromId === toId) return;
    if (connections.some(c => (c.fromId === fromId && c.toId === toId) || (c.fromId === toId && c.toId === fromId))) {
      toast.error("Connection already exists");
      return;
    }
    
    const connType = CONNECTION_TYPES.find(c => c.id === selectedConnectionType) || CONNECTION_TYPES[0];
    
    const newConnection: Connection = {
      id: `conn-${Date.now()}`,
      fromId,
      toId,
      connectionType: connType.id as Connection["connectionType"],
      lineStyle: connType.defaultStyle,
      lineWidth: 2,
      color: connType.color,
      label: "",
      labelPosition: 0.5,
      animated: false,
      animationSpeed: 1,
      routingType: "straight",
    };
    
    setConnections(prev => [...prev, newConnection]);
    toast.success("Connection created");
  }, [connections, selectedConnectionType]);
  
  // Handle pointer down on canvas
  const handleCanvasPointerDown = useCallback((e: React.PointerEvent) => {
    if (e.button !== 0) return;
    
    const target = e.target as HTMLElement;
    if (target.closest("[data-device]") || target.closest("[data-textbox]") || target.closest("[data-region]") || target.closest("[data-connection]")) return;
    
    if (currentTool === "pan" || (e.shiftKey && !panLocked)) {
      setIsPanning(true);
      panStart.current = { x: e.clientX - panOffset.x, y: e.clientY - panOffset.y };
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (currentTool === "textbox") {
      const pos = screenToCanvas(e.clientX, e.clientY);
      addTextBox(pos.x, pos.y);
    } else if (currentTool === "region") {
      const pos = screenToCanvas(e.clientX, e.clientY);
      addRegion(pos.x, pos.y);
    } else if (currentTool === "select") {
      setSelectedDeviceId(null);
      setSelectedConnectionId(null);
      setSelectedTextBoxId(null);
      setSelectedRegionId(null);
      setConnectingFrom(null);
    }
  }, [currentTool, panLocked, panOffset, screenToCanvas, addTextBox, addRegion]);
  
  // Handle pointer move
  const handleCanvasPointerMove = useCallback((e: React.PointerEvent) => {
    if (isPanning) {
      setPanOffset({
        x: e.clientX - panStart.current.x,
        y: e.clientY - panStart.current.y,
      });
    } else if (dragging) {
      const pos = screenToCanvas(e.clientX, e.clientY);
      const newX = snap(pos.x - dragging.offsetX);
      const newY = snap(pos.y - dragging.offsetY);
      
      if (dragging.type === "device") {
        setDevices(prev => prev.map(d => d.id === dragging.id ? { ...d, x: newX, y: newY } : d));
      } else if (dragging.type === "textbox") {
        setTextBoxes(prev => prev.map(t => t.id === dragging.id ? { ...t, x: newX, y: newY } : t));
      } else if (dragging.type === "region") {
        setRegions(prev => prev.map(r => r.id === dragging.id ? { ...r, x: newX, y: newY } : r));
      }
    } else if (connectingFrom && currentTool === "connect") {
      const fromDevice = devices.find(d => d.id === connectingFrom);
      if (fromDevice) {
        const pos = screenToCanvas(e.clientX, e.clientY);
        setGhostLine({
          x1: fromDevice.x + fromDevice.width / 2,
          y1: fromDevice.y + fromDevice.height / 2,
          x2: pos.x,
          y2: pos.y,
        });
      }
    }
  }, [isPanning, dragging, connectingFrom, currentTool, devices, screenToCanvas, snap]);
  
  // Handle pointer up
  const handleCanvasPointerUp = useCallback((e: React.PointerEvent) => {
    if (isPanning) {
      setIsPanning(false);
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (dragging) {
      setDragging(null);
    }
    setGhostLine(null);
  }, [isPanning, dragging]);
  
  // Handle device click
  const handleDeviceClick = useCallback((deviceId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (currentTool === "connect") {
      if (!connectingFrom) {
        setConnectingFrom(deviceId);
        toast.info("Click another device to connect");
      } else {
        addConnection(connectingFrom, deviceId);
        setConnectingFrom(null);
        setGhostLine(null);
      }
    } else {
      setSelectedDeviceId(deviceId);
      setSelectedConnectionId(null);
      setSelectedTextBoxId(null);
      setSelectedRegionId(null);
    }
  }, [currentTool, connectingFrom, addConnection]);
  
  // Handle device drag start
  const handleDeviceDragStart = useCallback((deviceId: string, e: React.PointerEvent) => {
    if (currentTool !== "select") return;
    
    const device = devices.find(d => d.id === deviceId);
    if (!device || device.locked) return;
    
    e.stopPropagation();
    const pos = screenToCanvas(e.clientX, e.clientY);
    setDragging({
      id: deviceId,
      type: "device",
      offsetX: pos.x - device.x,
      offsetY: pos.y - device.y,
    });
    setSelectedDeviceId(deviceId);
  }, [currentTool, devices, screenToCanvas]);
  
  // Handle connection click
  const handleConnectionClick = useCallback((connectionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedConnectionId(connectionId);
    setSelectedDeviceId(null);
    setSelectedTextBoxId(null);
    setSelectedRegionId(null);
  }, []);
  
  // Handle text box drag start
  const handleTextBoxDragStart = useCallback((textBoxId: string, e: React.PointerEvent) => {
    if (currentTool !== "select") return;
    
    const textBox = textBoxes.find(t => t.id === textBoxId);
    if (!textBox || textBox.locked) return;
    
    e.stopPropagation();
    const pos = screenToCanvas(e.clientX, e.clientY);
    setDragging({
      id: textBoxId,
      type: "textbox",
      offsetX: pos.x - textBox.x,
      offsetY: pos.y - textBox.y,
    });
    setSelectedTextBoxId(textBoxId);
    setSelectedDeviceId(null);
    setSelectedConnectionId(null);
    setSelectedRegionId(null);
  }, [currentTool, textBoxes, screenToCanvas]);
  
  // Handle region drag start
  const handleRegionDragStart = useCallback((regionId: string, e: React.PointerEvent) => {
    if (currentTool !== "select") return;
    
    const region = regions.find(r => r.id === regionId);
    if (!region) return;
    
    e.stopPropagation();
    const pos = screenToCanvas(e.clientX, e.clientY);
    setDragging({
      id: regionId,
      type: "region",
      offsetX: pos.x - region.x,
      offsetY: pos.y - region.y,
    });
    setSelectedRegionId(regionId);
    setSelectedDeviceId(null);
    setSelectedConnectionId(null);
    setSelectedTextBoxId(null);
  }, [currentTool, regions, screenToCanvas]);
  
  // Upload background
  const handleBackgroundUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setBackgroundImage(ev.target?.result as string);
        toast.success("Background uploaded", { description: file.name });
      };
      reader.readAsDataURL(file);
    }
    e.target.value = "";
  }, []);
  
  // Zoom controls
  const handleZoomIn = useCallback(() => setZoom(z => Math.min(z * 1.2, 3)), []);
  const handleZoomOut = useCallback(() => setZoom(z => Math.max(z / 1.2, 0.25)), []);
  const handleFit = useCallback(() => {
    setZoom(1);
    setPanOffset({ x: 0, y: 0 });
  }, []);
  
  // Delete selected
  const deleteSelected = useCallback(() => {
    if (selectedDeviceId) {
      setDevices(prev => prev.filter(d => d.id !== selectedDeviceId));
      setConnections(prev => prev.filter(c => c.fromId !== selectedDeviceId && c.toId !== selectedDeviceId));
      setSelectedDeviceId(null);
      toast.info("Device deleted");
    }
    if (selectedConnectionId) {
      setConnections(prev => prev.filter(c => c.id !== selectedConnectionId));
      setSelectedConnectionId(null);
      toast.info("Connection deleted");
    }
    if (selectedTextBoxId) {
      setTextBoxes(prev => prev.filter(t => t.id !== selectedTextBoxId));
      setSelectedTextBoxId(null);
      toast.info("Text box deleted");
    }
    if (selectedRegionId) {
      setRegions(prev => prev.filter(r => r.id !== selectedRegionId));
      setSelectedRegionId(null);
      toast.info("Region deleted");
    }
  }, [selectedDeviceId, selectedConnectionId, selectedTextBoxId, selectedRegionId]);
  
  const clearCanvas = useCallback(() => {
    setDevices([]);
    setConnections([]);
    setTextBoxes([]);
    setRegions([]);
    setSelectedDeviceId(null);
    setSelectedConnectionId(null);
    setSelectedTextBoxId(null);
    setSelectedRegionId(null);
    toast.success("Canvas cleared");
  }, []);
  
  // Export diagram as JSON
  const exportDiagram = useCallback(() => {
    const data = {
      version: "1.0",
      exportedAt: new Date().toISOString(),
      canvas: { zoom, panOffset, gridEnabled, snapToGrid, gridSize, backgroundOpacity },
      devices,
      connections,
      textBoxes,
      regions,
      flowAnimations,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `watchdocs-diagram-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Diagram exported");
  }, [zoom, panOffset, gridEnabled, snapToGrid, gridSize, backgroundOpacity, devices, connections, textBoxes, regions, flowAnimations]);
  
  // Save to database (mock)
  const saveDiagram = useCallback(() => {
    toast.success("Diagram saved", { description: `${devices.length} devices, ${connections.length} connections` });
  }, [devices.length, connections.length]);

  // Export diagram as SVG snapshot
  const exportDiagramAsSVG = useCallback(() => {
    // compute bounding box
    const padding = 40;
    const allX = [
      ...devices.map(d => d.x),
      ...devices.map(d => d.x + d.width),
      ...textBoxes.map(t => t.x),
      ...textBoxes.map(t => t.x + t.width),
      ...regions.map(r => r.x),
      ...regions.map(r => r.x + r.width),
    ];
    const allY = [
      ...devices.map(d => d.y),
      ...devices.map(d => d.y + d.height + 20),
      ...textBoxes.map(t => t.y),
      ...textBoxes.map(t => t.y + t.height),
      ...regions.map(r => r.y),
      ...regions.map(r => r.y + r.height),
    ];
    const minX = allX.length ? Math.min(...allX) - padding : 0;
    const minY = allY.length ? Math.min(...allY) - padding : 0;
    const maxX = allX.length ? Math.max(...allX) + padding : 800;
    const maxY = allY.length ? Math.max(...allY) + padding : 600;
    const w = maxX - minX;
    const h = maxY - minY;

    // Regions (as rects)
    const regionSvg = regions.map(r => {
      const dash = r.strokeStyle === "dashed" ? 'stroke-dasharray="8,4"' : "";
      return `<g>
        <rect x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}" rx="8" ry="8" fill="${r.fillColor}" stroke="${r.strokeColor}" stroke-width="${r.strokeWidth}" ${dash} />
        <rect x="${r.x + 6}" y="${r.y - 18}" width="${Math.max(40, r.name.length * 7 + 10)}" height="18" rx="4" fill="${r.strokeColor}" />
        <text x="${r.x + 12}" y="${r.y - 5}" font-family="system-ui, sans-serif" font-size="11" fill="#ffffff" font-weight="500">${escapeXml(r.name)}</text>
      </g>`;
    }).join("\n");

    // Connections (straight/ortho/curved)
    const connSvg = connections.map(c => {
      const a = devices.find(d => d.id === c.fromId);
      const b = devices.find(d => d.id === c.toId);
      if (!a || !b) return "";
      const x1 = a.x + a.width / 2, y1 = a.y + a.height / 2;
      const x2 = b.x + b.width / 2, y2 = b.y + b.height / 2;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      let d = `M ${x1} ${y1} L ${x2} ${y2}`;
      if (c.routingType === "orthogonal") d = `M ${x1} ${y1} L ${mx} ${y1} L ${mx} ${y2} L ${x2} ${y2}`;
      if (c.routingType === "curved") d = `M ${x1} ${y1} Q ${mx} ${y1} ${mx} ${my} Q ${mx} ${y2} ${x2} ${y2}`;
      const dash = c.lineStyle === "dashed" ? 'stroke-dasharray="8,4"' : c.lineStyle === "dotted" ? 'stroke-dasharray="2,4"' : "";
      const label = c.label
        ? `<text x="${x1 + (x2 - x1) * c.labelPosition}" y="${y1 + (y2 - y1) * c.labelPosition - 6}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#374151">${escapeXml(c.label)}</text>`
        : "";
      return `<g>
        <path d="${d}" fill="none" stroke="${c.color}" stroke-width="${c.lineWidth}" ${dash} />
        ${label}
      </g>`;
    }).join("\n");

    // Text boxes
    const textSvg = textBoxes.map(t => {
      const bg = t.backgroundType === "transparent" ? "none" : t.backgroundColor;
      return `<g>
        <rect x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" rx="${t.borderRadius}" fill="${bg}" stroke="${t.borderColor}" stroke-width="${t.borderWidth}" />
        <foreignObject x="${t.x + t.padding}" y="${t.y + t.padding}" width="${t.width - t.padding * 2}" height="${t.height - t.padding * 2}">
          <div xmlns="http://www.w3.org/1999/xhtml" style="color:${t.textColor};font-size:${t.fontSize}px;text-align:${t.textAlign};font-family:system-ui,sans-serif;line-height:1.4;overflow:hidden;">${escapeXml(t.content).replace(/\n/g, "<br/>")}</div>
        </foreignObject>
      </g>`;
    }).join("\n");

    // Devices rendered as colored rounded rectangles (vector-friendly, no icon lib)
    const deviceSvg = devices.filter(d => d.visible).map(d => {
      const cx = d.x + d.width / 2, cy = d.y + d.height / 2;
      return `<g transform="rotate(${d.rotation} ${cx} ${cy})">
        <rect x="${d.x}" y="${d.y}" width="${d.width}" height="${d.height}" rx="10" fill="${d.color}" stroke="rgba(0,0,0,0.15)" stroke-width="1" />
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="${d.iconColor}" font-weight="600">${escapeXml(d.type.slice(0, 6).toUpperCase())}</text>
        <rect x="${d.x}" y="${d.y + d.height + 4}" width="${d.width}" height="16" rx="3" fill="#ffffff" stroke="#e5e7eb" />
        <text x="${cx}" y="${d.y + d.height + 15}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#111827">${escapeXml(d.label)}</text>
      </g>`;
    }).join("\n");

    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="${minX} ${minY} ${w} ${h}">
  <rect x="${minX}" y="${minY}" width="${w}" height="${h}" fill="#ffffff" />
  ${regionSvg}
  ${connSvg}
  ${deviceSvg}
  ${textSvg}
</svg>`;

    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `watchdocs-diagram-${Date.now()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("SVG exported");
  }, [devices, connections, textBoxes, regions]);
  
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      switch (e.key) {
        case "Delete":
        case "Backspace":
          deleteSelected();
          break;
        case "Escape":
          setConnectingFrom(null);
          setGhostLine(null);
          setCurrentTool("select");
          break;
        case "v":
          setCurrentTool("select");
          break;
        case "h":
          setCurrentTool("pan");
          break;
        case "c":
          setCurrentTool("connect");
          break;
        case "t":
          setCurrentTool("textbox");
          break;
        case "r":
          setCurrentTool("region");
          break;
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [deleteSelected]);
  
  // Get selected elements
  const selectedDevice = devices.find(d => d.id === selectedDeviceId);
  const selectedConnection = connections.find(c => c.id === selectedConnectionId);
  const selectedTextBox = textBoxes.find(t => t.id === selectedTextBoxId);
  const selectedRegion = regions.find(r => r.id === selectedRegionId);
  
  // Render connection path
  const renderConnectionPath = useCallback((conn: Connection) => {
    const fromDevice = devices.find(d => d.id === conn.fromId);
    const toDevice = devices.find(d => d.id === conn.toId);
    if (!fromDevice || !toDevice) return null;
    
    const x1 = fromDevice.x + fromDevice.width / 2;
    const y1 = fromDevice.y + fromDevice.height / 2;
    const x2 = toDevice.x + toDevice.width / 2;
    const y2 = toDevice.y + toDevice.height / 2;
    
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    
    let path = "";
    if (conn.routingType === "straight") {
      path = `M ${x1} ${y1} L ${x2} ${y2}`;
    } else if (conn.routingType === "orthogonal") {
      path = `M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`;
    } else {
      path = `M ${x1} ${y1} Q ${midX} ${y1} ${midX} ${midY} Q ${midX} ${y2} ${x2} ${y2}`;
    }
    
    const dashArray = conn.lineStyle === "dashed" ? "8,4" : conn.lineStyle === "dotted" ? "2,4" : "none";
    
    return (
      <g key={conn.id} data-connection={conn.id} onClick={(e) => handleConnectionClick(conn.id, e)}>
        <path d={path} stroke="transparent" strokeWidth={12} fill="none" className="cursor-pointer" />
        <path
          d={path}
          stroke={conn.color}
          strokeWidth={conn.lineWidth}
          strokeDasharray={dashArray}
          fill="none"
          className={`${selectedConnectionId === conn.id ? "drop-shadow-[0_0_4px_currentColor]" : ""} ${conn.animated ? "animate-pulse" : ""}`}
        />
        {conn.animated && (
          <circle r={4} fill={conn.color}>
            <animateMotion dur={`${3 / conn.animationSpeed}s`} repeatCount="indefinite" path={path} />
          </circle>
        )}
        {conn.label && (
          <text
            x={x1 + (x2 - x1) * conn.labelPosition}
            y={y1 + (y2 - y1) * conn.labelPosition - 8}
            textAnchor="middle"
            className="fill-foreground text-xs font-medium pointer-events-none select-none"
            style={{ fontSize: 11 }}
          >
            {conn.label}
          </text>
        )}
        {selectedConnectionId === conn.id && (
          <>
            <circle cx={x1} cy={y1} r={6} fill={conn.color} stroke="white" strokeWidth={2} />
            <circle cx={x2} cy={y2} r={6} fill={conn.color} stroke="white" strokeWidth={2} />
          </>
        )}
      </g>
    );
  }, [devices, selectedConnectionId, handleConnectionClick]);
  
  // Get device icon component
  const getDeviceIcon = useCallback((type: string) => {
    const deviceType = DEVICE_CATALOG.find(d => d.type === type);
    return deviceType?.icon || PCIcon;
  }, []);
  
  // Device Library Panel
  const DeviceLibrary = () => (
    <div className="flex flex-col h-full">
      <Tabs value={libraryTab} onValueChange={setLibraryTab} className="flex-1 flex flex-col">
        <TabsList className="grid grid-cols-3 gap-1 m-2 bg-muted/50">
          <TabsTrigger value="network" className="text-xs px-2">Network</TabsTrigger>
          <TabsTrigger value="security" className="text-xs px-2">Security</TabsTrigger>
          <TabsTrigger value="compute" className="text-xs px-2">Compute</TabsTrigger>
        </TabsList>
        <TabsList className="grid grid-cols-3 gap-1 mx-2 mb-2 bg-muted/50">
          <TabsTrigger value="cloud" className="text-xs px-2">Cloud</TabsTrigger>
          <TabsTrigger value="brand" className="text-xs px-2">Brands</TabsTrigger>
          <TabsTrigger value="infrastructure" className="text-xs px-2">Infra</TabsTrigger>
        </TabsList>
        
        <ScrollArea className="flex-1 px-2">
          {["network", "security", "compute", "cloud", "brand", "infrastructure"].map(category => (
            <TabsContent key={category} value={category} className="mt-0 space-y-1">
              {DEVICE_CATALOG.filter(d => d.category === category).map(device => {
                const IconComponent = device.icon;
                return (
                  <button
                    key={device.id}
                    onClick={() => addDevice(device)}
                    className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors text-left group"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{ backgroundColor: device.defaultColor + "20" }}
                    >
                      <IconComponent size={24} color={device.defaultColor} />
                    </div>
                    <span className="text-sm font-medium">{device.label}</span>
                  </button>
                );
              })}
            </TabsContent>
          ))}
        </ScrollArea>
      </Tabs>
      
      <div className="p-2 border-t border-border space-y-2">
        <p className="text-xs text-muted-foreground font-medium px-1">Tools (Keyboard Shortcuts)</p>
        <div className="grid grid-cols-5 gap-1">
          <Button variant={currentTool === "select" ? "secondary" : "ghost"} size="sm" onClick={() => setCurrentTool("select")} className="h-9" title="Select (V)">
            <MousePointer2 className="h-4 w-4" />
          </Button>
          <Button variant={currentTool === "pan" ? "secondary" : "ghost"} size="sm" onClick={() => setCurrentTool("pan")} className="h-9" title="Pan (H)">
            <Hand className="h-4 w-4" />
          </Button>
          <Button variant={currentTool === "connect" ? "secondary" : "ghost"} size="sm" onClick={() => setCurrentTool("connect")} className="h-9" title="Connect (C)">
            <Link2 className="h-4 w-4" />
          </Button>
          <Button variant={currentTool === "textbox" ? "secondary" : "ghost"} size="sm" onClick={() => setCurrentTool("textbox")} className="h-9" title="Text Box (T)">
            <Type className="h-4 w-4" />
          </Button>
          <Button variant={currentTool === "region" ? "secondary" : "ghost"} size="sm" onClick={() => setCurrentTool("region")} className="h-9" title="Region (R)">
            <Square className="h-4 w-4" />
          </Button>
        </div>
        
        {currentTool === "connect" && (
          <div className="space-y-2">
            <Select value={selectedConnectionType} onValueChange={setSelectedConnectionType}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue placeholder="Connection type" />
              </SelectTrigger>
              <SelectContent>
                {CONNECTION_TYPES.map(ct => (
                  <SelectItem key={ct.id} value={ct.id}>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ct.color }} />
                      <span>{ct.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {connectingFrom && (
              <p className="text-xs text-primary px-1 animate-pulse">
                Click a device to complete the connection...
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
  
  // Inspector Panel
  const InspectorPanel = () => {
    if (!selectedDevice && !selectedConnection && !selectedTextBox && !selectedRegion) {
      return (
        <div className="p-4 text-center text-muted-foreground">
          <Layers className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">Select an element to inspect</p>
          <p className="text-xs mt-1">Click on a device, connection, or text box</p>
        </div>
      );
    }
    
    if (selectedDevice) {
      const deviceType = DEVICE_CATALOG.find(d => d.type === selectedDevice.type);
      const IconComponent = deviceType?.icon || PCIcon;
      
      return (
        <div className="p-3 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: selectedDevice.color + "30" }}>
              <IconComponent size={28} color={selectedDevice.color} />
            </div>
            <div className="flex-1">
              <Input
                value={selectedDevice.label}
                onChange={(e) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, label: e.target.value } : d))}
                className="h-8 font-medium"
              />
              <p className="text-xs text-muted-foreground mt-1 capitalize">{deviceType?.category}</p>
            </div>
          </div>
          
          <Tabs value={inspectorTab} onValueChange={setInspectorTab}>
            <TabsList className="grid grid-cols-3 w-full">
              <TabsTrigger value="properties" className="text-xs">Properties</TabsTrigger>
              <TabsTrigger value="style" className="text-xs">Style</TabsTrigger>
              <TabsTrigger value="notes" className="text-xs">Notes</TabsTrigger>
            </TabsList>
            
            <TabsContent value="properties" className="space-y-3 mt-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs">X</Label>
                  <Input type="number" value={Math.round(selectedDevice.x)} onChange={(e) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, x: Number(e.target.value) } : d))} className="h-8" />
                </div>
                <div>
                  <Label className="text-xs">Y</Label>
                  <Input type="number" value={Math.round(selectedDevice.y)} onChange={(e) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, y: Number(e.target.value) } : d))} className="h-8" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs">Width</Label>
                  <Input type="number" value={selectedDevice.width} onChange={(e) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, width: Number(e.target.value) } : d))} className="h-8" />
                </div>
                <div>
                  <Label className="text-xs">Height</Label>
                  <Input type="number" value={selectedDevice.height} onChange={(e) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, height: Number(e.target.value) } : d))} className="h-8" />
                </div>
              </div>
              <div>
                <Label className="text-xs">Rotation ({selectedDevice.rotation}deg)</Label>
                <Slider value={[selectedDevice.rotation]} onValueChange={([v]) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, rotation: v } : d))} min={0} max={360} step={15} className="mt-2" />
              </div>
              <div className="pt-2 border-t border-border space-y-2">
                <div>
                  <Label className="text-xs">IP Address</Label>
                  <Input placeholder="192.168.1.1" value={selectedDevice.properties.ip || ""} onChange={(e) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, properties: { ...d.properties, ip: e.target.value } } : d))} className="h-8 mt-1 font-mono text-xs" />
                </div>
                <div>
                  <Label className="text-xs">MAC Address</Label>
                  <Input placeholder="AA:BB:CC:DD:EE:FF" value={selectedDevice.properties.mac || ""} onChange={(e) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, properties: { ...d.properties, mac: e.target.value } } : d))} className="h-8 mt-1 font-mono text-xs" />
                </div>
                <div>
                  <Label className="text-xs">Model</Label>
                  <Input placeholder="Device model" value={selectedDevice.properties.model || ""} onChange={(e) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, properties: { ...d.properties, model: e.target.value } } : d))} className="h-8 mt-1" />
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="style" className="space-y-3 mt-3">
              <div>
                <Label className="text-xs font-medium">Color</Label>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {PRESET_COLORS.map(color => (
                    <button key={color} onClick={() => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, color } : d))} className={`w-6 h-6 rounded-md border-2 transition-transform hover:scale-110 ${selectedDevice.color === color ? "border-foreground scale-110" : "border-transparent"}`} style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-xs">Locked</Label>
                <Switch checked={selectedDevice.locked} onCheckedChange={(v) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, locked: v } : d))} />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-xs">Visible</Label>
                <Switch checked={selectedDevice.visible} onCheckedChange={(v) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, visible: v } : d))} />
              </div>
            </TabsContent>
            
            <TabsContent value="notes" className="mt-3">
              <Textarea placeholder="Add notes about this device..." value={selectedDevice.properties.notes || ""} onChange={(e) => setDevices(prev => prev.map(d => d.id === selectedDevice.id ? { ...d, properties: { ...d.properties, notes: e.target.value } } : d))} className="min-h-[150px] resize-none" />
            </TabsContent>
          </Tabs>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1" onClick={() => {
              const copy = { ...selectedDevice, id: `device-${Date.now()}`, x: selectedDevice.x + 20, y: selectedDevice.y + 20, label: `${selectedDevice.label} (copy)` };
              setDevices(prev => [...prev, copy]);
              setSelectedDeviceId(copy.id);
              toast.success("Device duplicated");
            }}>
              <Copy className="h-4 w-4 mr-2" />
              Duplicate
            </Button>
            <Button variant="destructive" size="sm" className="flex-1" onClick={deleteSelected}>
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>
      );
    }
    
    if (selectedConnection) {
      return (
        <div className="p-3 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
              <Link2 className="h-5 w-5" style={{ color: selectedConnection.color }} />
            </div>
            <div>
              <p className="font-medium text-sm">Connection</p>
              <p className="text-xs text-muted-foreground">
                {devices.find(d => d.id === selectedConnection.fromId)?.label} → {devices.find(d => d.id === selectedConnection.toId)?.label}
              </p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Type</Label>
              <Select value={selectedConnection.connectionType} onValueChange={(v) => { const ct = CONNECTION_TYPES.find(c => c.id === v); setConnections(prev => prev.map(c => c.id === selectedConnection.id ? { ...c, connectionType: v as Connection["connectionType"], color: ct?.color || c.color } : c)); }}>
                <SelectTrigger className="h-8 mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CONNECTION_TYPES.map(ct => (
                    <SelectItem key={ct.id} value={ct.id}>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ct.color }} />
                        <span>{ct.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Line Style</Label>
              <Select value={selectedConnection.lineStyle} onValueChange={(v) => setConnections(prev => prev.map(c => c.id === selectedConnection.id ? { ...c, lineStyle: v as Connection["lineStyle"] } : c))}>
                <SelectTrigger className="h-8 mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="solid">Solid ───────</SelectItem>
                  <SelectItem value="dashed">Dashed - - - -</SelectItem>
                  <SelectItem value="dotted">Dotted · · · · ·</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Routing</Label>
              <Select value={selectedConnection.routingType} onValueChange={(v) => setConnections(prev => prev.map(c => c.id === selectedConnection.id ? { ...c, routingType: v as Connection["routingType"] } : c))}>
                <SelectTrigger className="h-8 mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="straight">Straight</SelectItem>
                  <SelectItem value="orthogonal">Orthogonal (90 deg)</SelectItem>
                  <SelectItem value="curved">Curved</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Line Width ({selectedConnection.lineWidth}px)</Label>
              <Slider value={[selectedConnection.lineWidth]} onValueChange={([v]) => setConnections(prev => prev.map(c => c.id === selectedConnection.id ? { ...c, lineWidth: v } : c))} min={1} max={8} step={0.5} className="mt-2" />
            </div>
            <div>
              <Label className="text-xs">Color</Label>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {PRESET_COLORS.map(color => (
                  <button key={color} onClick={() => setConnections(prev => prev.map(c => c.id === selectedConnection.id ? { ...c, color } : c))} className={`w-6 h-6 rounded-md border-2 transition-transform hover:scale-110 ${selectedConnection.color === color ? "border-foreground scale-110" : "border-transparent"}`} style={{ backgroundColor: color }} />
                ))}
              </div>
            </div>
            <div>
              <Label className="text-xs">Label</Label>
              <Input placeholder="Connection label" value={selectedConnection.label} onChange={(e) => setConnections(prev => prev.map(c => c.id === selectedConnection.id ? { ...c, label: e.target.value } : c))} className="h-8 mt-1" />
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-xs">Animated Flow</Label>
              <Switch checked={selectedConnection.animated} onCheckedChange={(v) => setConnections(prev => prev.map(c => c.id === selectedConnection.id ? { ...c, animated: v } : c))} />
            </div>
            {selectedConnection.animated && (
              <div>
                <Label className="text-xs">Speed ({selectedConnection.animationSpeed.toFixed(1)}x)</Label>
                <Slider value={[selectedConnection.animationSpeed]} onValueChange={([v]) => setConnections(prev => prev.map(c => c.id === selectedConnection.id ? { ...c, animationSpeed: v } : c))} min={0.5} max={3} step={0.1} className="mt-2" />
              </div>
            )}
          </div>
          
          <Button variant="destructive" size="sm" className="w-full" onClick={deleteSelected}>
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Connection
          </Button>
        </div>
      );
    }
    
    if (selectedTextBox) {
      return (
        <div className="p-3 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
              <Type className="h-5 w-5" />
            </div>
            <p className="font-medium text-sm">Text Box</p>
          </div>
          
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Content</Label>
              <Textarea value={selectedTextBox.content} onChange={(e) => setTextBoxes(prev => prev.map(t => t.id === selectedTextBox.id ? { ...t, content: e.target.value } : t))} className="min-h-[80px] mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs">Width</Label>
                <Input type="number" value={selectedTextBox.width} onChange={(e) => setTextBoxes(prev => prev.map(t => t.id === selectedTextBox.id ? { ...t, width: Number(e.target.value) } : t))} className="h-8" />
              </div>
              <div>
                <Label className="text-xs">Height</Label>
                <Input type="number" value={selectedTextBox.height} onChange={(e) => setTextBoxes(prev => prev.map(t => t.id === selectedTextBox.id ? { ...t, height: Number(e.target.value) } : t))} className="h-8" />
              </div>
            </div>
            <div>
              <Label className="text-xs">Background</Label>
              <Select value={selectedTextBox.backgroundType} onValueChange={(v) => setTextBoxes(prev => prev.map(t => t.id === selectedTextBox.id ? { ...t, backgroundType: v as TextBox["backgroundType"] } : t))}>
                <SelectTrigger className="h-8 mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="solid">Solid</SelectItem>
                  <SelectItem value="transparent">Transparent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {selectedTextBox.backgroundType !== "transparent" && (
              <div>
                <Label className="text-xs">Background Color</Label>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {PRESET_COLORS.map(color => (
                    <button key={color} onClick={() => setTextBoxes(prev => prev.map(t => t.id === selectedTextBox.id ? { ...t, backgroundColor: color } : t))} className={`w-6 h-6 rounded-md border-2 transition-transform hover:scale-110 ${selectedTextBox.backgroundColor === color ? "border-foreground scale-110" : "border-transparent"}`} style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
            )}
            <div>
              <Label className="text-xs">Text Color</Label>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {["#ffffff", "#f8fafc", "#94a3b8", "#1e293b", "#000000"].map(color => (
                  <button key={color} onClick={() => setTextBoxes(prev => prev.map(t => t.id === selectedTextBox.id ? { ...t, textColor: color } : t))} className={`w-6 h-6 rounded-md border-2 transition-transform hover:scale-110 ${selectedTextBox.textColor === color ? "border-foreground scale-110" : "border-transparent"}`} style={{ backgroundColor: color }} />
                ))}
              </div>
            </div>
            <div>
              <Label className="text-xs">Font Size ({selectedTextBox.fontSize}px)</Label>
              <Slider value={[selectedTextBox.fontSize]} onValueChange={([v]) => setTextBoxes(prev => prev.map(t => t.id === selectedTextBox.id ? { ...t, fontSize: v } : t))} min={10} max={32} step={1} className="mt-2" />
            </div>
            <div>
              <Label className="text-xs">Text Align</Label>
              <div className="flex gap-1 mt-1">
                {(["left", "center", "right"] as const).map(align => (
                  <Button key={align} variant={selectedTextBox.textAlign === align ? "secondary" : "ghost"} size="sm" onClick={() => setTextBoxes(prev => prev.map(t => t.id === selectedTextBox.id ? { ...t, textAlign: align } : t))} className="flex-1 capitalize">{align}</Button>
                ))}
              </div>
            </div>
          </div>
          
          <Button variant="destructive" size="sm" className="w-full" onClick={deleteSelected}>
            <Trash2 className="h-4 w-4 mr-2" />Delete Text Box
          </Button>
        </div>
      );
    }
    
    if (selectedRegion) {
      return (
        <div className="p-3 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
              <Square className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <Input value={selectedRegion.name} onChange={(e) => setRegions(prev => prev.map(r => r.id === selectedRegion.id ? { ...r, name: e.target.value } : r))} className="h-8 font-medium" />
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs">Width</Label>
                <Input type="number" value={selectedRegion.width} onChange={(e) => setRegions(prev => prev.map(r => r.id === selectedRegion.id ? { ...r, width: Number(e.target.value) } : r))} className="h-8" />
              </div>
              <div>
                <Label className="text-xs">Height</Label>
                <Input type="number" value={selectedRegion.height} onChange={(e) => setRegions(prev => prev.map(r => r.id === selectedRegion.id ? { ...r, height: Number(e.target.value) } : r))} className="h-8" />
              </div>
            </div>
            <div>
              <Label className="text-xs">Color</Label>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {PRESET_COLORS.map(color => (
                  <button key={color} onClick={() => setRegions(prev => prev.map(r => r.id === selectedRegion.id ? { ...r, fillColor: color + "20", strokeColor: color } : r))} className={`w-6 h-6 rounded-md border-2 transition-transform hover:scale-110 ${selectedRegion.strokeColor === color ? "border-foreground scale-110" : "border-transparent"}`} style={{ backgroundColor: color }} />
                ))}
              </div>
            </div>
            <div>
              <Label className="text-xs">Border</Label>
              <Select value={selectedRegion.strokeStyle} onValueChange={(v) => setRegions(prev => prev.map(r => r.id === selectedRegion.id ? { ...r, strokeStyle: v as Region["strokeStyle"] } : r))}>
                <SelectTrigger className="h-8 mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="solid">Solid</SelectItem>
                  <SelectItem value="dashed">Dashed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Button variant="destructive" size="sm" className="w-full" onClick={deleteSelected}>
            <Trash2 className="h-4 w-4 mr-2" />Delete Region
          </Button>
        </div>
      );
    }
    
    return null;
  };
  
  return (
    <div className="flex flex-col h-full bg-background">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-border bg-card/50 p-2 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <Sheet open={mobileLibraryOpen} onOpenChange={setMobileLibraryOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 px-2.5 md:hidden">
                <Layers className="h-4 w-4 sm:mr-1.5" />
                <span className="hidden sm:inline">Devices</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[85vw] max-w-[300px] p-0 sm:w-[300px]">
              <SheetHeader className="border-b border-border p-4">
                <SheetTitle>Device Library</SheetTitle>
              </SheetHeader>
              <DeviceLibrary />
            </SheetContent>
          </Sheet>

          <Button variant="outline" size="sm" className="h-8 px-2.5" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4 sm:mr-1.5" />
            <span className="hidden sm:inline">Upload Background</span>
          </Button>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleBackgroundUpload} className="hidden" />

          {backgroundImage && (
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 px-2.5">
                  <ImageIcon className="h-4 w-4 sm:mr-1.5" />
                  <span className="hidden sm:inline">BG</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-56">
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs">Opacity ({Math.round(backgroundOpacity * 100)}%)</Label>
                    <Slider
                      value={[backgroundOpacity]}
                      onValueChange={([v]) => setBackgroundOpacity(v)}
                      min={0.1}
                      max={1}
                      step={0.1}
                      className="mt-2"
                    />
                  </div>
                  <Button variant="destructive" size="sm" className="w-full" onClick={() => setBackgroundImage(null)}>
                    Remove
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>

        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs font-medium lg:flex">
            {currentTool === "select" && (
              <>
                <MousePointer2 className="h-3 w-3" /> Select
              </>
            )}
            {currentTool === "pan" && (
              <>
                <Hand className="h-3 w-3" /> Pan
              </>
            )}
            {currentTool === "connect" && (
              <>
                <Link2 className="h-3 w-3" /> Connect
              </>
            )}
            {currentTool === "textbox" && (
              <>
                <Type className="h-3 w-3" /> Text
              </>
            )}
            {currentTool === "region" && (
              <>
                <Square className="h-3 w-3" /> Region
              </>
            )}
          </div>

          <div className="mx-1 hidden h-4 w-px bg-border lg:block" />

          <Button
            variant={gridEnabled ? "secondary" : "ghost"}
            size="icon"
            className="h-8 w-8"
            onClick={() => setGridEnabled(!gridEnabled)}
            title="Toggle Grid"
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={panLocked ? "secondary" : "ghost"}
            size="icon"
            className="h-8 w-8"
            onClick={() => setPanLocked(!panLocked)}
            title="Lock Pan"
          >
            {panLocked ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
          </Button>

          <div className="mx-1 hidden h-4 w-px bg-border sm:block" />

          <Button variant="ghost" size="icon" className="hidden h-8 w-8 sm:inline-flex" onClick={handleZoomOut}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="hidden w-12 text-center font-mono text-xs sm:inline">{Math.round(zoom * 100)}%</span>
          <Button variant="ghost" size="icon" className="hidden h-8 w-8 sm:inline-flex" onClick={handleZoomIn}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleFit} title="Fit view">
            <Maximize2 className="h-4 w-4" />
          </Button>

          <div className="mx-1 h-4 w-px bg-border" />

          <Button variant="outline" size="sm" className="h-8 px-2.5 text-red-500 hover:bg-red-500/10 hover:text-red-600" onClick={clearCanvas}>
            <Trash2 className="h-4 w-4 sm:mr-1.5" />
            <span className="hidden sm:inline">Clear</span>
          </Button>
          <Button variant="outline" size="sm" className="h-8 px-2.5" onClick={saveDiagram}>
            <Save className="h-4 w-4 sm:mr-1.5" />
            <span className="hidden sm:inline">Save</span>
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 px-2.5">
                <Download className="h-4 w-4 sm:mr-1.5" />
                <span className="hidden sm:inline">Export</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-44 p-1">
              <button
                onClick={exportDiagram}
                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent"
              >
                <Download className="h-4 w-4" />
                Export as JSON
              </button>
              <button
                onClick={exportDiagramAsSVG}
                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent"
              >
                <ImageIcon className="h-4 w-4" />
                Export as SVG
              </button>
            </PopoverContent>
          </Popover>

          <Button
            variant="ghost"
            size="icon"
            className="hidden h-8 w-8 md:inline-flex"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            title={sidebarOpen ? "Collapse inspector" : "Expand inspector"}
          >
            {sidebarOpen ? <PanelRightClose className="h-4 w-4" /> : <PanelRightOpen className="h-4 w-4" />}
          </Button>

          <Sheet open={mobileInspectorOpen} onOpenChange={setMobileInspectorOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 px-2.5 md:hidden">
                <Settings2 className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[90vw] max-w-[340px] p-0">
              <SheetHeader className="border-b border-border p-4">
                <SheetTitle>Inspector</SheetTitle>
              </SheetHeader>
              <ScrollArea className="h-[calc(100vh-60px)]">
                <InspectorPanel />
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      
      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Device Library Sidebar - Desktop */}
        <div className="hidden md:flex w-64 border-r border-border bg-card/30 flex-col">
          <div className="p-3 border-b border-border">
            <h3 className="font-semibold text-sm flex items-center gap-2"><Layers className="h-4 w-4" />Device Library</h3>
          </div>
          <DeviceLibrary />
        </div>
        
        {/* Canvas */}
        <div
          ref={canvasRef}
          className={`flex-1 relative overflow-hidden ${currentTool === "pan" || isPanning ? "cursor-grab" : ""} ${isPanning ? "cursor-grabbing" : ""}`}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={handleCanvasPointerUp}
          onPointerLeave={handleCanvasPointerUp}
          style={{ touchAction: "none" }}
        >
          {gridEnabled && (
            <div
              className="absolute inset-0 pointer-events-none opacity-30"
              style={{
                backgroundImage: `linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)`,
                backgroundSize: `${gridSize * zoom}px ${gridSize * zoom}px`,
                backgroundPosition: `${panOffset.x}px ${panOffset.y}px`,
              }}
            />
          )}
          
          {backgroundImage && (
            <div className="absolute pointer-events-none" style={{ transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`, transformOrigin: "0 0", opacity: backgroundOpacity }}>
              <img src={backgroundImage} alt="Background" className="max-w-none" crossOrigin="anonymous" />
            </div>
          )}
          
          <svg className="absolute inset-0 pointer-events-none" style={{ transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`, transformOrigin: "0 0", overflow: "visible" }}>
            <g className="pointer-events-auto">{connections.map(renderConnectionPath)}</g>
            {ghostLine && (
              <line x1={ghostLine.x1} y1={ghostLine.y1} x2={ghostLine.x2} y2={ghostLine.y2} stroke={CONNECTION_TYPES.find(c => c.id === selectedConnectionType)?.color || "#6b7280"} strokeWidth={2} strokeDasharray="8,4" className="pointer-events-none" />
            )}
          </svg>
          
          <div className="absolute" style={{ transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`, transformOrigin: "0 0" }}>
            {regions.map(region => (
              <div
                key={region.id}
                data-region={region.id}
                onPointerDown={(e) => handleRegionDragStart(region.id, e)}
                className={`absolute cursor-move ${selectedRegionId === region.id ? "ring-2 ring-primary" : ""}`}
                style={{ left: region.x, top: region.y, width: region.width, height: region.height, backgroundColor: region.fillColor, border: `${region.strokeWidth}px ${region.strokeStyle} ${region.strokeColor}`, borderRadius: 8, zIndex: region.zIndex }}
              >
                <span className="absolute -top-6 left-2 text-xs font-medium px-2 py-0.5 rounded text-white" style={{ backgroundColor: region.strokeColor }}>{region.name}</span>
              </div>
            ))}
            
            {textBoxes.map(textBox => (
              <div
                key={textBox.id}
                data-textbox={textBox.id}
                onPointerDown={(e) => handleTextBoxDragStart(textBox.id, e)}
                className={`absolute cursor-move ${selectedTextBoxId === textBox.id ? "ring-2 ring-primary" : ""}`}
                style={{ left: textBox.x, top: textBox.y, width: textBox.width, height: textBox.height, backgroundColor: textBox.backgroundType === "transparent" ? "transparent" : textBox.backgroundColor, border: `${textBox.borderWidth}px solid ${textBox.borderColor}`, borderRadius: textBox.borderRadius, padding: textBox.padding, color: textBox.textColor, fontSize: textBox.fontSize, textAlign: textBox.textAlign, zIndex: textBox.zIndex, overflow: "hidden" }}
              >
                {textBox.content}
              </div>
            ))}
            
            {devices.filter(d => d.visible).map(device => {
              const IconComponent = getDeviceIcon(device.type);
              const isSelected = selectedDeviceId === device.id;
              const isConnecting = connectingFrom === device.id;
              
              return (
                <div
                  key={device.id}
                  data-device={device.id}
                  onPointerDown={(e) => handleDeviceDragStart(device.id, e)}
                  onClick={(e) => handleDeviceClick(device.id, e)}
                  className={`absolute flex flex-col items-center justify-center cursor-pointer transition-all ${isSelected ? "ring-2 ring-primary shadow-lg scale-110" : "hover:scale-105"} ${isConnecting ? "ring-2 ring-green-500 ring-offset-2" : ""} ${device.locked ? "cursor-not-allowed opacity-75" : "cursor-move"}`}
                  style={{ left: device.x, top: device.y, width: device.width, height: device.height, transform: `rotate(${device.rotation}deg)`, zIndex: device.zIndex }}
                >
                  <div className="w-full h-full rounded-lg flex items-center justify-center shadow-md transition-shadow hover:shadow-lg" style={{ backgroundColor: device.color }}>
                    <IconComponent size={Math.min(device.width, device.height) * 0.55} color={device.iconColor} />
                  </div>
                  <span className="absolute -bottom-5 text-xs font-medium whitespace-nowrap px-1.5 py-0.5 rounded bg-background/90 backdrop-blur-sm border border-border shadow-sm" style={{ transform: `rotate(${-device.rotation}deg)` }}>{device.label}</span>
                  {currentTool === "connect" && <div className="absolute inset-0 rounded-lg border-2 border-dashed border-primary/50 animate-pulse" />}
                </div>
              );
            })}
          </div>
          
          {devices.length === 0 && textBoxes.length === 0 && regions.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center text-muted-foreground bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border">
                <Layers className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm font-medium">Start building your diagram</p>
                <p className="text-xs mt-1">Drag devices from the library or use the tools</p>
              </div>
            </div>
          )}

          {/* Mobile floating tool dock + zoom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex flex-col items-center gap-2 px-3 md:hidden">
            <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-border bg-card/95 p-1 shadow-lg backdrop-blur">
              <Button variant={currentTool === "select" ? "secondary" : "ghost"} size="icon" className="h-9 w-9 rounded-full" onClick={() => setCurrentTool("select")} title="Select">
                <MousePointer2 className="h-4 w-4" />
              </Button>
              <Button variant={currentTool === "pan" ? "secondary" : "ghost"} size="icon" className="h-9 w-9 rounded-full" onClick={() => setCurrentTool("pan")} title="Pan">
                <Hand className="h-4 w-4" />
              </Button>
              <Button variant={currentTool === "connect" ? "secondary" : "ghost"} size="icon" className="h-9 w-9 rounded-full" onClick={() => setCurrentTool("connect")} title="Connect">
                <Link2 className="h-4 w-4" />
              </Button>
              <Button variant={currentTool === "textbox" ? "secondary" : "ghost"} size="icon" className="h-9 w-9 rounded-full" onClick={() => setCurrentTool("textbox")} title="Text">
                <Type className="h-4 w-4" />
              </Button>
              <Button variant={currentTool === "region" ? "secondary" : "ghost"} size="icon" className="h-9 w-9 rounded-full" onClick={() => setCurrentTool("region")} title="Region">
                <Square className="h-4 w-4" />
              </Button>
              <div className="mx-0.5 h-5 w-px bg-border" />
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full" onClick={handleZoomOut} title="Zoom out">
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full" onClick={handleZoomIn} title="Zoom in">
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>
            {connectingFrom && (
              <div className="pointer-events-none rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[11px] text-primary backdrop-blur">
                Tap another device to connect
              </div>
            )}
          </div>
        </div>
        
        {sidebarOpen && (
          <div className="hidden md:flex w-72 border-l border-border bg-card/30 flex-col">
            <div className="p-3 border-b border-border">
              <h3 className="font-semibold text-sm flex items-center gap-2"><Settings2 className="h-4 w-4" />Inspector</h3>
            </div>
            <ScrollArea className="flex-1"><InspectorPanel /></ScrollArea>
          </div>
        )}
      </div>
      
      <div className="flex items-center justify-between gap-2 border-t border-border bg-card/50 px-3 py-1.5 text-[11px] text-muted-foreground sm:text-xs">
        <div className="flex min-w-0 items-center gap-2 overflow-x-auto whitespace-nowrap sm:gap-4">
          <span>{devices.length} devices</span>
          <span>{connections.length} conns</span>
          <span className="hidden sm:inline">{textBoxes.length} text boxes</span>
          <span className="hidden sm:inline">{regions.length} regions</span>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <span className="font-mono">{Math.round(zoom * 100)}%</span>
          {snapToGrid && <span className="font-medium text-primary">Snap</span>}
        </div>
      </div>
    </div>
  );
}

export default PlaygroundDiagram;

function escapeXml(s: string): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
