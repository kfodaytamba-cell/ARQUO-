"use client";
import React from 'react';

export default function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className="relative w-[180px] h-[180px] mb-8 flex items-center justify-center">
        {/* Outer Circle */}
        <div className="absolute inset-0 rounded-full border-[2px] border-fuchsia-500/80 shadow-[0_0_20px_rgba(217,70,239,0.3),inset_0_0_20px_rgba(217,70,239,0.3)]"></div>
        
        {/* Glowing A */}
        <svg viewBox="0 0 100 100" className="w-[120px] h-[120px] relative z-10 overflow-visible">
          <defs>
            <linearGradient id="neonGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" /> {/* Cyan 400 */}
              <stop offset="100%" stopColor="#e879f9" /> {/* Fuchsia 400 */}
            </linearGradient>
            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          
          <path 
            d="M 50 15 L 20 80 L 32 80 L 40 60 L 60 60" 
            stroke="url(#neonGrad)" 
            strokeWidth="3.5" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            filter="url(#neonGlow)"
          />
          <path 
            d="M 50 15 L 80 80 L 68 80 L 53 50"
            stroke="url(#neonGrad)" 
            strokeWidth="3.5" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            filter="url(#neonGlow)"
          />
          
          {/* 4 Square Window Graphic */}
          <rect x="42" y="70" width="7" height="7" fill="none" stroke="#22d3ee" strokeWidth="1.5" filter="url(#neonGlow)"/>
          <rect x="52" y="70" width="7" height="7" fill="none" stroke="#22d3ee" strokeWidth="1.5" filter="url(#neonGlow)"/>
          <rect x="42" y="80" width="7" height="7" fill="none" stroke="#22d3ee" strokeWidth="1.5" filter="url(#neonGlow)"/>
          <rect x="52" y="80" width="7" height="7" fill="none" stroke="#22d3ee" strokeWidth="1.5" filter="url(#neonGlow)"/>
        </svg>
      </div>
      <div className="flex items-center text-3xl font-display tracking-[0.15em] mb-3">
        <span className="text-cyan-400">ARCHITECT</span>
        <span className="text-fuchsia-400 ml-3">AI</span>
      </div>
      <p className="text-[10px] tracking-[0.3em] text-white/70 uppercase">Imagine. Design. Realize.</p>
    </div>
  );
}
