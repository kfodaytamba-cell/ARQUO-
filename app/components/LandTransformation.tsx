"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export default function LandTransformation({ 
  originalLandPhoto, 
  houseStyle,
  generationSeed = 1
}: { 
  originalLandPhoto: string | null;
  houseStyle: string;
  generationSeed?: number;
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
       setContainerWidth(containerRef.current.offsetWidth);
    }
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const handleDrag = (e: any) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handlePointerDown = (e: any) => {
    setIsDragging(true);
    handleDrag(e);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointermove', handleDrag);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('touchmove', handleDrag, { passive: false });
      window.addEventListener('touchend', handlePointerUp);
      return () => {
        window.removeEventListener('pointermove', handleDrag);
        window.removeEventListener('pointerup', handlePointerUp);
        window.removeEventListener('touchmove', handleDrag);
        window.removeEventListener('touchend', handlePointerUp);
      };
    }
  }, [isDragging]);

  const fallbackLand = 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
  const groundLand = originalLandPhoto || fallbackLand;

  return (
    <div className="flex flex-col space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="w-5 h-5 text-fuchsia-400" />
        <h3 className="font-display text-lg text-white">AI Land Transformation</h3>
      </div>
      
      <div 
        className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden relative aspect-[16/10] sm:aspect-video flex select-none touch-none shadow-2xl"
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onTouchStart={handlePointerDown}
      >
        {/* AFTER View (House on Land - Background layer so it's revealed) */}
        <div className="absolute inset-0 w-full h-full">
          <img src={groundLand} alt="Terrain" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
          
          {/* Subtle vignette/darkening to make house pop */}
          <div className="absolute inset-0 bg-black/30 mix-blend-overlay"></div>
          
          {/* The House Layer */}
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 sm:pb-12 pointer-events-none drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)]">
              {/* Fake House image composited on top */}
              <img src={`https://picsum.photos/seed/${houseStyle.replace(" ","")}_exterior_house_${generationSeed}/800/500`} alt="Generated House" className="w-[85%] sm:w-[70%] h-auto max-h-[80%] rounded-xl shadow-[0_0_40px_rgba(217,70,239,0.3)] border border-white/5 object-cover" referrerPolicy="no-referrer" />
          </div>
          
          {/* Bottom shadow gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none"></div>
        </div>

        {/* BEFORE View (Original Land Overlay) */}
        <div 
          className="absolute top-0 bottom-0 left-0 overflow-hidden shrink-0 border-r-2 border-cyan-400 will-change-transform z-10"
          style={{ width: `${sliderPosition}%` }}
        >
          {/* This image must absolutely preserve the exact same scale and crop as the After view's background. */}
          <div style={{ width: containerWidth ? `${containerWidth}px` : '100vw', height: '100%' }} className="relative max-w-none">
            <img src={groundLand} alt="Original Terrain" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>

        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-cyan-400 cursor-ew-resize flex items-center justify-center pointer-events-none z-20 hover:w-2 transition-all duration-300"
          style={{ left: `calc(${sliderPosition}% - 2px)` }}
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-zinc-900 border-2 border-cyan-400 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.5)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l6-6-6-6M9 18l-6-6 6-6"/></svg>
          </div>
        </div>

        {/* Labels - Before */}
        <div 
          className="absolute top-4 left-4 z-20 pointer-events-none transition-opacity duration-200"
          style={{ opacity: sliderPosition > 20 ? 1 : 0 }}
        >
            <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-mono text-cyan-50 border border-cyan-500/30 uppercase tracking-widest">Original Land</div>
        </div>
        
        {/* Labels - After */}
        <div 
          className="absolute top-4 right-4 z-20 pointer-events-none transition-opacity duration-200"
          style={{ opacity: sliderPosition < 80 ? 1 : 0 }}
        >
            <div className="bg-fuchsia-950/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-mono text-fuchsia-50 border border-fuchsia-500/50 shadow-[0_0_15px_rgba(217,70,239,0.2)] uppercase tracking-widest">AI Generated</div>
        </div>
      </div>
      
      <p className="text-zinc-400 text-sm italic py-2 text-center">Slide to see how AI transformed your land into a {houseStyle}</p>
    </div>
  );
}
