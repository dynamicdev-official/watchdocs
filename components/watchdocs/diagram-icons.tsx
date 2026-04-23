"use client";

import React from "react";

// Brand Logos as SVG Components
export const ProxmoxLogo = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="20" height="20" rx="3" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.5"/>
    <path d="M6 8h4v2H8v6H6V8zm6 0h4c1.1 0 2 .9 2 2v2c0 1.1-.9 2-2 2h-2v2h-2V8zm2 4h2v-2h-2v2z" fill={color}/>
  </svg>
);

export const DockerLogo = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 3h2v2h-2V3zm-3 0h2v2h-2V3zm-3 0h2v2H7V3zm9 3h2v2h-2V6zm-3 0h2v2h-2V6zm-3 0h2v2h-2V6zm-3 0h2v2H7V6zm-3 0h2v2H4V6zm9 3h2v2h-2V9zm-3 0h2v2h-2V9zm-3 0h2v2H7V9zm-3 0h2v2H4V9z" fill={color} fillOpacity="0.6"/>
    <path d="M22 11c-.5-.3-1.5-.4-2.3-.2-.2-1.1-.8-2-1.6-2.7l-.3-.3-.3.3c-.6.5-1 1.3-1.1 2.4 0 .4 0 1.1.4 1.7-.3.2-.9.4-1.7.5H2c-.3 1.5-.3 6.2 3.5 9.2 2.9 2.3 7 2.4 11.4.3 3.4-1.6 6.1-5 7.4-9.4.5 0 1.5 0 2.1-.9.1-.1.3-.4.4-.9l.1-.3-.9-.7z" fill={color}/>
  </svg>
);

export const CloudflareLogo = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.5 15.5c.2-.6.1-1.2-.2-1.7-.3-.4-.8-.7-1.3-.8l-8.3-.3c-.1 0-.2-.1-.2-.1 0-.1 0-.2.1-.2.1-.1.2-.2.3-.2l8.4-.3c1.3-.1 2.7-1.2 3.1-2.5l.5-1.6c0-.1.1-.3.1-.4 0-.1 0-.2-.1-.3-1.1-2.5-3.6-4.3-6.4-4.3-3.2 0-6 2.1-6.9 5.1-.6-.5-1.4-.7-2.2-.5-1.3.3-2.2 1.4-2.4 2.7 0 .2-.1.5-.1.7-2 .2-3.6 1.9-3.6 4 0 .2 0 .5.1.7h18c.1 0 .2 0 .3-.1.1-.1.2-.2.2-.3l.6-1.6z" fill={color}/>
    <path d="M19 10.5c-.2 0-.4 0-.6.1l-.2.1-.1-.2c-.5-1.5-1.9-2.5-3.5-2.5-.3 0-.6 0-.9.1l.3 1c.2 0 .4-.1.6-.1 1.1 0 2.1.7 2.5 1.7l.3.7.8-.1c.1 0 .3 0 .4 0 1.2 0 2.2 1 2.2 2.2 0 .1 0 .2 0 .3l-.1.5h.6c.7 0 1.3.6 1.3 1.3h1c0-1.2-1-2.2-2.2-2.3-.2-1.4-1.4-2.5-2.9-2.5z" fill={color} fillOpacity="0.7"/>
  </svg>
);

export const CiscoLogo = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="10" width="2" height="8" rx="1" fill={color}/>
    <rect x="6" y="7" width="2" height="11" rx="1" fill={color}/>
    <rect x="9" y="4" width="2" height="14" rx="1" fill={color}/>
    <rect x="12" y="7" width="2" height="11" rx="1" fill={color}/>
    <rect x="15" y="4" width="2" height="14" rx="1" fill={color}/>
    <rect x="18" y="7" width="2" height="11" rx="1" fill={color}/>
    <rect x="21" y="10" width="2" height="8" rx="1" fill={color}/>
  </svg>
);

export const MikroTikLogo = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <path d="M7 8v8l3-4 2 4 2-4 3 4V8" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

export const UnifiLogo = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5" fill="none"/>
    <path d="M8 9v4c0 2.2 1.8 4 4 4s4-1.8 4-4V9" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none"/>
  </svg>
);

export const HikvisionLogo = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="5" width="18" height="14" rx="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="12" r="1.5" fill={color}/>
    <circle cx="18" cy="7" r="1" fill="#dc2626"/>
  </svg>
);

export const DahuaLogo = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 8h18v10H3V8z" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <ellipse cx="10" cy="13" rx="4" ry="3" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="10" cy="13" r="1" fill={color}/>
    <rect x="16" y="10" width="3" height="6" rx="0.5" fill={color} fillOpacity="0.5"/>
  </svg>
);

