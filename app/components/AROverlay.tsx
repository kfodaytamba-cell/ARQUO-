"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Camera, X, Box, Move, RotateCw, ZoomIn, ZoomOut, Check, Scan } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AROverlay({ 
  isOpen, 
  onClose, 
  houseStyle 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  houseStyle: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [streamActive, setStreamActive] = useState(false);
  const [placed, setPlaced] = useState(false);
  
  // Simulated AR state
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let stream: MediaStream | null = null;
    if (isOpen) {
      // Simulate camera access
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        .then((s) => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            setStreamActive(true);
          }
        })
        .catch((err) => {
          console.log("Camera access denied or unavailable, using fallback.", err);
          // Fallback if no camera
          setStreamActive(true);
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      setStreamActive(false);
      setPlaced(false);
      setScale(1);
      setRotation(0);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Camera Feed */}
        <div className="absolute inset-0 w-full h-full bg-zinc-900 flex items-center justify-center">
           {!streamActive ? (
             <div className="animate-pulse flex flex-col items-center">
               <Camera className="w-12 h-12 text-zinc-500 mb-4" />
               <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest">Initializing Camera...</p>
             </div>
           ) : (
             <video 
               ref={videoRef}
               autoPlay 
               playsInline 
               muted 
               className="absolute inset-0 w-full h-full object-cover"
             />
           )}
        </div>

        {/* AR Interface Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between">
            {/* Top Bar */}
            <div className="flex justify-between items-center p-6 text-white bg-gradient-to-b from-black/60 to-transparent">
              <div className="flex items-center gap-2">
                 <Scan className="w-5 h-5 text-cyan-400" />
                 <span className="font-display font-medium uppercase tracking-widest text-sm text-cyan-400">AR Layout Mode</span>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 bg-black/40 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center pointer-events-auto hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

             {/* UI Hints */}
             {!placed && streamActive && (
               <motion.div 
                 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 1 }}
               >
                 <div className="w-48 h-48 sm:w-64 sm:h-64 border-2 border-dashed border-cyan-400/50 rounded-2xl flex items-center justify-center mb-6 relative">
                    <div className="absolute inset-0 bg-cyan-500/10 rounded-2xl animate-pulse"></div>
                    <Move className="w-8 h-8 text-cyan-400 opacity-50" />
                 </div>
                 <div className="bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
                   <p className="text-white text-sm">Point camera at clear land area</p>
                 </div>
               </motion.div>
             )}

            {/* Bottom Controls */}
            <div className="p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent pb-10">
              {placed ? (
                 <div className="flex flex-col gap-4 max-w-sm mx-auto pointer-events-auto">
                    <div className="flex items-center justify-center gap-6 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                       <button onClick={() => setScale(s => Math.max(0.5, s - 0.1))} className="p-3 bg-zinc-800 rounded-full hover:bg-zinc-700 transition">
                         <ZoomOut className="w-5 h-5 text-zinc-300" />
                       </button>
                       <div className="text-center font-mono text-cyan-400 text-xs w-16">
                         SCALE<br/>{(scale * 100).toFixed(0)}%
                       </div>
                       <button onClick={() => setScale(s => Math.min(2, s + 0.1))} className="p-3 bg-zinc-800 rounded-full hover:bg-zinc-700 transition">
                         <ZoomIn className="w-5 h-5 text-zinc-300" />
                       </button>

                       <div className="w-px h-8 bg-zinc-700"></div>

                       <button onClick={() => setRotation(r => r - 15)} className="p-3 bg-zinc-800 rounded-full hover:bg-zinc-700 transition">
                         <RotateCw className="w-5 h-5 text-zinc-300" />
                       </button>
                    </div>

                    <button 
                      onClick={() => setPlaced(false)}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white font-medium py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-zinc-800 transition shadow-2xl shadow-black"
                    >
                      <RotateCw className="w-5 h-5" /> Reposition Design
                    </button>
                 </div>
              ) : (
                <div className="flex justify-center pointer-events-auto">
                  <button 
                    onClick={() => setPlaced(true)}
                    disabled={!streamActive}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 disabled:bg-zinc-700 text-zinc-950 font-bold px-8 py-4 rounded-full flex items-center gap-3 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                  >
                    <Box className="w-6 h-6" />
                    Place {houseStyle} Here
                  </button>
                </div>
              )}
            </div>
        </div>

        {/* The 3D House Model Overlay (Simulated) */}
        {placed && streamActive && (
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: scale, rotate: rotation, opacity: 1 }}
            transition={{ type: 'spring', damping: 15 }}
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
          >
             {/* Fake 3D rendered house without background */}
             <div className="relative">
               {/* Shadow to make it sit on the ground */}
               <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[80%] h-12 bg-black/60 blur-xl rounded-[100%] pointer-events-none"></div>
               
               <img 
                 src={`https://picsum.photos/seed/${houseStyle.replace(" ","")}_exterior_house/600/400`} 
                 alt="AR Overlay Model" 
                 className="relative z-10 w-[80vw] max-w-[500px] rounded-xl shadow-2xl border-2 border-cyan-400/30 object-cover aspect-video"
                 referrerPolicy="no-referrer"
               />
               
               {/* Scanning visual effect on the house */}
               <div className="absolute inset-0 bg-cyan-400/10 rounded-xl overflow-hidden pointer-events-none z-20">
                 <div className="w-full h-2 bg-cyan-400/50 blur-sm animate-[pulse_2s_ease-in-out_infinite] shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
               </div>
             </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
