"use client";
import React, { useState } from 'react';
import { Layers, Box, Columns, Download, Maximize2 } from 'lucide-react';

export default function ProfessionalBlueprint({ houseStyle, generationSeed = 1 }: { houseStyle: string, generationSeed?: number }) {
  const [activeTab, setActiveTab] = useState('FLOOR_PLAN');

  const getBlueprintImage = () => {
    switch(activeTab) {
      case 'ELEVATION':
        return `https://picsum.photos/seed/${houseStyle}_elevation_${generationSeed}/1200/800`;
      case 'STRUCTURAL':
        return `https://picsum.photos/seed/${houseStyle}_struct_${generationSeed}/1200/800`;
      case 'FLOOR_PLAN':
      default:
        return `https://picsum.photos/seed/${houseStyle}_plan_${generationSeed}/1200/800`;
    }
  };

  return (
    <div className="bg-[#0b101a] border border-blue-900/40 rounded-2xl overflow-hidden flex flex-col shadow-2xl relative">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-blue-900/40 bg-[#0f172a]">
        <div className="flex bg-[#0b101a] border border-blue-900/40 rounded-lg overflow-hidden p-1">
          <button 
            onClick={() => setActiveTab('FLOOR_PLAN')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-md transition-colors ${activeTab === 'FLOOR_PLAN' ? 'bg-blue-600/20 text-blue-400' : 'text-blue-200/50 hover:text-blue-200'}`}
          >
            <Columns className="w-3.5 h-3.5" /> Floor Plan
          </button>
          <button 
            onClick={() => setActiveTab('ELEVATION')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-md transition-colors ${activeTab === 'ELEVATION' ? 'bg-blue-600/20 text-blue-400' : 'text-blue-200/50 hover:text-blue-200'}`}
          >
            <Box className="w-3.5 h-3.5" /> Elevations
          </button>
          <button 
            onClick={() => setActiveTab('STRUCTURAL')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-md transition-colors ${activeTab === 'STRUCTURAL' ? 'bg-blue-600/20 text-blue-400' : 'text-blue-200/50 hover:text-blue-200'}`}
          >
            <Layers className="w-3.5 h-3.5" /> Structural
          </button>
        </div>
        <div className="flex gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded bg-blue-900/20 text-blue-400 hover:bg-blue-600/40 transition">
            <Maximize2 className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-blue-900/20 text-blue-400 hover:bg-blue-600/40 transition">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Blueprint View Area */}
      <div className="relative aspect-[4/3] w-full bg-[size:30px_30px] [background-image:linear-gradient(to_right,#1e3a8a25_1px,transparent_1px),linear-gradient(to_bottom,#1e3a8a25_1px,transparent_1px)] bg-[#0b101a] overflow-hidden group">
        
        {/* Subtle glowing center */}
        <div className="absolute inset-0 bg-blue-500/5 blur-[100px] pointer-events-none"></div>

        <div className="absolute inset-0 flex items-center justify-center p-8 lg:p-12">
            <img 
              src={getBlueprintImage()} 
              alt={`${activeTab} Draft`} 
              className="w-full h-full object-contain opacity-60 style-blueprint mix-blend-screen invert hue-rotate-180 contrast-125 sepia-[.2]" 
              referrerPolicy="no-referrer" 
            />
        </div>

        {/* Blueprint Specs Info Overlay */}
        <div className="absolute bottom-6 left-6 p-4 bg-[#0b101a]/80 backdrop-blur border border-blue-900/40 rounded-xl leading-none">
          <p className="text-[10px] uppercase tracking-[0.2em] text-blue-300/60 mb-2 font-mono">Schematic Data</p>
          <h3 className="text-xl font-display text-blue-100 mb-1">
            {activeTab === 'FLOOR_PLAN' ? 'Level 1 Layout' : activeTab === 'ELEVATION' ? 'Front Perspective' : 'Truss Details'}
          </h3>
          <p className="text-xs text-blue-400/80 font-mono">SCALE 1:50 | 2400 x 3600 MM</p>
        </div>

        {/* Grid Coordinates (Aesthetics) */}
        <div className="absolute top-0 bottom-0 left-0 w-6 border-r border-blue-900/30 bg-[#0b101a]/50 flex flex-col justify-between py-8">
            <span className="text-[10px] text-blue-400/40 rotate-90 transform origin-left w-6 ml-1 font-mono">0.00</span>
            <span className="text-[10px] text-blue-400/40 rotate-90 transform origin-left w-6 ml-1 font-mono">5.00</span>
            <span className="text-[10px] text-blue-400/40 rotate-90 transform origin-left w-6 ml-1 font-mono">10.0</span>
        </div>
      </div>
    </div>
  );
}