// VPS / Cloud Icons
export const VPSIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="3" width="16" height="18" rx="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <line x1="4" y1="7" x2="20" y2="7" stroke={color} strokeWidth="1.5"/>
    <line x1="4" y1="11" x2="20" y2="11" stroke={color} strokeWidth="1.5"/>
    <line x1="4" y1="15" x2="20" y2="15" stroke={color} strokeWidth="1.5"/>
    <circle cx="7" cy="5" r="0.75" fill={color}/>
    <circle cx="7" cy="9" r="0.75" fill={color}/>
    <circle cx="7" cy="13" r="0.75" fill={color}/>
    <rect x="9" y="4" width="8" height="2" rx="0.5" fill={color} fillOpacity="0.3"/>
    <rect x="9" y="8" width="6" height="2" rx="0.5" fill={color} fillOpacity="0.3"/>
    <rect x="9" y="12" width="7" height="2" rx="0.5" fill={color} fillOpacity="0.3"/>
    <rect x="6" y="17" width="4" height="2" rx="0.5" fill="#22c55e"/>
    <rect x="11" y="17" width="4" height="2" rx="0.5" fill="#3b82f6"/>
  </svg>
);

export const CloudIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.5 19h-13C3.6 19 2 17.4 2 15.5c0-1.6 1.1-3 2.6-3.4C4.6 8.5 7.5 6 11 6c3.9 0 7 3.1 7 7h.5c1.9 0 3.5 1.6 3.5 3.5S20.4 19 18.5 19z" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.15"/>
    <path d="M8 14l2 2 4-4" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const AWSIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.5 14.5l2-5 2 5M7 13h3" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 14.5l1-2.5 1 2.5M13 11l1-1.5 1 1.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17 12c.5-.5 1-.3 1.3.2s.2 1.2-.3 1.5c-.8.5-1.5.3-1.5.3" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M4 16.5c2 1.5 5 2 8 2s6-.5 8-2" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M18 17l2-1-1 2" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const AzureIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 18L10 6h3l-6 12H6z" fill={color} fillOpacity="0.7"/>
    <path d="M9 6l9 10.5L15 18l-3.5-5L9 6z" fill={color}/>
  </svg>
);

export const GCPIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 6L6 9v6l6 3 6-3V9l-6-3z" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.15"/>
    <path d="M12 6v6m0 0l6-3m-6 3l-6-3m6 3v6" stroke={color} strokeWidth="1.5"/>
    <circle cx="12" cy="12" r="2" fill={color}/>
  </svg>
);

// Network Equipment Icons
export const RouterIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="8" width="20" height="10" rx="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <circle cx="6" cy="13" r="1.5" fill={color}/>
    <circle cx="10" cy="13" r="1.5" fill={color}/>
    <rect x="14" y="11" width="4" height="4" rx="0.5" fill={color} fillOpacity="0.3"/>
    <line x1="4" y1="8" x2="4" y2="5" stroke={color} strokeWidth="1.5"/>
    <line x1="8" y1="8" x2="8" y2="4" stroke={color} strokeWidth="1.5"/>
    <circle cx="4" cy="4" r="1" fill={color}/>
    <circle cx="8" cy="3" r="1" fill={color}/>
  </svg>
);

export const SwitchIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="8" width="20" height="8" rx="1" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <rect x="4" y="10" width="2" height="4" rx="0.5" fill={color}/>
    <rect x="7" y="10" width="2" height="4" rx="0.5" fill={color}/>
    <rect x="10" y="10" width="2" height="4" rx="0.5" fill={color}/>
    <rect x="13" y="10" width="2" height="4" rx="0.5" fill={color}/>
    <rect x="16" y="10" width="2" height="4" rx="0.5" fill={color}/>
    <rect x="19" y="10" width="2" height="4" rx="0.5" fill={color}/>
    <circle cx="5" cy="12" r="0.5" fill="#22c55e"/>
    <circle cx="8" cy="12" r="0.5" fill="#22c55e"/>
    <circle cx="11" cy="12" r="0.5" fill="#f59e0b"/>
    <circle cx="14" cy="12" r="0.5" fill="#22c55e"/>
  </svg>
);

export const FirewallIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="4" width="18" height="16" rx="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <path d="M3 8h18M3 12h18M3 16h18" stroke={color} strokeWidth="1"/>
    <path d="M8 4v16M12 4v16M16 4v16" stroke={color} strokeWidth="1"/>
    <path d="M12 8l-2 2 2 2 2-2-2-2z" fill="#dc2626"/>
  </svg>
);

