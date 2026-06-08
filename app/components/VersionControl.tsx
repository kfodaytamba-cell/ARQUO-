"use client";
import React, { useState } from 'react';
import { History, ArrowLeft, GitCommit, CheckCircle, RotateCcw, Clock, MoreVertical, LayoutGrid, FileText, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const mockVersions = [
  { id: 'v2.1', date: '2 hrs ago', author: 'Arjun', message: 'Swapped exterior cladding to CLT', current: true },
  { id: 'v2.0', date: 'Yesterday', author: 'Elena (AI)', message: 'Optimized structural layout for budget', current: false },
  { id: 'v1.4', date: '2 days ago', author: 'Arjun', message: 'Added infinity pool to landscape', current: false },
  { id: 'v1.0', date: 'Weekly ago', author: 'System', message: 'Initial architecture generation', current: false },
];

export default function VersionControl({ isOpen, onClose, projectName }: { isOpen: boolean, onClose: () => void, projectName: string }) {
  
  const [selectedVersion, setSelectedVersion] = useState(mockVersions[0]);
  const [isRestoring, setIsRestoring] = useState(false);

  const revert = () => {
    setIsRestoring(true);
    setTimeout(() => {
      setIsRestoring(false);
      onClose(); // In a real app we'd dispatch update
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="w-full max-w-5xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[85vh] md:flex-row"
          >
            {/* Sidebar Timeline */}
            <div className="w-full md:w-80 bg-zinc-950 border-r border-zinc-800 flex flex-col">
              <div className="p-6 border-b border-zinc-800/50">
                <button onClick={onClose} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors mb-4">
                  <ArrowLeft className="w-4 h-4" /> Back to Editor
                </button>
                <h2 className="text-xl font-display font-medium flex items-center gap-2">
                   <History className="w-5 h-5 text-indigo-400" />
                   History Log
                </h2>
                <p className="text-xs text-zinc-500 mt-1 font-mono tracking-widest uppercase">{projectName}</p>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2 relative">
                 <div className="absolute left-7 top-4 bottom-4 w-px bg-zinc-800"></div>
                 {mockVersions.map((v) => (
                   <div 
                     key={v.id} 
                     onClick={() => setSelectedVersion(v)}
                     className={`cursor-pointer p-4 rounded-2xl relative z-10 transition-colors border ${selectedVersion.id === v.id ? 'bg-zinc-800/80 border-zinc-700' : 'bg-transparent border-transparent hover:bg-zinc-900'}`}
                   >
                     <div className="flex items-center gap-3 mb-2">
                       <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] shrink-0 border-4 border-zinc-950 ${v.current ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-700 text-white'}`}>
                          {v.current ? <CheckCircle className="w-3 h-3" /> : <GitCommit className="w-3 h-3" />}
                       </div>
                       <span className="font-mono text-sm font-bold text-white">{v.id}</span>
                       <span className="text-xs text-zinc-500 ml-auto flex items-center gap-1"><Clock className="w-3 h-3" /> {v.date}</span>
                     </div>
                     <p className="text-xs text-zinc-400 pl-9 mb-1">{v.message}</p>
                     <p className="text-[10px] text-zinc-500 pl-9 font-mono">By: {v.author}</p>
                   </div>
                 ))}
              </div>
            </div>

            {/* Preview Section */}
            <div className="flex-1 flex flex-col bg-zinc-900/50 relative">
               <div className="p-6 border-b border-zinc-800/50 flex items-center justify-between">
                 <div>
                    <h3 className="font-display text-lg flex items-center gap-3">
                       <span className="px-2 py-0.5 bg-zinc-800 rounded text-sm font-mono text-zinc-300">{selectedVersion.id}</span>
                       Live Preview Snapshot
                    </h3>
                 </div>
                 {!selectedVersion.current && (
                   <button 
                     onClick={revert}
                     disabled={isRestoring}
                     className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                   >
                     {isRestoring ? 'Restoring...' : <RotateCcw className="w-4 h-4" />}
                     {isRestoring ? '' : 'Restore This Version'}
                   </button>
                 )}
               </div>

               <div className="flex-1 p-6 flex flex-col gap-6 overflow-y-auto">
                 <div className="bg-black/40 border border-zinc-800 rounded-2xl overflow-hidden aspect-video relative flex items-center justify-center group">
                    <img src={`https://picsum.photos/seed/arch_${selectedVersion.id.replace('.','')}/800/400`} alt="Preview" className="w-full h-full object-cover opacity-60 mix-blend-luminosity duration-500 group-hover:opacity-80" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="bg-black/60 backdrop-blur border border-white/10 text-white px-6 py-3 rounded-full text-sm font-medium flex items-center gap-2">
                         <LayoutGrid className="w-4 h-4" /> Open 3D Viewer
                       </button>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <FileText className="w-5 h-5 text-indigo-400" />
                         <div>
                            <p className="text-sm font-medium">Blueprint Plan</p>
                            <p className="text-xs text-zinc-500">Updated {selectedVersion.date}</p>
                         </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-600" />
                    </div>
                    <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <FileText className="w-5 h-5 text-emerald-400" />
                         <div>
                            <p className="text-sm font-medium">Materials DB state</p>
                            <p className="text-xs text-zinc-500">Matches {selectedVersion.id}</p>
                         </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-600" />
                    </div>
                 </div>
               </div>

               {isRestoring && (
                 <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur flex items-center justify-center flex-col z-20">
                    <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                    <p className="font-mono text-zinc-300 animate-pulse">Switching timeline to {selectedVersion.id}...</p>
                 </div>
               )}
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
