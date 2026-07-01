/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface OfficialLogoProps {
  className?: string;
  customUrl?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}

export default function OfficialLogo({ className = "", customUrl, size = "md" }: OfficialLogoProps) {
  // If a custom URL is provided, render the image
  if (customUrl && customUrl.trim() !== "") {
    return (
      <img 
        src={customUrl} 
        alt="AAAM&S Club Official Logo" 
        referrerPolicy="no-referrer"
        className={`object-contain transition-transform duration-200 ${className}`} 
        style={{
          height: size === "xs" ? "24px" : size === "sm" ? "32px" : size === "md" ? "40px" : size === "lg" ? "64px" : "112px",
          width: "auto"
        }}
      />
    );
  }

  // Fallback: Custom High-Fidelity SVG of the Official AAAM&S Club Logo
  // Contains double hexagons, atomic orbits, golden pi core, and dynamic DNA double helix wreath.
  const sizeClasses = {
    xs: "w-6 h-6",
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-16 h-16",
    xl: "w-28 h-28"
  };

  // Generate dynamic curved DNA double-helix wreath surrounding the bottom half
  const dnaPairs = [];
  const steps = 28;
  const startAngle = 215; // starting left side
  const endAngle = -35;   // ending right side
  const radius = 68;
  const centerX = 100;
  const centerY = 90;
  const helixWidth = 8;
  const frequency = 8.5; // Number of twists

  for (let i = 0; i <= steps; i++) {
    const pct = i / steps;
    const angleDeg = startAngle - pct * (startAngle - endAngle);
    const angleRad = (angleDeg * Math.PI) / 180;
    
    // Twisting wave phase
    const phase = pct * Math.PI * frequency;
    const offset = Math.sin(phase) * helixWidth;

    // Center point of the current base pair on the arc
    const bx = centerX + radius * Math.cos(angleRad);
    const by = centerY + radius * Math.sin(angleRad);

    // Normal direction vector pointing outwards from the center of the arc
    const dx = Math.cos(angleRad);
    const dy = Math.sin(angleRad);

    // Coordinate of the two complementary backbones
    const x1 = bx + dx * offset;
    const y1 = by + dy * offset;
    const x2 = bx - dx * offset;
    const y2 = by - dy * offset;

    dnaPairs.push({ x1, y1, x2, y2 });
  }

  // Construct backbone paths
  const d1 = dnaPairs.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x1.toFixed(2)} ${p.y1.toFixed(2)}`).join(" ");
  const d2 = dnaPairs.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x2.toFixed(2)} ${p.y2.toFixed(2)}`).join(" ");

  return (
    <svg 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`${sizeClasses[size]} ${className} drop-shadow-sm`}
    >
      <defs>
        {/* Shiny metallic golden gradient for the central pi and inner circle border */}
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF9D2" />
          <stop offset="25%" stopColor="#F9C11C" />
          <stop offset="65%" stopColor="#C27A00" />
          <stop offset="100%" stopColor="#FFD34E" />
        </linearGradient>
      </defs>

      {/* 1. Curved DNA Wreath (Double Helix) at the bottom */}
      <g className="dna-wreath text-slate-300">
        {/* Backbone 1 */}
        <path d={d1} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.9" />
        {/* Backbone 2 */}
        <path d={d2} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.9" />
        
        {/* Rungs (base pairs) */}
        {dnaPairs.map((p, i) => (
          <line 
            key={`rung-${i}`}
            x1={p.x1.toFixed(2)} 
            y1={p.y1.toFixed(2)} 
            x2={p.x2.toFixed(2)} 
            y2={p.y2.toFixed(2)} 
            stroke="currentColor" 
            strokeWidth="1.2" 
            opacity="0.5" 
          />
        ))}

        {/* Bases (nucleotides) as small spheres */}
        {dnaPairs.map((p, i) => (
          <g key={`bases-${i}`}>
            <circle cx={p.x1.toFixed(2)} cy={p.y1.toFixed(2)} r="1.8" fill="currentColor" />
            <circle cx={p.x2.toFixed(2)} cy={p.y2.toFixed(2)} r="1.8" fill="currentColor" />
          </g>
        ))}
      </g>

      {/* 2. Concentric Double Hexagons (Pointy Top) */}
      <g className="hexagons text-slate-200">
        {/* Outer Hexagon */}
        <path 
          d="M 100 38 L 145.03 64 L 145.03 116 L 100 142 L 54.97 116 L 54.97 64 Z" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          fill="none" 
          strokeLinejoin="round" 
        />
        {/* Inner Hexagon */}
        <path 
          d="M 100 42 L 141.57 66 L 141.57 114 L 100 138 L 58.43 114 L 58.43 66 Z" 
          stroke="currentColor" 
          strokeWidth="1.2" 
          strokeOpacity="0.75" 
          fill="none" 
          strokeLinejoin="round" 
        />
      </g>

      {/* 3. Atomic Orbits representing Science */}
      <g className="orbits text-slate-100">
        <ellipse cx="100" cy="90" rx="42" ry="14" transform="rotate(-30 100 90)" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.85" />
        <ellipse cx="100" cy="90" rx="42" ry="14" transform="rotate(30 100 90)" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.85" />
        <ellipse cx="100" cy="90" rx="42" ry="14" transform="rotate(90 100 90)" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.85" />

        {/* Quantum Electrons */}
        <circle cx="100" cy="48" r="2.5" fill="currentColor" />
        <circle cx="100" cy="132" r="2.5" fill="currentColor" />
        <circle cx="71" cy="72" r="2.5" fill="currentColor" />
        <circle cx="129" cy="108" r="2.5" fill="currentColor" />
        <circle cx="71" cy="108" r="2.5" fill="currentColor" />
        <circle cx="129" cy="72" r="2.5" fill="currentColor" />
      </g>

      {/* 4. Central Mathematical Core with Golden Pi symbol */}
      <g className="core">
        {/* Core circle backplate */}
        <circle cx="100" cy="90" r="17" fill="#030712" stroke="url(#goldGradient)" strokeWidth="2.5" />
        
        {/* Highly polished golden Pi (π) path */}
        <path 
          d="M 91 82.5 L 109 82.5 C 111.5 82.5 112.5 83.5 112.5 85 Q 112.5 86.5 110.5 86.5 L 108 86.5 L 108 94 C 108 97.5 109.5 98 111.5 98 C 112 98 112.5 97.5 112.5 97 L 112.5 96.5 L 114 96.5 L 114 98 C 114 99.2 112.5 100 110.5 100 C 107.5 100 105.5 98.8 105.5 95.5 L 105.5 86.5 L 95 86.5 L 95 95 C 95 98 94.2 99.5 91.5 99.5 C 90.2 99.5 88.5 99 87 98 L 87 96.5 C 88.5 97.2 89.8 97.5 90.5 97.5 C 92 97.5 92.5 96.8 92.5 95 L 92.5 86.5 L 89.5 86.5 C 87.5 86.5 86.5 85.5 86.5 84.5 Q 86.5 82.5 91 82.5 Z"
          fill="url(#goldGradient)"
        />
      </g>
    </svg>
  );
}