export const NVRIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="6" width="20" height="12" rx="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <rect x="4" y="8" width="4" height="3" rx="0.5" fill={color} fillOpacity="0.5"/>
    <rect x="9" y="8" width="4" height="3" rx="0.5" fill={color} fillOpacity="0.5"/>
    <rect x="14" y="8" width="4" height="3" rx="0.5" fill={color} fillOpacity="0.5"/>
    <rect x="4" y="12" width="4" height="3" rx="0.5" fill={color} fillOpacity="0.3"/>
    <circle cx="18" cy="14" r="1.5" fill="#dc2626"/>
    <rect x="4" y="16" width="8" height="1" rx="0.5" fill={color} fillOpacity="0.5"/>
  </svg>
);

export const AccessPointIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="12" cy="16" rx="6" ry="3" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <path d="M6 16V8c0-3.3 2.7-6 6-6s6 2.7 6 6v8" stroke={color} strokeWidth="1.5"/>
    <circle cx="12" cy="16" r="1" fill={color}/>
    <path d="M8 6c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke={color} strokeWidth="1" strokeDasharray="2 1"/>
  </svg>
);

// Security Equipment
export const CCTVIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 8h12l4 4v4H4V8z" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <circle cx="8" cy="12" r="3" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="8" cy="12" r="1" fill={color}/>
    <rect x="2" y="6" width="4" height="4" rx="1" fill={color} fillOpacity="0.3"/>
    <line x1="4" y1="6" x2="4" y2="3" stroke={color} strokeWidth="1.5"/>
    <circle cx="17" cy="10" r="0.75" fill="#dc2626"/>
  </svg>
);

export const PTZIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="10" r="6" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <circle cx="12" cy="10" r="3" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="10" r="1" fill={color}/>
    <rect x="10" y="16" width="4" height="4" rx="0.5" fill={color}/>
    <path d="M8 6l4-3 4 3M6 10l-3 0M18 10l3 0" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="18" cy="6" r="0.75" fill="#dc2626"/>
  </svg>
);

export const DomeIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 14a8 8 0 0 1 16 0" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <rect x="4" y="14" width="16" height="4" rx="1" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.2"/>
    <circle cx="12" cy="11" r="3" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="11" r="1" fill={color}/>
    <line x1="12" y1="18" x2="12" y2="21" stroke={color} strokeWidth="2"/>
  </svg>
);

export const AccessControlIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="3" width="14" height="18" rx="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <rect x="8" y="6" width="8" height="5" rx="1" fill={color} fillOpacity="0.3"/>
    <circle cx="10" cy="14" r="1" fill={color}/>
    <circle cx="14" cy="14" r="1" fill={color}/>
    <circle cx="10" cy="17" r="1" fill={color}/>
    <circle cx="14" cy="17" r="1" fill={color}/>
    <rect x="7" y="12" width="2" height="3" rx="0.5" fill="#22c55e"/>
  </svg>
);

// Compute
export const ServerIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="18" height="6" rx="1" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <rect x="3" y="10" width="18" height="6" rx="1" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <rect x="3" y="17" width="18" height="4" rx="1" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.15"/>
    <circle cx="6" cy="6" r="1" fill="#22c55e"/>
    <circle cx="6" cy="13" r="1" fill="#22c55e"/>
    <circle cx="6" cy="19" r="1" fill="#f59e0b"/>
    <rect x="9" y="5" width="6" height="2" rx="0.5" fill={color} fillOpacity="0.3"/>
    <rect x="9" y="12" width="8" height="2" rx="0.5" fill={color} fillOpacity="0.3"/>
  </svg>
);

export const PCIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="3" width="20" height="13" rx="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <rect x="4" y="5" width="16" height="9" rx="1" fill={color} fillOpacity="0.2"/>
    <line x1="8" y1="19" x2="16" y2="19" stroke={color} strokeWidth="2"/>
    <line x1="12" y1="16" x2="12" y2="19" stroke={color} strokeWidth="1.5"/>
  </svg>
);

export const LaptopIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="4" width="18" height="12" rx="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <rect x="5" y="6" width="14" height="8" rx="1" fill={color} fillOpacity="0.2"/>
    <path d="M2 16h20l-2 4H4l-2-4z" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.15"/>
  </svg>
);

export const SmartphoneIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="2" width="12" height="20" rx="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <rect x="8" y="4" width="8" height="13" rx="1" fill={color} fillOpacity="0.2"/>
    <circle cx="12" cy="19" r="1" fill={color}/>
    <line x1="10" y1="3" x2="14" y2="3" stroke={color} strokeWidth="1"/>
  </svg>
);

