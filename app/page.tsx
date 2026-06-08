"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, Camera, Upload, Home, LayoutDashboard, Folder, Lightbulb,
  Bell, User, Settings, Plus, Map, Trees, Compass, Ruler, ArrowRight,
  ArrowLeft, Loader2, CheckCircle, Box, DollarSign, PenTool, LayoutGrid,
  Zap, Wrench, Menu, X, Share2, Download, Hexagon, Layers, Play, Database, History, Sparkles, Scan, Smartphone
} from 'lucide-react';
import LiveSession from './components/LiveSession';
import MaterialsDB from './components/MaterialsDB';
import VersionControl from './components/VersionControl';
import LandTransformation from './components/LandTransformation';
import AROverlay from './components/AROverlay';
import ProfessionalBlueprint from './components/ProfessionalBlueprint';

import BrandLogo from './components/BrandLogo';

type FlowState = 'SPLASH' | 'ONBOARDING' | 'PREPARING' | 'APP';
type AppSection = 'DASHBOARD' | 'PROJECTS' | 'NEW_PROJECT' | 'MARKETPLACE' | 'SETTINGS';

export default function AppEntry() {
  const [flowState, setFlowState] = useState<FlowState>('SPLASH');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500/30 overflow-hidden relative">
      {/* Blueprint Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,#3f3f46_1px,transparent_1px),linear-gradient(to_bottom,#3f3f46_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_20%,transparent_100%)]"></div>

      <div className="relative z-10 w-full h-screen h-[100dvh] flex flex-col">
        <AnimatePresence mode="wait">
          {flowState === 'SPLASH' && <Splash key="splash" onComplete={() => setFlowState('ONBOARDING')} />}
          {flowState === 'ONBOARDING' && <Onboarding key="onboarding" onComplete={() => setFlowState('PREPARING')} />}
          {flowState === 'PREPARING' && <Preparing key="preparing" onComplete={() => setFlowState('APP')} />}
          {flowState === 'APP' && <MainAppShell key="app" />}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// 1. SPLASH SCREEN
// ----------------------------------------------------------------------
function Splash({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const t = setTimeout(onComplete, 3000);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div 
      className="relative flex flex-col items-center justify-between w-full h-full pb-16 pt-32 overflow-hidden bg-zinc-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6 }}
    >
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
          alt="Modern House Background" 
          className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/20 pointer-events-none"></div>
      </div>
      
      <div className="relative z-10 w-full flex flex-col items-center">
        <BrandLogo />
      </div>

      <div className="relative z-10 w-full max-w-xs mx-auto mt-auto">
        <div className="text-[10px] font-mono text-zinc-400 mb-2 tracking-widest uppercase">LOADING...</div>
        <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "80%" }}
            transition={{ duration: 2, ease: "easeOut" }}
          ></motion.div>
        </div>
        <div className="text-right text-[10px] font-mono text-zinc-400 mt-2">80%</div>
      </div>
    </motion.div>
  );
}

// ----------------------------------------------------------------------
// 2. ONBOARDING
// ----------------------------------------------------------------------
function Onboarding({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div 
      className="flex flex-col w-full h-full p-6 max-w-sm mx-auto justify-between bg-zinc-950 pb-12 pt-8"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="flex justify-end mb-4">
        <button 
          onClick={onComplete}
          className="text-xs px-4 py-1.5 rounded-full border border-zinc-800 text-zinc-300 hover:bg-zinc-900 transition-colors"
        >
          Skip
        </button>
      </div>

      <div className="flex-1">
        <h2 className="text-3xl font-display font-medium mb-1 leading-tight">Design Your Dream</h2>
        <h2 className="text-3xl font-display font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-400">With AI Power</h2>
        <p className="text-zinc-400 text-sm mb-10 leading-relaxed font-sans">
          Transform any empty land photo into a stunning 3D house design with the power of Artificial Intelligence.
        </p>

        <div className="space-y-4">
          <div className="flex flex-row items-center gap-4 bg-zinc-900/50 p-4 border border-zinc-800/80 rounded-2xl">
            <div className="w-12 h-12 bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-xl flex items-center justify-center shrink-0">
              <Camera className="w-6 h-6 text-fuchsia-400" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-white mb-0.5">Capture or Upload</h3>
              <p className="text-[11px] text-zinc-500 leading-snug">Take a photo of any land or upload from gallery.</p>
            </div>
          </div>

          <div className="flex flex-row items-center gap-4 bg-zinc-900/50 p-4 border border-zinc-800/80 rounded-2xl">
            <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-xl flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-white mb-0.5">AI Design Generation</h3>
              <p className="text-[11px] text-zinc-500 leading-snug">AI analyzes the land and your command to create the best architectural design.</p>
            </div>
          </div>

          <div className="flex flex-row items-center gap-4 bg-zinc-900/50 p-4 border border-zinc-800/80 rounded-2xl">
            <div className="w-12 h-12 bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-xl flex items-center justify-center shrink-0">
              <Box className="w-6 h-6 text-fuchsia-400" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-white mb-0.5">3D Simulation</h3>
              <p className="text-[11px] text-zinc-500 leading-snug">Explore your house in immersive 3D. Walk around, rotate and experience every detail.</p>
            </div>
          </div>

          <div className="flex flex-row items-center gap-4 bg-zinc-900/50 p-4 border border-zinc-800/80 rounded-2xl">
            <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-xl flex items-center justify-center shrink-0">
              <Share2 className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-white mb-0.5">Save & Share</h3>
              <p className="text-[11px] text-zinc-500 leading-snug">Save your projects, share with friends or export in high quality.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-2 h-2 rounded-full bg-fuchsia-500"></div>
          <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
          <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
        </div>

        <button 
          onClick={onComplete}
          className="w-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white px-8 py-4 rounded-full font-medium transition-transform flex items-center justify-center gap-2 relative overflow-hidden"
        >
          <span className="relative z-10">Let&apos;s Get Started</span>
          <div className="absolute right-4 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
             <ArrowRight className="w-4 h-4 text-white" />
          </div>
        </button>
      </div>
    </motion.div>
  );
}

// ----------------------------------------------------------------------
// 3. PREPARING
// ----------------------------------------------------------------------
function Preparing({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const t = setTimeout(onComplete, 2000);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div 
      className="flex flex-col items-center w-full h-full p-6 pt-32 bg-zinc-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="relative z-10 w-full flex flex-col items-center flex-1 mt-12">
        <BrandLogo />
      </div>

      <div className="flex flex-col items-center mt-auto pb-16">
        <div className="w-8 h-8 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin mb-6"></div>
        <p className="text-zinc-400 text-sm">Preparing your creative space...</p>
      </div>
    </motion.div>
  );
}

// ----------------------------------------------------------------------
// 4. MAIN APP SHELL
// ----------------------------------------------------------------------
function MainAppShell() {
  const [section, setSection] = useState<AppSection>('DASHBOARD');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Switch views
  const renderSection = () => {
    switch (section) {
      case 'DASHBOARD': return <DashboardView onNewProject={() => setSection('NEW_PROJECT')} />;
      case 'NEW_PROJECT': return <NewProjectWizard onCancel={() => setSection('DASHBOARD')} />;
      case 'PROJECTS': return <MyProjectsView />;
      case 'MARKETPLACE': return <MarketplaceView />;
      case 'SETTINGS': return <SettingsView />;
    }
  };

  const navItems: { id: AppSection; label: string; icon: any }[] = [
    { id: 'DASHBOARD', label: 'Home', icon: Home },
    { id: 'NEW_PROJECT', label: 'New Project', icon: Plus },
    { id: 'PROJECTS', label: 'My Projects', icon: Folder },
    { id: 'MARKETPLACE', label: 'Marketplace', icon: LayoutGrid },
    { id: 'SETTINGS', label: 'Settings', icon: Settings }
  ];

  return (
    <motion.div 
      className="flex w-full h-full bg-zinc-950/50 backdrop-blur-3xl"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Sidebar Desktop */}
      <div className="hidden md:flex flex-col w-64 border-r border-zinc-800/50 bg-zinc-950/80 p-4">
        <div className="flex items-center gap-3 px-2 py-4 mb-4">
          <Hexagon className="w-8 h-8 text-indigo-500" />
          <span className="font-display text-xl font-medium">ARQUO</span>
        </div>
        <nav className="flex-1 space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSection(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active ? 'bg-indigo-500/10 text-indigo-400' : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            )
          })}
        </nav>
        <div className="mt-auto border-t border-zinc-800/50 pt-4 pb-2 px-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
            <User className="w-4 h-4 text-zinc-400" />
          </div>
          <div className="text-left">
            <div className="text-sm font-medium text-zinc-200">Architect User</div>
            <div className="text-xs text-zinc-500">Pro Plan</div>
          </div>
        </div>
      </div>

      {/* Mobile Top Bar */}
      <div className="md:hidden absolute top-0 left-0 right-0 h-16 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-md flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2">
          <Hexagon className="w-6 h-6 text-indigo-500" />
          <span className="font-display text-lg font-medium">ARQUO</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-zinc-400">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto relative mt-16 md:mt-0 pb-24 md:pb-0">
        {renderSection()}
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-zinc-950 pt-20 px-4">
           <nav className="flex-1 space-y-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setSection(item.id); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl text-base font-medium transition-all ${
                    active ? 'bg-indigo-500/10 text-indigo-400' : 'text-zinc-400 hover:bg-zinc-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              )
            })}
          </nav>
        </div>
      )}
    </motion.div>
  );
}

