"use client";
import React, { useState } from 'react';
import { Search, Filter, ExternalLink, Box, DollarSign, Leaf, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const mockMaterials = [
  { id: 1, type: 'Concrete', name: 'Ultra-High Performance Concrete (UHPC)', specs: 'Compressive strength > 150 MPa', cost: '$120 / cu yd', eco: false, supplier: 'Cemex Global' },
  { id: 2, type: 'Wood', name: 'Cross-Laminated Timber (CLT)', specs: '5-layer, SPF grade, Fire-resistant', cost: '$45 / sq ft', eco: true, supplier: 'Nordic Structures' },
  { id: 3, type: 'Glass', name: 'Dynamic Electrochromic Glass', specs: 'Smart tinting, u-value < 0.15', cost: '$80 / sq ft', eco: true, supplier: 'View Inc.' },
  { id: 4, type: 'Steel', name: 'Recycled Structural Steel I-Beams', specs: 'ASTM A992, 98% recycled content', cost: '$2,500 / ton', eco: true, supplier: 'Nucor' },
  { id: 5, type: 'Insulation', name: 'Aerogel Thermal Blankets', specs: 'R-value 10 per inch', cost: '$3 / sq ft', eco: false, supplier: 'Aspen Aerogels' },
  { id: 6, type: 'Roofing', name: 'Integrated Solar Shingles', specs: '15W per sq ft capacity, 25yr warranty', cost: '$25 / sq ft', eco: true, supplier: 'Tesla Energy' },
  { id: 7, type: 'Flooring', name: 'Engineered Bamboo Planks', specs: 'Janka rating 3000+, waterproof', cost: '$5 / sq ft', eco: true, supplier: 'Cali Bamboo' },
  { id: 8, type: 'Masonry', name: 'Hempcrete Blocks', specs: 'Carbon negative, excellent acoustic insulation', cost: '$8 / block', eco: true, supplier: 'Hemp Block USA' }
];

export default function MaterialsDB({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');

  const types = ['All', ...Array.from(new Set(mockMaterials.map(m => m.type)))];

  const filtered = mockMaterials.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.supplier.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'All' || m.type === filterType;
    return matchesSearch && matchesType;
  });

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
            className="w-full max-w-4xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[80vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-zinc-800/50">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-xl flex items-center justify-center">
                   <Box className="w-5 h-5" />
                 </div>
                 <div>
                   <h2 className="text-xl font-display font-medium">Materials Database</h2>
                   <p className="text-sm text-zinc-400 font-mono">Global Supply Chain Catalog</p>
                 </div>
               </div>
               <button onClick={onClose} className="p-2 text-zinc-500 hover:text-white transition-colors bg-zinc-950 rounded-lg">
                 <X className="w-5 h-5" />
               </button>
            </div>

            {/* Toolbar */}
            <div className="p-4 border-b border-zinc-800/50 bg-zinc-950/20 flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="text" 
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search materials, suppliers..." 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 text-white"
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
                <Filter className="w-4 h-4 text-zinc-500 mr-2 shrink-0" />
                {types.map(t => (
                  <button 
                    key={t}
                    onClick={() => setFilterType(t)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors border ${filterType === t ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-800'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-6 bg-zinc-950/30">
              <div className="grid gap-4">
                {filtered.map(mat => (
                  <div key={mat.id} className="bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700 p-5 rounded-2xl transition-colors group">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs uppercase tracking-widest text-indigo-400 font-mono font-bold bg-indigo-500/10 px-2 py-0.5 rounded">
                            {mat.type}
                          </span>
                          {mat.eco && <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded flex items-center gap-1"><Leaf className="w-3 h-3" /> Eco-Bio</span>}
                        </div>
                        <h3 className="text-lg font-medium text-zinc-100 mb-1">{mat.name}</h3>
                        <p className="text-sm text-zinc-400 font-mono max-w-xl">{mat.specs}</p>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4 sm:border-l border-zinc-800/50 sm:pl-6">
                        <div className="text-left sm:text-right">
                          <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono mb-1">Est. Cost</p>
                          <p className="text-lg text-white font-medium flex items-center gap-1 sm:justify-end">
                            {mat.cost}
                          </p>
                        </div>
                        
                        <button className="flex items-center gap-2 text-xs font-medium text-zinc-300 bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-lg transition-colors">
                           {mat.supplier} <ExternalLink className="w-3 h-3 text-zinc-500" />
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
                {filtered.length === 0 && (
                  <div className="text-center py-12 text-zinc-500">
                    <Box className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No materials found matching your criteria.</p>
                  </div>
                )}
              </div>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