// Infrastructure
export const RackIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="2" width="16" height="20" rx="1" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <rect x="6" y="4" width="12" height="3" rx="0.5" fill={color} fillOpacity="0.3"/>
    <rect x="6" y="8" width="12" height="3" rx="0.5" fill={color} fillOpacity="0.3"/>
    <rect x="6" y="12" width="12" height="3" rx="0.5" fill={color} fillOpacity="0.3"/>
    <rect x="6" y="16" width="12" height="3" rx="0.5" fill={color} fillOpacity="0.2"/>
    <circle cx="8" cy="5.5" r="0.5" fill="#22c55e"/>
    <circle cx="8" cy="9.5" r="0.5" fill="#22c55e"/>
    <circle cx="8" cy="13.5" r="0.5" fill="#f59e0b"/>
  </svg>
);

export const UPSIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="16" height="16" rx="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    <path d="M13 8l-4 5h3l-1 4 4-5h-3l1-4z" fill="#f59e0b"/>
    <rect x="6" y="17" width="4" height="2" rx="0.5" fill={color}/>
    <rect x="11" y="17" width="4" height="2" rx="0.5" fill={color}/>
    <circle cx="18" cy="6" r="1" fill="#22c55e"/>
  </svg>
);

export const PatchPanelIcon = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="8" width="20" height="8" rx="1" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
    {[...Array(8)].map((_, i) => (
      <rect key={i} x={4 + i * 2.2} y="10" width="1.5" height="4" rx="0.25" fill={color} fillOpacity="0.6"/>
    ))}
    <text x="12" y="7" textAnchor="middle" fontSize="3" fill={color}>1-24</text>
  </svg>
);

// Connection type visual indicators
export const EthernetSymbol = ({ size = 16, color = "#3b82f6" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <rect x="2" y="4" width="12" height="8" rx="1" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.2"/>
    <line x1="4" y1="7" x2="4" y2="9" stroke={color} strokeWidth="1"/>
    <line x1="6" y1="7" x2="6" y2="9" stroke={color} strokeWidth="1"/>
    <line x1="8" y1="7" x2="8" y2="9" stroke={color} strokeWidth="1"/>
    <line x1="10" y1="7" x2="10" y2="9" stroke={color} strokeWidth="1"/>
    <line x1="12" y1="7" x2="12" y2="9" stroke={color} strokeWidth="1"/>
  </svg>
);

export const FiberSymbol = ({ size = 16, color = "#f97316" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="4" cy="8" r="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.3"/>
    <circle cx="12" cy="8" r="2" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.3"/>
    <line x1="6" y1="8" x2="10" y2="8" stroke={color} strokeWidth="2"/>
  </svg>
);

export const WifiSymbol = ({ size = 16, color = "#8b5cf6" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M2 6c2.5-2 4-2.5 6-2.5s3.5.5 6 2.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M4 9c1.5-1.5 2.5-2 4-2s2.5.5 4 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <circle cx="8" cy="12" r="1.5" fill={color}/>
  </svg>
);

export const VPNSymbol = ({ size = 16, color = "#22c55e" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M8 2l5 3v4c0 3-2.5 5-5 6-2.5-1-5-3-5-6V5l5-3z" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.2"/>
    <path d="M6 8l1.5 1.5L10 7" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Flow animation icons
export const MailFlowIcon = ({ size = 12, color = "#22c55e" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
    <rect x="1" y="2" width="10" height="8" rx="1" fill={color}/>
    <path d="M1 3l5 3 5-3" stroke="white" strokeWidth="1"/>
  </svg>
);

export const DataFlowIcon = ({ size = 12, color = "#3b82f6" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
    <rect x="2" y="1" width="8" height="10" rx="1" fill={color}/>
    <line x1="4" y1="4" x2="8" y2="4" stroke="white" strokeWidth="1"/>
    <line x1="4" y1="6" x2="8" y2="6" stroke="white" strokeWidth="1"/>
    <line x1="4" y1="8" x2="6" y2="8" stroke="white" strokeWidth="1"/>
  </svg>
);

export const PingFlowIcon = ({ size = 12, color = "#f59e0b" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="5" fill={color}/>
    <path d="M4 6h4M6 4v4" stroke="white" strokeWidth="1.5"/>
  </svg>
);

export const VideoFlowIcon = ({ size = 12, color = "#dc2626" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
    <rect x="1" y="3" width="7" height="6" rx="1" fill={color}/>
    <path d="M8 5l3-1.5v5L8 7V5z" fill={color}/>
  </svg>
);