// ----------------------------------------------------------------------
// DASHBOARD
// ----------------------------------------------------------------------
function DashboardView({ onNewProject }: { onNewProject: () => void }) {
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto h-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-medium mb-1">Welcome back, Architect</h1>
          <p className="text-zinc-400">You have 2 active projects. Here is your overview.</p>
        </div>
        <button 
          onClick={onNewProject}
          className="bg-zinc-100 hover:bg-white text-zinc-950 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 w-fit"
        >
          <Plus className="w-4 h-4" /> Start New Project
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/50 border border-zinc-800/50 p-6 rounded-2xl">
          <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center mb-4">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <h3 className="text-zinc-400 text-sm font-medium mb-1">Total Projects</h3>
          <p className="text-3xl font-display">12</p>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800/50 p-6 rounded-2xl">
          <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center mb-4">
            <Lightbulb className="w-5 h-5" />
          </div>
          <h3 className="text-zinc-400 text-sm font-medium mb-1">AI Designs Generated</h3>
          <p className="text-3xl font-display">48</p>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800/50 p-6 rounded-2xl">
          <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center mb-4">
            <CheckCircle className="w-5 h-5" />
          </div>
          <h3 className="text-zinc-400 text-sm font-medium mb-1">Completed Builds</h3>
          <p className="text-3xl font-display">3</p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-display font-medium mb-4">Recent Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="group cursor-pointer bg-zinc-900/30 border border-zinc-800/50 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors">
            <div className="h-40 bg-zinc-800 relative">
              <img src="https://picsum.photos/seed/arch1/800/400" alt="Vista Villa" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" referrerPolicy="no-referrer" />
              <div className="absolute bottom-3 left-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-xs border border-white/10">Vista Villa</div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Modern Duplex</p>
                <p className="text-xs text-zinc-500">Updated 2 days ago</p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="group cursor-pointer bg-zinc-900/30 border border-zinc-800/50 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors">
            <div className="h-40 bg-zinc-800 relative">
              <img src="https://picsum.photos/seed/arch2/800/400" alt="Lake House" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" referrerPolicy="no-referrer" />
              <div className="absolute bottom-3 left-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-xs border border-white/10">Azure Estates</div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Minimalist Bungalow</p>
                <p className="text-xs text-zinc-500">Updated 1 week ago</p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// NEW PROJECT WIZARD (The Core AI Flow)
// ----------------------------------------------------------------------
function NewProjectWizard({ onCancel }: { onCancel: () => void }) {
  const [step, setStep] = useState(0);

  // State collected across wizard
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [analysisDone, setAnalysisDone] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('Modern House');
  
  // Customizations
  const [customs, setCustoms] = useState({
    bedrooms: 4,
    bathrooms: 2,
    floors: 2,
    budget: 'Medium ($200k - $400k)',
    features: ['Swimming Pool', 'Garden'],
    customPrompt: '',
  });

  // Generated Data
  const [generatedResult, setGeneratedResult] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showMaterials, setShowMaterials] = useState(false);
  const [showVersions, setShowVersions] = useState(false);
  const [showAR, setShowAR] = useState(false);

  const [generationSeed, setGenerationSeed] = useState(1);

  const [isAutoGenerating, setIsAutoGenerating] = useState(false);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (step === 4 && !isGenerating) {
      intervalId = setInterval(() => {
        setIsAutoGenerating(true);
        setTimeout(() => {
          const mansionStyles = ["Modern Mansion", "Luxury Villa", "Contemporary Estate", "Mediterranean Mansion", "Glass House", "Minimalist Mansion", "Brutalist Estate", "Futuristic Mansion", "Nordic Cabin", "Desert Oasis"];
          const randomStyle = mansionStyles[Math.floor(Math.random() * mansionStyles.length)];
          setSelectedStyle(randomStyle);
          setGenerationSeed(prev => prev + 1);
          setGeneratedResult((prev: any) => ({
            ...prev,
            title: `${randomStyle} Concept`,
          }));
          setIsAutoGenerating(false);
        }, 1500); // Simulate 1.5 seconds generating time for new design
      }, 20000);
    }
    return () => clearInterval(intervalId);
  }, [step, isGenerating]);

  // 0: Upload
  // 1: Analysis
  // 2: Style Recommendation
  // 3: Customize
  // 4: Generating -> Results

  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
      setStep(1);
      // Simulate AI Analysis process
      setTimeout(() => setAnalysisDone(true), 3500);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const generateDesign = async () => {
    setStep(4);
    setIsGenerating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      setGeneratedResult({ 
        title: `${selectedStyle} Blueprint`,
        estimatedTotalCost: customs.budget,
        costBreakdown: [],
        materialsList: [],
        structuralDetails: [],
        landscapeLighting: []
      });
    } catch (err) {
      console.error(err);
      // Fallback in case of error
      setGeneratedResult({ 
        title: "Alpha Residence Outline",
        estimatedTotalCost: "$Calculated Offline",
        costBreakdown: [],
        materialsList: [],
        structuralDetails: ["Error retrieving live data..."],
        landscapeLighting: []
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950">
      {/* Wizard Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/50 bg-zinc-950/80 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-zinc-400" />
          </button>
          <div className="font-medium">
            {step === 0 && "Step 1: Capture Land"}
            {step === 1 && "Step 2: AI Land Analysis"}
            {step === 2 && "Step 3: Select Style"}
            {step === 3 && "Step 4: Customize Requirements"}
            {step === 4 && "Step 5: Architectural Results"}
          </div>
        </div>
        <div className="flex gap-1">
          {[0,1,2,3,4].map(i => (
            <div key={i} className={`h-1.5 w-8 rounded-full transition-colors ${i <= step ? 'bg-indigo-500' : 'bg-zinc-800'}`} />
          ))}
        </div>
      </header>

      {/* Step Content */}
      <div className="flex-1 overflow-auto p-6 md:p-10 relative">
        <AnimatePresence mode="wait">
          
          {/* STEP 0: OPLOAD */}
          {step === 0 && (
            <motion.div key="step0" className="max-w-2xl mx-auto h-full flex flex-col justify-center" {...fadeProps}>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-display mb-2">Upload Land Photo</h2>
                <p className="text-zinc-400">Provide a photo of the plot or an aerial shot for topographical AI analysis.</p>
              </div>
              <div 
                className={`grid grid-cols-1 sm:grid-cols-2 gap-4 border-2 border-dashed rounded-3xl p-8 transition-colors ${isDragging ? 'border-indigo-500 bg-indigo-500/10' : 'border-zinc-800 bg-zinc-900/30'}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="col-span-full text-center text-zinc-500 text-sm mb-4">Drag and drop your image here, or select an option below</div>
                
                <label className="flex flex-col items-center justify-center gap-4 p-8 border-2 border-transparent hover:border-zinc-700 bg-zinc-900 rounded-2xl cursor-pointer hover:bg-zinc-800 transition-colors group">
                  <div className="w-16 h-16 bg-zinc-950 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Camera className="w-8 h-8 text-zinc-400 group-hover:text-indigo-400" />
                  </div>
                  <span className="font-medium text-lg">Use Camera</span>
                  <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileInput} />
                </label>
                
                <label className="flex flex-col items-center justify-center gap-4 p-8 border-2 border-transparent hover:border-zinc-700 bg-zinc-900 rounded-2xl cursor-pointer hover:bg-zinc-800 transition-colors group">
                  <div className="w-16 h-16 bg-zinc-950 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8 text-zinc-400 group-hover:text-indigo-400" />
                  </div>
                  <span className="font-medium text-lg">Upload File</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileInput} />
                </label>
              </div>
            </motion.div>
          )}

          {/* STEP 1: ANALYSIS */}
          {step === 1 && (
            <motion.div key="step1" className="max-w-4xl mx-auto flex flex-col items-center" {...fadeProps}>
              <div className="w-full relative rounded-3xl overflow-hidden border border-zinc-800 mb-8 max-w-2xl bg-zinc-900">
                <img src={photoUrl || ''} alt="Land" className={`w-full h-auto object-contain transition-all duration-1000 ${analysisDone ? 'brightness-100' : 'brightness-50 grayscale'}`} referrerPolicy="no-referrer" />
                
                {/* Simulated Analysis Overlay */}
                {!analysisDone && (
                  <div className="absolute inset-0 bg-indigo-500/10">
                     <motion.div 
                        animate={{ top: ['0%', '100%', '0%'] }} 
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} 
                        className="absolute left-0 right-0 h-1 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.8)]"
                      />
                  </div>
                )}
                
                {/* Scanned vectors (appear after analysis) */}
                {analysisDone && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 pointer-events-none">
                    <svg className="w-full h-full text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <polygon points="10,10 90,15 85,90 15,80" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,1" />
                    </svg>
                  </motion.div>
                )}
              </div>

              <div className="w-full max-w-2xl bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                <h3 className="font-display text-lg mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-indigo-400" /> 
                  {!analysisDone ? 'AI Scanning Land...' : 'Analysis Complete'}
                </h3>
                <div className="space-y-3">
                  <AnalysisItem label="Detect Land Boundary" delay={500} done={analysisDone} />
                  <AnalysisItem label="Calculate Topographical Slope" delay={1200} done={analysisDone} />
                  <AnalysisItem label="Detect Existing Trees & Vegetation" delay={2000} done={analysisDone} />
                  <AnalysisItem label="Estimate Buildable Area (~1,200 sq m)" delay={2800} done={analysisDone} />
                </div>
              </div>

              {analysisDone && (
                <motion.button 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  onClick={() => setStep(2)}
                  className="mt-8 bg-zinc-100 text-black px-8 py-3 rounded-full font-medium hover:bg-white transition-colors flex items-center gap-2"
                >
                  View Recommendations <ArrowRight className="w-4 h-4" />
                </motion.button>
              )}
            </motion.div>
          )}

          {/* STEP 2: RECOMMENDATIONS */}
          {step === 2 && (
            <motion.div key="step2" className="max-w-5xl mx-auto" {...fadeProps}>
              <div className="mb-8">
                <h2 className="text-3xl font-display mb-2">Style Recommendations</h2>
                <p className="text-zinc-400">Based on the plot constraints, here are optimal architectural styles.</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {['Modern House', 'Luxury Villa', 'Eco Bungalow', 'Minimalist Duplex'].map((style, idx) => (
                  <div 
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    className={`cursor-pointer group rounded-2xl border-2 transition-all overflow-hidden ${selectedStyle === style ? 'border-indigo-500 bg-indigo-500/5' : 'border-zinc-800 bg-zinc-900/30 hover:border-zinc-600'}`}
                  >
                    <div className="h-40 bg-zinc-800 relative overflow-hidden">
                      <img src={`https://picsum.photos/seed/${style.replace(' ','')}/600/400`} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-transform group-hover:scale-105 duration-500" referrerPolicy="no-referrer" alt={style} />
                    </div>
                    <div className="p-4 flex items-center justify-between">
                      <span className="font-medium">{style}</span>
                      {selectedStyle === style && <CheckCircle className="w-5 h-5 text-indigo-500" />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex justify-end">
                <button onClick={() => setStep(3)} className="bg-zinc-100 text-black px-8 py-3 rounded-full font-medium hover:bg-white transition-colors flex items-center gap-2">
                  Continue Customization <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: CUSTOMIZE */}
          {step === 3 && (
            <motion.div key="step3" className="max-w-3xl mx-auto" {...fadeProps}>
               <div className="mb-8">
                <h2 className="text-3xl font-display mb-2">Customize Parameters</h2>
                <p className="text-zinc-400">Fine-tune the requirements for your {selectedStyle}.</p>
              </div>

              <div className="space-y-8 bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 md:p-8">
                {/* Rooms */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">Bedrooms</label>
                    <div className="flex bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden">
                      <button onClick={() => setCustoms(p => ({...p, bedrooms: Math.max(1, p.bedrooms-1)}))} className="px-4 py-2 hover:bg-zinc-800">-</button>
                      <div className="flex-1 text-center py-2 border-x border-zinc-800 font-medium">{customs.bedrooms}</div>
                      <button onClick={() => setCustoms(p => ({...p, bedrooms: p.bedrooms+1}))} className="px-4 py-2 hover:bg-zinc-800">+</button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">Bathrooms</label>
                    <div className="flex bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden">
                      <button onClick={() => setCustoms(p => ({...p, bathrooms: Math.max(1, p.bathrooms-1)}))} className="px-4 py-2 hover:bg-zinc-800">-</button>
                      <div className="flex-1 text-center py-2 border-x border-zinc-800 font-medium">{customs.bathrooms}</div>
                      <button onClick={() => setCustoms(p => ({...p, bathrooms: p.bathrooms+1}))} className="px-4 py-2 hover:bg-zinc-800">+</button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Floors (Stories)</label>
                  <input type="range" min="1" max="4" value={customs.floors} onChange={e => setCustoms(p => ({...p, floors: parseInt(e.target.value)}))} className="w-full accent-indigo-500" />
                  <div className="flex justify-between text-xs text-zinc-500 mt-2">
                    <span>1</span><span>2</span><span>3</span><span>4</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Estimated Budget Range</label>
                  <select value={customs.budget} onChange={e => setCustoms(p => ({...p, budget: e.target.value}))} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500">
                    <option>Low ($100k - $200k)</option>
                    <option>Medium ($200k - $400k)</option>
                    <option>High ($400k - $800k)</option>
                    <option>Luxury ($800k+)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-3">Exterior Features</label>
                  <div className="flex flex-wrap gap-2">
                    {['Swimming Pool', 'Garden', 'Solar Panels', 'Large Deck', 'Garage', 'Fence'].map(feat => {
                      const active = customs.features.includes(feat);
                      return (
                        <button 
                          key={feat}
                          onClick={() => {
                            setCustoms(p => ({
                              ...p, 
                              features: active ? p.features.filter(f => f !== feat) : [...p.features, feat]
                            }))
                          }}
                          className={`px-4 py-2 rounded-full border text-sm transition-colors ${active ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300' : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-600'}`}
                        >
                          {feat}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800">
                  <label className="block text-sm text-zinc-400 mb-2">Describe Your Desired Architecture (Optional)</label>
                  <textarea 
                    placeholder="E.g., I want a futuristic brutalist villa with large floor-to-ceiling windows, exposed concrete, and an infinity pool wrapping around the edge."
                    value={customs.customPrompt}
                    onChange={e => setCustoms(p => ({...p, customPrompt: e.target.value}))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-fuchsia-500 min-h-[100px] resize-y"
                  />
                  <p className="text-xs text-zinc-500 mt-2">Our AI will inject your concept into the final design generation.</p>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button onClick={generateDesign} className="bg-indigo-600 text-white px-8 py-3 rounded-full font-medium hover:bg-indigo-500 transition-colors flex items-center gap-2">
                  <Play className="w-4 h-4" /> Generate Design
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: RESULTS DASHBOARD */}
          {step === 4 && (
            <motion.div key="step4" className="w-full h-full max-w-7xl mx-auto" {...fadeProps}>
              {isGenerating ? (
                <div className="h-full flex flex-col items-center justify-center space-y-6">
                  <div className="relative w-24 h-24">
                    <div className="absolute inset-0 border-t-2 border-indigo-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-2 border-r-2 border-blue-500 rounded-full animate-[spin_1.5s_linear_infinite_reverse]"></div>
                    <div className="absolute inset-0 flex items-center justify-center"><Box className="w-8 h-8 text-zinc-300" /></div>
                  </div>
                  <div className="text-center">
                    <h2 className="text-2xl font-display mb-2">Architecting your vision...</h2>
                    <p className="text-zinc-500 font-mono text-sm max-w-sm mx-auto">
                      AI is synthesizing floor plans, calculating structural loads, and estimating material costs.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
                  <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
                    <div>
                      <h1 className="text-4xl font-display font-medium tracking-tight mb-2 flex items-center gap-3">
                        {generatedResult?.title || "Project Alpha"}
                        {isAutoGenerating && (
                          <span className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                            Auto-Generating...
                          </span>
                        )}
                      </h1>
                      <div className="flex gap-3 text-sm text-zinc-400">
                        <span className="bg-zinc-900 px-2 py-1 rounded border border-zinc-800">{selectedStyle}</span>
                        <span className="bg-zinc-900 px-2 py-1 rounded border border-zinc-800">{customs.bedrooms} Beds, {customs.bathrooms} Baths</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setShowAR(true)} className="px-3 py-2 bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/30 transition-colors text-cyan-50 flex items-center gap-2 text-sm font-medium"><Scan className="w-4 h-4 text-cyan-400" /> AR Mode</button>
                      <button onClick={() => setShowVersions(true)} className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-300"><History className="w-5 h-5" /></button>
                      <button className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-300"><Share2 className="w-5 h-5" /></button>
                      <button className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-300"><Download className="w-5 h-5" /></button>
                      <button onClick={onCancel} className="bg-zinc-100 text-zinc-950 px-4 py-2 rounded-lg font-medium hover:bg-white transition-colors">
                        Save & Exit
                      </button>
                    </div>
                  </header>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Visuals Column */}
                    <div className="lg:col-span-2 space-y-6">
                      {/* 3D Render: Land Transformation overlay */}
                      <LandTransformation originalLandPhoto={photoUrl} houseStyle={selectedStyle} generationSeed={generationSeed} />

                      {/* Professional Blueprint Component */}
                      <ProfessionalBlueprint houseStyle={selectedStyle} generationSeed={generationSeed} />
                    </div>

                    {/* Data Column */}
                    <div className="space-y-6">
                      {/* Cost Estimate */}
                      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                        <div className="flex items-center gap-3 mb-6">
                          <DollarSign className="w-5 h-5 text-emerald-400" />
                          <h3 className="font-display text-lg">Financial Estimate</h3>
                        </div>
                        <div className="text-3xl font-light mb-6 tracking-tight text-white border-b border-zinc-800 pb-4">
                          {generatedResult?.estimatedTotalCost || "$0"}
                        </div>
                        <div className="space-y-4">
                          {generatedResult?.costBreakdown?.map((item: any, i:number) => (
                            <div key={i} className="text-sm">
                              <div className="flex justify-between text-zinc-400 mb-1">
                                <span>{item.category}</span>
                                <span>{item.amount}</span>
                              </div>
                              <div className="w-full bg-zinc-950 rounded-full h-1.5 overflow-hidden">
                                <div className="bg-indigo-500 h-full" style={{ width: `${item.percentage}%` }}></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Materials List */}
                      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <Layers className="w-5 h-5 text-orange-400" />
                            <h3 className="font-display text-lg">Core Materials</h3>
                          </div>
                          <button onClick={() => setShowMaterials(true)} className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400">
                             <Database className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="space-y-3">
                          {generatedResult?.materialsList?.map((mat: any, i:number) => (
                            <div key={i} className="flex gap-3 text-sm p-3 bg-zinc-950/50 rounded-xl border border-zinc-800/50">
                              <div className={`w-1.5 h-full rounded-full shrink-0 ${mat.priority === 'High' ? 'bg-red-500/50' : mat.priority === 'Medium' ? 'bg-yellow-500/50' : 'bg-blue-500/50'}`}></div>
                              <div>
                                <p className="font-medium text-zinc-200">{mat.item}</p>
                                <p className="text-xs text-zinc-500 line-clamp-2">{mat.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Modals and Overlays */}
                  <MaterialsDB isOpen={showMaterials} onClose={() => setShowMaterials(false)} />
                  <VersionControl isOpen={showVersions} onClose={() => setShowVersions(false)} projectName={generatedResult?.title || "Project Alpha"} />
                  <AROverlay isOpen={showAR} onClose={() => setShowAR(false)} houseStyle={selectedStyle} />
                  <LiveSession projectId="default-project-1" user="Architect" />

                  {/* Structural Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                     <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Wrench className="w-5 h-5 text-zinc-400" />
                          <h3 className="font-display text-lg">Structural Specifications</h3>
                        </div>
                        <ul className="space-y-2">
                          {generatedResult?.structuralDetails?.map((det:string, i:number) => (
                            <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                              <span className="text-indigo-500 mt-0.5">•</span> {det}
                            </li>
                          ))}
                        </ul>
                     </div>

                     <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <Trees className="w-5 h-5 text-emerald-400" />
                          <h3 className="font-display text-lg">Landscape & Lighting</h3>
                        </div>
                        <ul className="space-y-2">
                          {generatedResult?.landscapeLighting?.map((det:string, i:number) => (
                            <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                              <span className="text-emerald-500 mt-0.5">•</span> {det}
                            </li>
                          ))}
                        </ul>
                     </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  )
}

// Helper component for Analysis loading
function AnalysisItem({ label, delay, done }: { label: string, delay: number, done: boolean }) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setActive(true), delay);
    return () => clearTimeout(t);
  }, [delay, done]);

  return (
    <div className={`flex items-center gap-3 transition-opacity duration-500 ${!active && !done ? 'opacity-30' : 'opacity-100'}`}>
      {done ? (
        <CheckCircle className="w-4 h-4 text-emerald-500" />
      ) : active ? (
        <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
      ) : (
        <div className="w-4 h-4 rounded-full border border-zinc-700" />
      )}
      <span className={`text-sm ${done ? 'text-zinc-300' : active ? 'text-indigo-300' : 'text-zinc-500'}`}>{label}</span>
    </div>
  )
}


// ----------------------------------------------------------------------
// PLACEHOLDERS FOR OTHER SECTIONS
// ----------------------------------------------------------------------
function MyProjectsView() {
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto h-full animate-in fade-in slide-in-from-bottom-4">
      <h1 className="text-3xl font-display font-medium mb-6">My Projects</h1>
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-12 text-center text-zinc-500 border-dashed">
        <Folder className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>Your saved projects will appear here.</p>
      </div>
    </div>
  )
}

function MarketplaceView() {
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto h-full animate-in fade-in slide-in-from-bottom-4">
      <h1 className="text-3xl font-display font-medium mb-2">Services Marketplace</h1>
      <p className="text-zinc-400 mb-8">Connect with top-rated professionals to bring your AI designs to life.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'Elena Rostok', role: 'Lead Architect', rating: '4.9', count: 124, img: 'https://picsum.photos/seed/p1/200/200' },
          { name: 'Marcus Builder Co.', role: 'General Contractor', rating: '4.8', count: 89, img: 'https://picsum.photos/seed/p2/200/200' },
          { name: 'Aura Interiors', role: 'Interior Design', rating: '5.0', count: 42, img: 'https://picsum.photos/seed/p3/200/200' },
          { name: 'Structura Engine', role: 'Structural Engineer', rating: '4.7', count: 216, img: 'https://picsum.photos/seed/p4/200/200' },
        ].map(pro => (
          <div key={pro.name} className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-zinc-800/30 transition-colors cursor-pointer">
             <img src={pro.img} alt={pro.name} className="w-20 h-20 rounded-full mb-4 object-cover border-2 border-zinc-800" referrerPolicy="no-referrer" />
             <h3 className="font-medium text-lg">{pro.name}</h3>
             <p className="text-zinc-400 text-sm mb-4">{pro.role}</p>
             <div className="flex items-center gap-1 text-sm text-yellow-500 bg-yellow-500/10 px-3 py-1 rounded-full">
               ★ {pro.rating} <span className="text-zinc-500 ml-1">({pro.count})</span>
             </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SettingsView() {
  const [activeTab, setActiveTab] = useState('PROFILE');

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto h-full animate-in fade-in slide-in-from-bottom-4 flex flex-col md:flex-row gap-8">
      {/* Settings Navigation */}
      <div className="w-full md:w-64 space-y-1">
        <h1 className="text-2xl font-display font-medium mb-6">Settings</h1>
        {[
          { id: 'PROFILE', label: 'Profile & Account' },
          { id: 'TEAM', label: 'Team Collaboration' },
          { id: 'AI_PARAMS', label: 'AI & Generation Options' },
          { id: 'BILLING', label: 'Subscription & Billing' },
          { id: 'INTEGRATIONS', label: 'BIM Integrations' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeTab === tab.id ? 'bg-indigo-600 border-indigo-500 text-white' : 'text-zinc-400 hover:bg-zinc-900 border border-transparent hover:border-zinc-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Settings Content */}
      <div className="flex-1 bg-zinc-900/30 border border-zinc-800/50 p-8 rounded-3xl min-h-[60vh]">
        {activeTab === 'PROFILE' && (
          <div className="space-y-6 animate-in fade-in">
             <h2 className="text-xl font-display font-medium mb-4">Profile & Account</h2>
             <div className="flex items-center gap-6 pb-6 border-b border-zinc-800/50">
               <img src="https://picsum.photos/seed/avatar5/150/150" alt="Avatar" className="w-20 h-20 rounded-full border-2 border-indigo-500/50 object-cover" referrerPolicy="no-referrer" />
               <div>
                  <button className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg text-sm transition-colors mr-2">Change Avatar</button>
                  <button className="text-red-400 hover:bg-red-500/10 px-4 py-2 rounded-lg text-sm transition-colors">Remove</button>
               </div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
               <div>
                 <label className="block text-xs font-medium text-zinc-500 mb-1 uppercase tracking-wider">Full Name</label>
                 <input type="text" defaultValue="Architect User" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500" />
               </div>
               <div>
                 <label className="block text-xs font-medium text-zinc-500 mb-1 uppercase tracking-wider">Email Address</label>
                 <input type="email" defaultValue="architect@example.com" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500" />
               </div>
               <div>
                 <label className="block text-xs font-medium text-zinc-500 mb-1 uppercase tracking-wider">Company / Agency</label>
                 <input type="text" defaultValue="ARQUO Design Studio" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500" />
               </div>
             </div>
             <button className="mt-6 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-colors">Save Changes</button>
          </div>
        )}

        {activeTab === 'AI_PARAMS' && (
          <div className="space-y-6 animate-in fade-in">
             <h2 className="text-xl font-display font-medium mb-4">AI Analysis & Generation Capabilities</h2>
             
             <div className="space-y-4">
               <div className="flex items-center justify-between p-4 bg-zinc-950/50 border border-zinc-800 rounded-xl">
                 <div>
                   <h3 className="font-medium text-zinc-200">Default Model Engine</h3>
                   <p className="text-xs text-zinc-500">Select the Gemini model for baseline architecture structuring</p>
                 </div>
                 <select className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm outline-none">
                   <option>Gemini 1.5 Pro</option>
                   <option>Gemini 1.5 Flash (Fast)</option>
                 </select>
               </div>
               
               <div className="flex items-center justify-between p-4 bg-zinc-950/50 border border-zinc-800 rounded-xl">
                 <div>
                   <h3 className="font-medium text-zinc-200">Topography Precision</h3>
                   <p className="text-xs text-zinc-500">Scan resolution for terrain boundary detection</p>
                 </div>
                 <select className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm outline-none">
                   <option>Ultra-High (1mm/px)</option>
                   <option>Standard (5cm/px)</option>
                 </select>
               </div>

               <div className="flex items-center justify-between p-4 bg-zinc-950/50 border border-zinc-800 rounded-xl">
                 <div>
                   <h3 className="font-medium text-zinc-200">Regional Cost Estimation</h3>
                   <p className="text-xs text-zinc-500">Lock AI&apos;s pricing engine to a specific geography</p>
                 </div>
                 <select className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm outline-none">
                   <option>Global Average</option>
                   <option>North America (USD)</option>
                   <option>Europe (EUR)</option>
                   <option>Asia Pacific (SGD)</option>
                 </select>
               </div>
             </div>
          </div>
        )}

        {activeTab === 'BILLING' && (
          <div className="space-y-6 animate-in fade-in">
             <h2 className="text-xl font-display font-medium mb-4">Subscription Plan</h2>
             
             <div className="bg-gradient-to-br from-indigo-900/30 to-indigo-500/10 border border-indigo-500/30 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                     <span className="bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">ARQUO PRO</span>
                     <span className="text-2xl font-display text-white">$49<span className="text-base text-zinc-400 font-sans">/mo</span></span>
                  </div>
                  <ul className="text-sm text-zinc-300 space-y-2 mb-6">
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-indigo-400" /> Unlimited AI Generative Renders</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-indigo-400" /> Advanced Cost Estimation Data</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-indigo-400" /> React WebSocket Live Collaboration</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-indigo-400" /> Full Version Control History</li>
                  </ul>
                  <button className="bg-white text-black px-6 py-2 rounded-xl text-sm font-medium hover:bg-zinc-200 transition-colors">Manage Subscription</button>
                </div>
             </div>
          </div>
        )}

        {/* Fallbacks for other tabs */}
        {(activeTab === 'TEAM' || activeTab === 'INTEGRATIONS') && (
          <div className="h-full flex flex-col items-center justify-center text-zinc-500 py-12">
            <LayoutGrid className="w-12 h-12 mb-4 opacity-30" />
            <p>Advanced configurations available for {activeTab.toLowerCase()} in your plan.</p>
          </div>
        )}
      </div>
    </div>
  );
}

const fadeProps = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.4 }
};
