"use client";

import React, { useState } from 'react';
import {
  LayoutDashboard,
  Scissors,
  FolderOpen,
  CreditCard,
  Puzzle,
  Settings,
  LogOut,
  ChevronDown,
  Menu,
  ChevronLeft,
  Plus,
  Search,
  Bell,
  MoreHorizontal,
  Edit3,
  X,
  CalendarDays,
  Video,
  Clock,
  Link,
  Sparkles,
  FileVideo,
  Captions,
  Radio,
  ThumbsUp,
  ThumbsDown,
  Trash2,
  Play,
  Eye,
  Zap,
  Maximize,
  SkipBack,
  SkipForward,
  Type,
  Layout,
  CheckCircle2,
  Check,
  Download,
  ChevronRight,
} from 'lucide-react';

const audioWaveHeights = Array.from({ length: 150 }, (_, index) => {
  const value = 20 + ((index * 17) % 61);
  return `${value}%`;
});

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'editor'>('dashboard');

  if (currentView === 'editor') {
    return <DedicatedEditorView onBack={() => setCurrentView('dashboard')} />;
  }

  return <DashboardLayout onOpenEditor={() => setCurrentView('editor')} />;
}

function DashboardLayout({ onOpenEditor }: { onOpenEditor: () => void }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="w-full h-screen bg-[#0c1220] flex overflow-hidden text-slate-300">
      
      {/* ═══════════════════════════════════════════ */}
      {/* SIDEBAR - Navigation & Branding            */}
      {/* ═══════════════════════════════════════════ */}
      <div className={`${sidebarOpen ? 'w-[240px]' : 'w-[72px]'} shrink-0 bg-[#060a13]/30 flex flex-col py-8 relative z-10 border-r border-white/5 transition-all duration-300 ease-in-out`}>
        {/* LOGO + TOGGLE */}
        <div className={`flex ${sidebarOpen ? 'flex-row items-center justify-between px-8' : 'flex-col items-center gap-6 px-0'} mb-12`}>
          <div className="flex items-center">
            {/* The image is 1024x256. When h-8 (32px), width is 128px. 
                When collapsed, w-8 will perfectly crop to show only the circle icon. */}
            <div className={`relative flex items-center transition-all overflow-hidden ${sidebarOpen ? 'w-[128px]' : 'w-8'} h-8 shrink-0`}>
              <img 
                src="/logo.png" 
                alt="Decouple" 
                className="h-8 w-auto absolute left-0 top-0 max-w-none" 
              />
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="bg-[#12192b] p-1.5 rounded-full cursor-pointer hover:bg-white/10 transition-colors border border-white/5"
          >
            {sidebarOpen ? <ChevronLeft size={16} className="text-slate-400" /> : <Menu size={16} className="text-slate-400" />}
          </button>
        </div>

        {/* MENU */}
        <div className={`flex flex-col gap-2 ${sidebarOpen ? 'px-4' : 'px-2'} flex-1`}>
          <MenuLink icon={<LayoutDashboard size={20} />} label="Dashboard" collapsed={!sidebarOpen} active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <MenuLink icon={<Video size={20} />} label="Projects" collapsed={!sidebarOpen} active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} />
          <MenuLink icon={<Scissors size={20} />} label="Clips" collapsed={!sidebarOpen} active={activeTab === 'clips'} onClick={() => setActiveTab('clips')} />
          <MenuLink icon={<FolderOpen size={20} />} label="Templates" collapsed={!sidebarOpen} active={activeTab === 'templates'} onClick={() => setActiveTab('templates')} />
          <MenuLink icon={<Puzzle size={20} />} label="Integrations" collapsed={!sidebarOpen} active={activeTab === 'integrations'} onClick={() => setActiveTab('integrations')} />
          <MenuLink icon={<CreditCard size={20} />} label="Billing" collapsed={!sidebarOpen} active={activeTab === 'billing'} onClick={() => setActiveTab('billing')} />
        </div>

        {/* BOTTOM ACTIONS */}
        <div className={`flex flex-col gap-2 ${sidebarOpen ? 'px-8' : 'px-3'} mt-auto pt-8 border-t border-white/5`}>
          <div className={`flex items-center ${sidebarOpen ? 'gap-4' : 'justify-center'} py-2 cursor-pointer hover:text-white transition-colors`}>
            <div className="bg-[#12192b] p-2 rounded-full shrink-0"><Settings size={18} /></div>
            {sidebarOpen && <span className="text-sm">Settings</span>}
          </div>
          <div className={`flex items-center ${sidebarOpen ? 'gap-4' : 'justify-center'} py-2 cursor-pointer hover:text-white transition-colors`}>
            <div className="bg-[#12192b] p-2 rounded-full shrink-0"><LogOut size={18} /></div>
            {sidebarOpen && <span className="text-sm">Log out</span>}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════ */}
      {/* MAIN CONTENT AREA                          */}
      {/* ═══════════════════════════════════════════ */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        
        {/* TOP BAR */}
        <div className="flex items-center justify-between px-10 py-6">
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
            <LayoutDashboard size={14} /> Home 
            <span className="mx-1">/</span>
            <Video size={14} /> Dashboard 
            <span className="mx-1">/</span>
            <CalendarDays size={14} className="text-slate-300" /> 
            <span className="text-slate-300 flex items-center gap-1 cursor-pointer">
              22 Apr <ChevronDown size={14} />
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            {/* Credits Badge */}
            <div className="flex items-center bg-gradient-to-r from-[#172036] to-[#1a243a] rounded-full pl-3 pr-4 py-1.5 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.05)] cursor-pointer hover:border-amber-500/40 transition-all group">
              <Zap size={16} className="text-amber-400 mr-2 group-hover:scale-110 transition-transform" fill="currentColor" />
              <span className="text-white font-bold text-sm">2,450</span>
              <span className="text-slate-400 text-xs font-medium ml-1.5">credits</span>
            </div>

            <div className="flex items-center gap-3 border-l border-white/5 pl-6">
              <div className="bg-[#172036] p-2.5 rounded-full cursor-pointer hover:bg-[#1a253e] transition-colors border border-transparent hover:border-white/5"><Search size={16} className="text-slate-400" /></div>
              <div className="bg-[#172036] p-2.5 rounded-full cursor-pointer hover:bg-[#1a253e] transition-colors border border-transparent hover:border-white/5 relative">
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_5px_#3b82f6]"></span>
                <Bell size={16} className="text-slate-400" />
              </div>
              <Avatar letter="Y" bg="bg-gradient-to-br from-blue-500 to-purple-600" className="w-10 h-10 border-2 border-[#172036] ml-2 cursor-pointer hover:scale-105 transition-transform shadow-lg" />
            </div>
          </div>
        </div>

        <div className="px-10 pb-8 flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <>
              {/* ═══════════════════════════════════════════ */}
          {/* HERO SECTION - Main CTA (Centered)         */}
          {/* ═══════════════════════════════════════════ */}
              {/* ═══════════════════════════════════════════ */}
              {/* HERO SECTION - Premium, Glowing UI         */}
              {/* ═══════════════════════════════════════════ */}
              <div className="relative mb-16 pt-12 pb-10 flex flex-col items-center text-center">
                {/* Background Glows for Premium Feel */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[150px] bg-purple-600/20 blur-[80px] rounded-full pointer-events-none"></div>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300 mb-6 backdrop-blur-sm">
                  <Sparkles size={14} className="text-purple-400" /> Decouple AI Engine v2.0 is live!
                </div>
                
                <h1 className="text-5xl font-black tracking-tight text-white mb-6 leading-tight relative z-10">
                  Turn long videos into <br/>
                  <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    Viral Social Clips
                  </span>
                </h1>
                
                <p className="text-slate-400 text-base max-w-[560px] leading-relaxed mx-auto mb-10 relative z-10">
                  Drop a link or upload a file. Our AI instantly finds the most engaging moments, reformats them, and adds dynamic captions.
                </p>

                {/* URL INPUT BAR */}
                <div className="w-full max-w-[720px] relative z-10 group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-500"></div>
                  <div className="relative flex items-center bg-[#0c1220]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-2 pl-6 gap-4 shadow-2xl">
                    <Link size={20} className="text-slate-400 shrink-0" />
                    <input 
                      type="text"
                      placeholder="Paste YouTube, Google Drive, or Video Link here..."
                      className="bg-transparent text-base text-white placeholder-slate-500 outline-none flex-1 font-medium h-12"
                    />
                    <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl text-sm font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all whitespace-nowrap">
                      Generate Clips
                    </button>
                  </div>
                </div>

                {/* FEATURE ICONS */}
                <div className="flex items-center gap-10 mt-10 relative z-10">
                  <button className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 rounded-full bg-[#141b2f] border border-white/5 flex items-center justify-center group-hover:scale-110 group-hover:border-blue-500/30 transition-all shadow-lg">
                      <FileVideo size={24} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-300 transition-colors">Upload MP4</span>
                  </button>
                  <button className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 rounded-full bg-[#141b2f] border border-white/5 flex items-center justify-center group-hover:scale-110 group-hover:border-purple-500/30 transition-all shadow-lg">
                      <Captions size={24} className="text-slate-400 group-hover:text-purple-400 transition-colors" />
                    </div>
                    <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-300 transition-colors">Video to Text</span>
                  </button>
                  <button className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 rounded-full bg-[#141b2f] border border-white/5 flex items-center justify-center group-hover:scale-110 group-hover:border-pink-500/30 transition-all shadow-lg">
                      <Radio size={24} className="text-slate-400 group-hover:text-pink-400 transition-colors" />
                    </div>
                    <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-300 transition-colors">Live Stream</span>
                  </button>
                </div>
              </div>

              {/* ═══════════════════════════════════════════ */}
              {/* RECENT PROJECTS - Full Width Grid          */}
              {/* ═══════════════════════════════════════════ */}
              <div className="max-w-[1200px] mx-auto w-full">
                
                {/* FILTER BAR */}
                <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                  <div className="flex items-center gap-6">
                    <h2 className="text-xl font-bold text-white">Recent Projects</h2>
                    <div className="h-6 w-px bg-white/10"></div>
                    <div className="flex items-center gap-2">
                      <button className="text-xs font-medium text-white bg-white/10 px-3 py-1.5 rounded-md">All</button>
                      <button className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-md transition-colors">Processing</button>
                      <button className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-md transition-colors">Completed</button>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-[#141b2f] border border-white/5 rounded-lg px-3 py-1.5">
                      <Search size={14} className="text-slate-500 mr-2" />
                      <input type="text" placeholder="Search projects..." className="bg-transparent text-xs text-white outline-none w-40" />
                    </div>
                  </div>
                </div>

                {/* GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
                  <ClipCard 
                    title="Podcast Intro Hook"
                    duration="0:42"
                    views="12.4K"
                    platform="YT"
                    status="ready"
                    onClick={() => setActiveTab('clips')}
                  />
                  <ClipCard 
                    title="Product Demo Reel"
                    duration="0:58"
                    views="8.2K"
                    platform="IG"
                    status="ready"
                    onClick={() => setActiveTab('clips')}
                  />
                  <ClipCard 
                    title="CEO Interview Clip"
                    duration="1:15"
                    views="5.7K"
                    platform="YT"
                    status="processing"
                    onClick={() => setActiveTab('clips')}
                  />
                  <ClipCard 
                    title="Feature Walkthrough"
                    duration="2:10"
                    views="1.1K"
                    platform="IG"
                    status="draft"
                    onClick={() => setActiveTab('clips')}
                  />
                  <ClipCard 
                    title="Customer Testimonial"
                    duration="0:45"
                    views="9.8K"
                    platform="YT"
                    status="ready"
                  />
                  <ClipCard 
                    title="Launch Teaser"
                    duration="0:22"
                    views="—"
                    platform="IG"
                    status="draft"
                  />
                </div>
              </div>
          </>)}

          {activeTab === 'projects' && <ProjectsView onProjectClick={() => setActiveTab('clips')} />}
          {activeTab === 'clips' && <ClipsListView onOpenEditor={onOpenEditor} />}
          {activeTab === 'templates' && <TemplatesView />}
          {activeTab === 'integrations' && <IntegrationsView />}
          {activeTab === 'billing' && <BillingView />}
        </div>
      </div>
    </div>
  );
}

function ClipsListView({ onOpenEditor }: { onOpenEditor: () => void }) {
  const [videoFormat, setVideoFormat] = useState<'portrait' | 'landscape'>('portrait');

  return (
    <div className="w-full h-[calc(100vh-80px)] flex gap-3 p-3 animate-in fade-in duration-500 overflow-hidden text-slate-300 font-sans">
      
      {/* ═══════════════════════════════════════════ */}
      {/* LEFT COLUMN: Clips List (Search & Cards)   */}
      {/* ═══════════════════════════════════════════ */}
      <div className="w-[280px] shrink-0 flex flex-col gap-3 h-full">
        
        {/* Search Bar */}
        <div className="flex gap-2 h-11">
          <div className="flex-1 flex items-center bg-[#0c1220] border border-white/10 rounded-xl px-3 focus-within:border-blue-500/50 transition-colors shadow-sm">
            <input type="text" placeholder="search keyword or #" className="bg-transparent text-sm text-white outline-none w-full" />
          </div>
          <button className="bg-blue-600 hover:bg-blue-500 text-white w-11 rounded-xl flex items-center justify-center transition-colors shadow-md">
            <Search size={16} />
          </button>
        </div>

        {/* Filters Row */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-1">
          <button className="whitespace-nowrap px-3 py-1.5 bg-[#0c1220] border border-white/10 rounded-lg text-xs font-medium hover:bg-white/5 transition-colors">Merged Clips</button>
          <button className="whitespace-nowrap px-3 py-1.5 bg-[#0c1220] border border-white/10 rounded-lg text-xs font-medium flex items-center gap-1 hover:bg-white/5 transition-colors">All Ratings <ChevronDown size={12} /></button>
          <button className="whitespace-nowrap px-3 py-1.5 bg-[#0c1220] border border-white/10 rounded-lg text-xs font-medium flex items-center gap-1 hover:bg-white/5 transition-colors">Lifetime <ChevronDown size={12} /></button>
        </div>

        {/* Clip Cards List */}
        <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-3 custom-scrollbar">
          
          {/* Card 1 (Active/Selected) */}
          <div className="bg-blue-600/20 border-2 border-blue-500 rounded-xl p-4 flex flex-col gap-2 cursor-pointer shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-3.5 h-3.5 accent-blue-500 rounded cursor-pointer" defaultChecked />
                <span className="text-sm font-bold text-white">Clip :1</span>
                <span className="bg-green-500/20 text-green-400 text-[10px] px-2 py-0.5 rounded-full font-black border border-green-500/30">9.5/10</span>
              </div>
              <span className="bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded font-mono border border-white/10">00:42</span>
            </div>
            
            <p className="text-xs text-white leading-relaxed font-medium line-clamp-2 mt-1 pr-2">
              Title: CEO reveals groundbreaking AI infrastructure for edge processing nodes...
            </p>
            <p className="text-[10px] text-blue-300 font-medium">
              Hashtags: #AI #TechNews #Innovation #EdgeComputing
            </p>
            <p className="text-[10px] text-slate-400 font-mono mt-1">
              Start Time: 00:00 - End Time: 00:42
            </p>
            
            <div className="flex items-center gap-2 mt-2">
              <button className="flex-1 bg-white text-blue-900 hover:bg-slate-100 font-bold py-1.5 rounded-lg text-xs transition-colors shadow-sm">Publish</button>
              <button className="w-8 h-8 bg-white/10 hover:bg-white/20 text-white rounded-lg flex items-center justify-center transition-colors border border-white/10"><Download size={14} /></button>
              <button onClick={onOpenEditor} className="w-8 h-8 bg-white/10 hover:bg-white/20 text-white rounded-lg flex items-center justify-center transition-colors border border-white/10"><Edit3 size={14} /></button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0c1220] border border-white/5 hover:border-white/20 rounded-xl p-4 flex flex-col gap-2 cursor-pointer transition-all shadow-md group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-3.5 h-3.5 accent-blue-500 rounded cursor-pointer opacity-50 group-hover:opacity-100" />
                <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">Clip :2</span>
                <span className="bg-green-500/10 text-green-500 text-[10px] px-2 py-0.5 rounded-full font-black border border-green-500/20">7.2/10</span>
              </div>
              <span className="bg-black/40 text-slate-400 text-[10px] px-1.5 py-0.5 rounded font-mono border border-white/5">00:59</span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-medium line-clamp-2 mt-1 pr-2">
              Title: Market predictions for Q3 and global supply chain impact...
            </p>
            <p className="text-[10px] text-slate-500 font-medium">
              Hashtags: #Economy #Markets #SupplyChain
            </p>
            <p className="text-[10px] text-slate-500 font-mono mt-1">
              Start Time: 00:53 - End Time: 01:52
            </p>
            
            <div className="flex items-center gap-2 mt-2">
              <button className="flex-1 bg-blue-600/50 hover:bg-blue-600 text-white font-bold py-1.5 rounded-lg text-xs transition-colors border border-blue-500/30">Export Clip</button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#0c1220] border border-white/5 hover:border-white/20 rounded-xl p-4 flex flex-col gap-2 cursor-pointer transition-all shadow-md group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-3.5 h-3.5 accent-blue-500 rounded cursor-pointer opacity-50 group-hover:opacity-100" />
                <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">Clip :3</span>
                <span className="bg-amber-500/10 text-amber-500 text-[10px] px-2 py-0.5 rounded-full font-black border border-amber-500/20">3.5/10</span>
              </div>
              <span className="bg-black/40 text-slate-400 text-[10px] px-1.5 py-0.5 rounded font-mono border border-white/5">00:09</span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-medium line-clamp-2 mt-1 pr-2">
              Title: Audience Q&A regarding data security and privacy policies...
            </p>
            <p className="text-[10px] text-slate-500 font-medium">
              Hashtags: #Privacy #Security #TechQnA
            </p>
            <p className="text-[10px] text-slate-500 font-mono mt-1">
              Start Time: 02:51 - End Time: 03:01
            </p>
            
            <div className="flex items-center gap-2 mt-2">
              <button className="flex-1 bg-blue-600/50 hover:bg-blue-600 text-white font-bold py-1.5 rounded-lg text-xs transition-colors border border-blue-500/30">Export Clip</button>
            </div>
          </div>

        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4 py-2 mt-auto">
          <button className="text-slate-500 hover:text-white"><ChevronLeft size={16} /></button>
          <div className="flex items-center gap-2">
            <button className="w-7 h-7 bg-blue-600 text-white rounded text-xs font-bold flex items-center justify-center">1</button>
            <button className="w-7 h-7 hover:bg-white/10 text-slate-400 rounded text-xs font-bold flex items-center justify-center transition-colors">2</button>
          </div>
          <button className="text-slate-500 hover:text-white"><ChevronRight size={16} /></button>
        </div>

      </div>

      {/* ═══════════════════════════════════════════ */}
      {/* MIDDLE COLUMN: Video Player & Timeline     */}
      {/* ═══════════════════════════════════════════ */}
      <div className="flex-1 flex flex-col gap-3 bg-[#0c1220] border border-white/5 rounded-2xl p-4 shadow-xl relative min-w-0 overflow-hidden">
        
        {/* Video Player */}
        <div className="flex-1 bg-black rounded-xl border border-white/10 relative flex items-center justify-center overflow-hidden shadow-2xl group">
          
          {/* Format Toggle Overlays */}
          <div className="absolute top-4 right-4 z-20 flex bg-[#141b2f]/80 backdrop-blur-md rounded-lg p-1 border border-white/5">
            <button 
              onClick={() => setVideoFormat('portrait')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${videoFormat === 'portrait' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Portrait
            </button>
            <button 
              onClick={() => setVideoFormat('landscape')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${videoFormat === 'landscape' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Landscape
            </button>
          </div>

          {/* Player Frame depending on Format */}
          <div className={`border-2 border-blue-500/30 bg-black relative flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.1)] transition-all duration-300 ${videoFormat === 'portrait' ? 'w-[320px] h-full border-x-2 border-y-0' : 'w-full aspect-video border-2 rounded-lg'}`}>
            <Play size={48} className="text-white/70 group-hover:text-white group-hover:scale-110 transition-all cursor-pointer z-10" />
            <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs font-mono px-2 py-1 rounded">0:15 / 0:42</div>
          </div>

        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center justify-center gap-4 mt-1 shrink-0">
          <button className="text-slate-400 hover:text-white"><SkipBack size={16} /></button>
          <button className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center shadow-[0_0_12px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform"><Play size={16} className="ml-0.5" fill="currentColor"/></button>
          <button className="text-slate-400 hover:text-white"><SkipForward size={16} /></button>
          <span className="font-mono text-xs text-slate-400 whitespace-nowrap">00:15 / 00:42</span>
        </div>

        {/* Timeline representation */}
        <div className="h-16 bg-[#141b2f] border border-white/5 rounded-xl relative mt-2 shadow-inner flex items-center px-4 overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#141b2f] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#141b2f] to-transparent z-10 pointer-events-none"></div>
          
          <div className="w-full h-10 bg-[#0c1220] rounded border border-white/5 relative flex items-center">
            {/* The Clip Segment (Purple -> Blue) */}
            <div className="absolute top-0 bottom-0 left-[20%] right-[30%] bg-blue-600/80 border border-blue-400 rounded cursor-ew-resize flex items-center justify-between shadow-[0_0_15px_rgba(59,130,246,0.4)]">
              <div className="w-1.5 h-4 bg-white/50 rounded-full ml-1"></div>
              <div className="w-1.5 h-4 bg-white/50 rounded-full mr-1"></div>
            </div>
            
            {/* Playhead marker - fixed to not be cut off */}
            <div className="absolute -top-1 -bottom-1 left-[35%] w-0.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] z-20 flex flex-col items-center">
               <div className="absolute -top-1 w-3.5 h-3.5 bg-white rounded-sm drop-shadow-md"></div>
            </div>
          </div>
          <div className="absolute top-1 left-2 text-[9px] font-mono text-slate-500 z-20">00:00</div>
          <div className="absolute top-1 right-2 text-[9px] font-mono text-slate-500 z-20">03:45</div>
        </div>

      </div>

      {/* ═══════════════════════════════════════════ */}
      {/* RIGHT COLUMN: Clip Details               */}
      {/* ═══════════════════════════════════════════ */}
      <div className="w-[280px] shrink-0 bg-[#0c1220] border border-white/5 rounded-2xl p-4 overflow-y-auto scrollbar-hide flex flex-col gap-4 shadow-xl">
        
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h3 className="font-bold text-white">Clip Details (1 of 14)</h3>
          <button className="w-8 h-8 bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white rounded-lg flex items-center justify-center transition-colors">
            <Download size={16} />
          </button>
        </div>

        {/* Video Title */}
        <div className="flex flex-col w-full overflow-hidden">
          <div className="flex items-center justify-between bg-blue-900/20 p-2.5 rounded-t-lg border-b border-blue-500/30">
            <span className="text-xs font-bold text-blue-300">Video Title</span>
            <Edit3 size={12} className="text-blue-400 hover:text-blue-300 cursor-pointer transition-colors" onClick={onOpenEditor} />
          </div>
          <div className="bg-[#141b2f] p-3 rounded-b-lg border border-white/5 border-t-0 text-sm text-slate-300 leading-relaxed font-medium focus-within:ring-1 focus-within:ring-blue-500 transition-shadow">
            <textarea className="w-full bg-transparent outline-none resize-none whitespace-normal break-words" rows={2} defaultValue="CEO reveals groundbreaking AI infrastructure for edge processing nodes..." />
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col w-full overflow-hidden">
          <div className="flex items-center justify-between bg-blue-900/20 p-2.5 rounded-t-lg border-b border-blue-500/30">
            <span className="text-xs font-bold text-blue-300">Description</span>
            <Edit3 size={12} className="text-blue-400 hover:text-blue-300 cursor-pointer transition-colors" onClick={onOpenEditor} />
          </div>
          <div className="bg-[#141b2f] p-3 rounded-b-lg border border-white/5 border-t-0 text-xs text-slate-300 leading-relaxed focus-within:ring-1 focus-within:ring-blue-500 transition-shadow">
            <textarea className="w-full bg-transparent outline-none resize-none whitespace-normal break-words pr-1" rows={5} defaultValue="CEO leadership announces a young face to a significant organizational role, ending a long wait and generating positive reactions among party officials and workers. The message to workers emphasizes dedication and honesty, assuring that those who serve the organization faithfully will be recognized and rewarded." />
          </div>
        </div>

        {/* Hashtags */}
        <div className="flex flex-col w-full overflow-hidden">
          <div className="flex items-center justify-between bg-blue-900/20 p-2.5 rounded-t-lg border-b border-blue-500/30">
            <span className="text-xs font-bold text-blue-300">Hashtags</span>
            <Edit3 size={12} className="text-blue-400 hover:text-blue-300 cursor-pointer transition-colors" onClick={onOpenEditor} />
          </div>
          <div className="bg-[#141b2f] p-3 rounded-b-lg border border-white/5 border-t-0 text-xs text-blue-400 focus-within:ring-1 focus-within:ring-blue-500 transition-shadow">
             <textarea className="w-full bg-transparent outline-none resize-none whitespace-normal break-words" rows={2} defaultValue="#AI #TechNews #LeadershipChange #Innovation #EdgeComputing" />
          </div>
        </div>

        {/* Text Template */}
        <div className="flex flex-col w-full">
          <div className="bg-blue-900/20 p-2.5 rounded-t-lg border-b border-blue-500/30">
            <span className="text-xs font-bold text-blue-300">Text Template</span>
          </div>
          <div className="bg-[#141b2f] p-4 rounded-b-lg border border-white/5 border-t-0">
             <p className="text-xs text-slate-500 italic text-center py-2 break-words">No templates available. Create one in the Template section.</p>
          </div>
        </div>

        {/* Thumbnail */}
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between bg-blue-900/20 p-2.5 rounded-t-lg border-b border-blue-500/30">
            <span className="text-xs font-bold text-blue-300">Thumbnail</span>
            <Edit3 size={12} className="text-blue-400 hover:text-blue-300 cursor-pointer transition-colors" onClick={onOpenEditor} />
          </div>
          <div className="bg-[#141b2f] p-3 rounded-b-lg border border-white/5 border-t-0 flex gap-3 overflow-x-auto scrollbar-hide">
             <div className="w-20 h-28 bg-[#0c1220] rounded relative border-2 border-blue-500 shrink-0 overflow-hidden shadow-md">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')] bg-cover bg-center"></div>
             </div>
             <div className="w-20 h-28 bg-[#0c1220] rounded border border-white/10 shrink-0 flex items-center justify-center opacity-50 hover:opacity-100 cursor-pointer transition-opacity">
                <Plus size={20} className="text-slate-400" />
             </div>
          </div>
        </div>

      </div>

    </div>
  );
}

function DedicatedEditorView({ onBack }: { onBack: () => void }) {
  const [videoFormat, setVideoFormat] = useState<'portrait' | 'landscape' | 'square'>('portrait');
  const [isFullscreenPreview, setIsFullscreenPreview] = useState(false);

  return (
    <div className="w-full h-screen bg-[#060a13] flex flex-col overflow-hidden text-slate-300 font-sans">
      
      {/* Editor Header Bar */}
      <div className="h-16 shrink-0 bg-[#0c1220] border-b border-white/5 flex items-center justify-between px-6 z-20 shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="bg-white/5 hover:bg-white/10 text-white p-2 rounded-full transition-colors flex items-center justify-center border border-white/5">
            <ChevronLeft size={18} />
          </button>
          <div className="w-px h-6 bg-white/10 mx-2"></div>
          <div>
            <div className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mb-0.5">Editing Clip</div>
            <h1 className="text-white font-bold text-sm">CEO reveals groundbreaking AI infrastructure</h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-white text-sm font-semibold transition-colors">Discard</button>
          <button className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-6 py-2 rounded-lg shadow-lg transition-colors flex items-center gap-2">
            <Download size={16} /> Export Final
          </button>
        </div>
      </div>

      {/* Main Editor Body */}
      <div className="flex-1 flex gap-6 p-6 overflow-hidden">
        
        {/* LEFT PANEL: Transcript & Tools */}
        <div className="w-[380px] shrink-0 flex flex-col gap-4 border-r border-white/5 pr-4 h-full">
        <div className="flex flex-col gap-1 mb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-500 uppercase tracking-widest">
            <Captions size={12} className="animate-pulse" /> Magic Transcript
          </div>
          <p className="text-xs text-slate-400">Click any word to seek or edit the video.</p>
        </div>

        {/* Search inside transcript */}
        <div className="flex items-center bg-[#141b2f] border border-white/5 rounded-lg px-3 py-2 mb-2">
          <Search size={14} className="text-slate-500 mr-2" />
          <input type="text" placeholder="Search spoken words..." className="bg-transparent text-xs text-white outline-none w-full" />
        </div>

        {/* Interactive Transcript (Vertical in Left Panel) */}
        <div className="flex-1 bg-[#141b2f] border border-white/5 rounded-2xl flex flex-col shadow-lg overflow-hidden">
          <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between bg-[#0c1220]/50">
            <h4 className="text-xs font-bold text-white flex items-center gap-2">Spoken Text</h4>
            <button className="text-slate-400 hover:text-white"><Edit3 size={14} /></button>
          </div>
          <div className="p-4 overflow-y-auto flex-1 text-sm leading-[2.5] text-slate-400 flex flex-wrap gap-x-1 items-center content-start">
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">&quot;This</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">is</span>
            <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded shadow-sm font-medium">the</span>
            <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded shadow-sm font-medium">biggest</span>
            <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded shadow-sm font-medium">leap</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">we&apos;ve</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">seen</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">in</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">the</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">last</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">decade.</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">The</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">new</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">edge</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">processing</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">nodes</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">will</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors text-red-400 font-bold">reduce</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors text-red-400 font-bold">latency</span>
            <span className="cursor-pointer hover:bg-white/10 px-1 rounded transition-colors">...&quot;</span>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* CENTER PANEL: WORKSPACE (Player + Timeline) */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <div className="flex-1 flex flex-col gap-4 min-w-0">
        
        {/* Format Toggle Bar */}
        <div className="flex items-center justify-between bg-[#141b2f] border border-white/5 px-4 py-2 rounded-xl">
           <div className="flex items-center gap-3">
             <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Format</span>
             <div className="flex bg-[#0c1220] rounded-lg p-1 border border-white/5">
                <button onClick={() => setVideoFormat('portrait')} className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${videoFormat === 'portrait' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>9:16 Portrait</button>
                <button onClick={() => setVideoFormat('landscape')} className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${videoFormat === 'landscape' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>16:9 Landscape</button>
                <button onClick={() => setVideoFormat('square')} className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${videoFormat === 'square' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>1:1 Square</button>
             </div>
           </div>
           <button 
              onClick={() => setIsFullscreenPreview(true)}
              className="text-xs font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-2 border border-white/10 px-3 py-1.5 rounded-lg hover:bg-white/5"
           >
             <Maximize size={14}/> Fullscreen Preview
           </button>
        </div>

        {/* Viewport Area */}
        <div className="flex-1 flex flex-col gap-4 min-h-[400px]">
          
          {/* Main Player */}
          <div className={`flex-1 bg-[#0c1220] rounded-2xl relative flex items-center justify-center overflow-hidden transition-all duration-300 ${isFullscreenPreview ? 'fixed inset-0 z-50 bg-black/95 backdrop-blur-sm p-10' : 'border border-white/5 shadow-2xl p-4 min-h-[300px]'}`}>
            
            {isFullscreenPreview && (
              <button 
                onClick={() => setIsFullscreenPreview(false)}
                className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md transition-colors z-[60]"
              >
                <X size={24} />
              </button>
            )}

            {/* The Canvas (Dynamic Aspect Ratio) */}
            <div className={`relative ${videoFormat === 'portrait' ? 'aspect-[9/16] h-full max-h-[700px]' : videoFormat === 'landscape' ? 'aspect-[16/9] w-full max-w-[1200px]' : 'aspect-square h-full max-h-[700px]'} bg-[#0a0f18] shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden group transition-all duration-500 rounded-lg flex items-center justify-center`}>
              
              {/* Clean Dark Abstract Background */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0a0f18] to-[#0a0f18]"></div>
              
              {/* Subtle Grid overlay */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMGgyMHYyMEgwem0xIDE5aDE4VjFIMXoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==')] opacity-50"></div>

              {/* Safe Zones (Only show in Portrait) */}
              {videoFormat === 'portrait' && (
                <>
                  <div className="absolute inset-x-0 top-[10%] border-t border-dashed border-white/20 z-10 pointer-events-none flex justify-center"><span className="text-[8px] text-white/50 bg-black/50 px-1 -mt-3">SAFE ZONE</span></div>
                  <div className="absolute inset-x-0 bottom-[15%] border-b border-dashed border-white/20 z-10 pointer-events-none"></div>
                </>
              )}

              {/* Breaking News Ticker (Lower Third) */}
              <div className="absolute bottom-[20%] left-0 right-0 z-20 flex flex-col items-center">
                <div className="bg-red-600 text-white text-xs font-black uppercase px-4 py-1.5 shadow-lg tracking-wider border-l-4 border-white inline-block">
                  Breaking News
                </div>
                <div className="bg-white/95 text-black text-sm font-bold px-6 py-2 shadow-xl text-center w-[90%] uppercase leading-tight border-b-4 border-red-600">
                  New AI infrastructure promises <span className="text-red-600">zero latency</span>
                </div>
              </div>

              {/* Subtitles Overlay */}
              <div className="absolute bottom-[40%] w-full text-center z-20 px-4">
                <span className="bg-black/80 text-yellow-400 font-black text-2xl px-2 py-1 leading-relaxed rounded" style={{ WebkitTextStroke: '1px black' }}>
                  THE BIGGEST LEAP
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Timeline Workspace */}
        <div className="h-[220px] bg-[#141b2f] border border-white/5 rounded-2xl flex flex-col shadow-lg overflow-hidden shrink-0">
          
          {/* Timeline Toolbar */}
          <div className="h-12 bg-[#0c1220] border-b border-white/5 flex items-center justify-between px-4">
            <div className="flex items-center gap-4 text-slate-400">
              <button className="hover:text-white transition-colors p-1"><SkipBack size={16} fill="currentColor" /></button>
              <button className="text-white hover:text-blue-400 transition-colors p-1"><Play size={20} fill="currentColor" /></button>
              <button className="hover:text-white transition-colors p-1"><SkipForward size={16} fill="currentColor" /></button>
              <div className="font-mono text-sm text-blue-400 ml-4 font-bold tracking-wider">00:02.15</div>
              <div className="font-mono text-xs text-slate-500">/ 00:45.00</div>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="text-xs font-semibold bg-white/5 hover:bg-white/10 text-white px-3 py-1.5 rounded border border-white/10 flex items-center gap-1"><Scissors size={12}/> Split</button>
              <button className="text-xs font-semibold bg-white/5 hover:bg-white/10 text-white px-3 py-1.5 rounded border border-white/10 flex items-center gap-1"><Trash2 size={12}/> Delete</button>
            </div>
          </div>

          {/* Timeline Tracks */}
          <div className="flex-1 relative overflow-hidden flex flex-col p-2 gap-1 bg-[#0f1525]">
            {/* Playhead */}
            <div className="absolute top-0 bottom-0 left-[35%] w-px bg-red-500 z-30 pointer-events-none">
              <div className="w-3 h-3 bg-red-500 rounded-b-sm absolute -top-0 -left-1.5 flex items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </div>
            </div>

            {/* Time Scale */}
            <div className="h-4 flex border-b border-white/5 mb-1 relative text-[9px] text-slate-500 font-mono">
              <div className="absolute left-[10%]">00:00</div>
              <div className="absolute left-[30%]">00:15</div>
              <div className="absolute left-[50%]">00:30</div>
              <div className="absolute left-[70%]">00:45</div>
              <div className="absolute left-[90%]">01:00</div>
            </div>

            {/* Track 1: Video */}
            <div className="h-12 bg-blue-900/20 border border-blue-500/20 rounded relative flex items-center overflow-hidden">
              <div className="absolute left-2 text-[10px] font-bold text-blue-400 z-10 bg-black/50 px-1 rounded">V1</div>
              {/* Video Block */}
              <div className="absolute left-[10%] right-[30%] h-full bg-blue-600/40 border border-blue-500 rounded-sm"></div>
            </div>

            {/* Track 2: Audio/Waveform */}
            <div className="h-12 bg-purple-900/20 border border-purple-500/20 rounded relative flex items-center overflow-hidden">
              <div className="absolute left-2 text-[10px] font-bold text-purple-400 z-10 bg-black/50 px-1 rounded">A1</div>
              {/* Audio Block */}
              <div className="absolute left-[10%] right-[30%] h-full bg-purple-600/30 border border-purple-500 rounded-sm flex items-center px-1 gap-px">
                {audioWaveHeights.map((height, i) => (
                   <div key={i} className="flex-1 bg-purple-400/80 rounded-full" style={{ height }}></div>
                ))}
              </div>
            </div>

            {/* Track 3: Subtitles */}
            <div className="h-8 bg-amber-900/20 border border-amber-500/20 rounded relative flex items-center overflow-hidden mt-1">
              <div className="absolute left-2 text-[10px] font-bold text-amber-400 z-10 bg-black/50 px-1 rounded">SUB</div>
              {/* Subtitle Blocks */}
              <div className="absolute left-[15%] right-[60%] h-[80%] bg-amber-500/80 border border-amber-400 rounded-sm flex items-center justify-center text-[9px] font-bold text-black truncate px-1">&quot;This is the biggest leap...&quot;</div>
              <div className="absolute left-[45%] right-[35%] h-[80%] bg-amber-500/80 border border-amber-400 rounded-sm flex items-center justify-center text-[9px] font-bold text-black truncate px-1">&quot;reduce latency&quot;</div>
            </div>

          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* RIGHT PANEL: LAYOUT & EXPORT (Inspector)                  */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <div className="w-[320px] shrink-0 flex flex-col gap-6 pl-4 border-l border-white/5 overflow-y-auto scrollbar-hide">
        
        {/* Layouts Section */}
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Video Layout</h4>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-blue-600/20 border-2 border-blue-500 p-2 rounded-lg cursor-pointer flex flex-col items-center gap-2 group">
              <div className="w-12 h-16 border-2 border-blue-400 rounded flex flex-col overflow-hidden opacity-90 group-hover:opacity-100">
                <div className="flex-1 bg-slate-600 border-b border-black"></div>
                <div className="flex-1 bg-slate-500"></div>
              </div>
              <span className="text-[10px] font-bold text-blue-400">Split</span>
            </div>
            <div className="bg-[#1a243a] border-2 border-transparent hover:border-white/20 p-2 rounded-lg cursor-pointer flex flex-col items-center gap-2 group transition-colors">
              <div className="w-12 h-16 border-2 border-slate-500 rounded flex flex-col overflow-hidden opacity-70 group-hover:opacity-100">
                <div className="h-[70%] bg-slate-600 border-b border-black"></div>
                <div className="h-[30%] bg-slate-800"></div>
              </div>
              <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-300">News Desk</span>
            </div>
            <div className="bg-[#1a243a] border-2 border-transparent hover:border-white/20 p-2 rounded-lg cursor-pointer flex flex-col items-center gap-2 group transition-colors">
              <div className="w-12 h-16 border-2 border-slate-500 rounded bg-slate-600 flex items-center justify-center opacity-70 group-hover:opacity-100">
                <div className="w-full h-4 bg-slate-800 absolute bottom-2"></div>
              </div>
              <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-300">Full</span>
            </div>
          </div>
        </div>

        {/* Graphics Section */}
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">News Graphics</h4>
          
          <div className="flex items-center justify-between bg-[#1a243a] p-3 rounded-xl border border-white/5">
            <div className="flex items-center gap-3">
              <div className="bg-red-500/20 text-red-500 p-1.5 rounded"><Type size={16} /></div>
              <div>
                <div className="text-sm font-semibold text-white">Breaking News Ticker</div>
                <div className="text-[10px] text-slate-400">Lower third banner</div>
              </div>
            </div>
            <div className="w-8 h-4 bg-blue-600 rounded-full relative cursor-pointer">
              <div className="w-3 h-3 bg-white rounded-full absolute right-0.5 top-0.5"></div>
            </div>
          </div>

          <div className="flex items-center justify-between bg-[#1a243a] p-3 rounded-xl border border-white/5 opacity-70">
            <div className="flex items-center gap-3">
              <div className="bg-slate-700 text-slate-400 p-1.5 rounded"><Radio size={16} /></div>
              <div>
                <div className="text-sm font-semibold text-white">LIVE Badge</div>
                <div className="text-[10px] text-slate-400">Top right corner</div>
              </div>
            </div>
            <div className="w-8 h-4 bg-slate-700 rounded-full relative cursor-pointer">
              <div className="w-3 h-3 bg-slate-400 rounded-full absolute left-0.5 top-0.5"></div>
            </div>
          </div>
        </div>

        {/* Subtitles Style */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Captions</h4>
            <span className="text-[10px] text-blue-400 cursor-pointer font-medium hover:underline">Edit Rules</span>
          </div>
          <div className="bg-[#1a243a] border border-white/5 rounded-xl p-4">
            <div className="flex justify-center mb-4">
               <span className="bg-black text-yellow-400 font-black text-lg px-2 leading-none border-b-[3px] border-yellow-500">KARAOKE PRO</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 font-medium">
              <div className="bg-[#0c1220] p-2 rounded text-center cursor-pointer border border-blue-500 text-blue-400">Karaoke Pro</div>
              <div className="bg-[#0c1220] p-2 rounded text-center cursor-pointer border border-transparent hover:border-white/10">Clean Minimal</div>
              <div className="bg-[#0c1220] p-2 rounded text-center cursor-pointer border border-transparent hover:border-white/10">Bold Drop</div>
              <div className="bg-[#0c1220] p-2 rounded text-center cursor-pointer border border-transparent hover:border-white/10">Typewriter</div>
            </div>
          </div>
        </div>

      </div>
    </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════ */
/* REUSABLE COMPONENTS                                       */
/* ═══════════════════════════════════════════════════════════ */

function MenuLink({ icon, label, collapsed = false, active = false, onClick }: { icon: React.ReactNode, label: string, collapsed?: boolean, active?: boolean, onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center ${collapsed ? 'justify-center px-0' : 'gap-4 px-5'} py-3 rounded-2xl cursor-pointer transition-all border ${
        active 
          ? 'bg-blue-600/10 text-blue-400 border-blue-500/20' 
          : 'text-slate-400 hover:bg-white/5 hover:text-white border-transparent hover:border-white/5'
      }`}
    >
      <div className={`p-1 shrink-0 ${active ? 'text-blue-400' : ''}`}>{icon}</div>
      {!collapsed && <span className={`font-medium whitespace-nowrap ${active ? 'text-blue-400' : ''}`}>{label}</span>}
    </div>
  );
}

function Avatar({ letter, bg, className = "" }: { letter: string, bg: string, className?: string }) {
  return (
    <div className={`w-8 h-8 rounded-full overflow-hidden shrink-0 flex items-center justify-center text-white text-xs font-bold ${bg} ${className}`}>
      {letter}
    </div>
  );
}

const platformColors: Record<string, { bg: string; text: string; label: string }> = {
  YT: { bg: 'bg-red-500/20', text: 'text-red-400', label: 'YouTube' },
  IG: { bg: 'bg-pink-500/20', text: 'text-pink-400', label: 'Instagram' },
};

const statusConfig: Record<string, { dot: string; label: string }> = {
  ready: { dot: 'bg-green-500 shadow-[0_0_6px_#22c55e]', label: 'Ready' },
  processing: { dot: 'bg-blue-500 shadow-[0_0_6px_#3b82f6] animate-pulse', label: 'Processing' },
  draft: { dot: 'bg-amber-500 shadow-[0_0_6px_#f59e0b]', label: 'Draft' },
};

function ClipCard({ title, duration, views, platform, status, onClick }: {
  title: string;
  duration: string;
  views: string;
  platform: string;
  status: string;
  onClick?: () => void;
}) {
  const plat = platformColors[platform] || platformColors.YT;
  const stat = statusConfig[status] || statusConfig.ready;

  return (
    <div onClick={onClick} className="bg-gradient-to-br from-[#12192d] to-[#142050] rounded-2xl border border-white/5 overflow-hidden group hover:border-blue-500/30 transition-all hover:shadow-[0_8px_30px_-5px_#2563eb30] flex flex-col cursor-pointer">
      
      {/* VIDEO THUMBNAIL AREA (blank square placeholder) */}
      <div className="relative w-full aspect-[1/1] bg-[#0a1020] flex items-center justify-center overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#12192d] via-transparent to-transparent opacity-60 z-10"></div>
        
        {/* Play button */}
        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 hover:scale-110 transition-all z-20 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
          <Play size={20} className="text-white ml-0.5" fill="white" />
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 z-20 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
          {duration}
        </div>

        {/* Platform badge */}
        <div className={`absolute top-2 left-2 z-20 ${plat.bg} backdrop-blur-sm ${plat.text} text-[10px] font-bold px-2 py-0.5 rounded-md border border-white/5`}>
          {plat.label}
        </div>

        {/* Status indicator */}
        <div className="absolute top-2 right-2 z-20 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full">
          <span className={`w-1.5 h-1.5 rounded-full ${stat.dot}`}></span>
          <span className="text-[9px] text-slate-300 font-medium">{stat.label}</span>
        </div>
      </div>

      {/* CARD INFO */}
      <div className="p-3 flex flex-col gap-2.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-sm font-medium text-white leading-snug line-clamp-2">{title}</h4>
          <div className="bg-[#1a243a] p-1 rounded-full text-slate-400 hover:text-white cursor-pointer shrink-0 hover:bg-white/10 transition-colors">
            <MoreHorizontal size={14} />
          </div>
        </div>
        
        {/* Views */}
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
          <Eye size={12} /> {views} views
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex items-center gap-1.5 mt-auto pt-2 border-t border-white/5">
          <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-[#1a243a] hover:bg-green-500/20 text-slate-400 hover:text-green-400 transition-all text-[11px] font-medium border border-transparent hover:border-green-500/20">
            <ThumbsUp size={13} />
          </button>
          <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-[#1a243a] hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all text-[11px] font-medium border border-transparent hover:border-red-500/20">
            <ThumbsDown size={13} />
          </button>
          <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-[#1a243a] hover:bg-blue-500/20 text-slate-400 hover:text-blue-400 transition-all text-[11px] font-medium border border-transparent hover:border-blue-500/20">
            <Edit3 size={13} />
          </button>
          <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-[#1a243a] hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all text-[11px] font-medium border border-transparent hover:border-red-500/20">
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectsView({ onProjectClick }: { onProjectClick?: () => void }) {
  return (
    <div className="w-full max-w-6xl mx-auto py-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Projects</h2>
          <p className="text-sm text-slate-400">Manage your video processing projects and source files.</p>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-[0_0_15px_#2563eb40] transition-all">
          <Plus size={16} /> New Project
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 flex items-center bg-[#141b2f] border border-white/5 hover:border-white/10 rounded-xl px-4 py-2 focus-within:border-blue-500/50 transition-colors shadow-sm">
          <Search size={16} className="text-slate-500 mr-3" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="bg-transparent text-sm text-white placeholder-slate-500 outline-none w-full"
          />
        </div>
        <button className="bg-[#141b2f] border border-white/5 hover:border-white/20 text-slate-300 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors shadow-sm">
          <Clock size={16} className="text-slate-400" /> Last Modified
        </button>
        <button className="bg-[#141b2f] border border-white/5 hover:border-white/20 text-slate-300 px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors shadow-sm">
          Status <ChevronDown size={14} className="text-slate-400" />
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProjectCard 
          name="Podcast Episode 42: The Future of AI" 
          source="YouTube" 
          clips={12} 
          status="ready" 
          date="2 hours ago" 
          onClick={onProjectClick}
        />
        <ProjectCard 
          name="Q3 Product Launch Keynote" 
          source="Google Drive" 
          clips={8} 
          status="processing" 
          date="5 hours ago" 
          onClick={onProjectClick}
        />
        <ProjectCard 
          name="Customer Testimonial - Acme Corp" 
          source="Local Upload" 
          clips={3} 
          status="ready" 
          date="Yesterday" 
          onClick={onProjectClick}
        />
        <ProjectCard 
          name="Weekly Engineering All-Hands" 
          source="Zoom" 
          clips={0} 
          status="draft" 
          date="3 days ago" 
          onClick={onProjectClick}
        />
      </div>
    </div>
  );
}

function ProjectCard({ name, source, clips, status, date, onClick }: { name: string, source: string, clips: number, status: string, date: string, onClick?: () => void }) {
  const stat = statusConfig[status] || statusConfig.ready;
  
  return (
    <div className="bg-[#141b2f] border border-white/5 rounded-2xl p-5 hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all group flex flex-col h-full">
      {/* Project Thumbnail Placeholder */}
      <div className="aspect-[16/9] bg-[#0c1220] rounded-xl mb-4 relative overflow-hidden flex items-center justify-center border border-white/5 group-hover:border-blue-500/20 transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <FolderOpen size={32} className="text-slate-600 group-hover:text-blue-400 group-hover:scale-110 transition-all z-10" />
        
        {/* Status Badge */}
        <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded-md flex items-center gap-1.5 z-20 shadow-lg">
          <span className={`w-1.5 h-1.5 rounded-full ${stat.dot}`}></span>
          <span className="text-[10px] font-bold text-slate-200">{stat.label}</span>
        </div>
      </div>

      {/* Project Details */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-white font-bold text-base mb-2 leading-tight group-hover:text-blue-400 transition-colors line-clamp-2">{name}</h3>
        
        <div className="flex items-center gap-3 text-xs text-slate-400 mb-5">
          <span className="flex items-center gap-1"><Link size={12} className="text-slate-500" /> {source}</span>
          <span className="w-1 h-1 rounded-full bg-slate-600"></span>
          <span><strong className="text-slate-300">{clips}</strong> clips</span>
        </div>

        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">{date}</span>
          <button 
            onClick={onClick} 
            className="bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 border border-blue-500/20 hover:border-transparent"
          >
            <Edit3 size={14} /> Edit
          </button>
        </div>
      </div>
    </div>
  );
}

function TemplatesView() {
  const [activeCategory, setActiveCategory] = useState<'captions' | 'lower-thirds' | 'layouts'>('captions');

  return (
    <div className="w-full max-w-6xl mx-auto py-6 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Brand Templates</h2>
          <p className="text-sm text-slate-400">Manage your custom subtitle styles, news tickers, and video layouts.</p>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-[0_0_15px_#2563eb40] transition-all">
          <Plus size={16} /> Create Template
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 mb-8 border-b border-white/5 pb-px">
        <button 
          onClick={() => setActiveCategory('captions')}
          className={`px-6 py-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors ${activeCategory === 'captions' ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-400 hover:text-white'}`}
        >
          <Captions size={16} /> Subtitle Styles
        </button>
        <button 
          onClick={() => setActiveCategory('lower-thirds')}
          className={`px-6 py-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors ${activeCategory === 'lower-thirds' ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-400 hover:text-white'}`}
        >
          <Type size={16} /> Lower Thirds
        </button>
        <button 
          onClick={() => setActiveCategory('layouts')}
          className={`px-6 py-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors ${activeCategory === 'layouts' ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-400 hover:text-white'}`}
        >
          <Layout size={16} /> Video Layouts
        </button>
      </div>

      {/* Grid of Templates */}
      {activeCategory === 'captions' && (
        <div className="grid grid-cols-3 gap-6 animate-in fade-in duration-300">
          <TemplateCard 
            title="Karaoke Pro" 
            desc="Dynamic word-by-word highlighting with a solid background. Best for high-retention shorts."
            tags={['Animated', 'High Contrast']}
            preview={
              <div className="flex items-center justify-center h-full bg-[#0c1220]">
                <span className="bg-black text-yellow-400 font-black text-xl px-2 py-1 leading-none border-b-4 border-yellow-500 shadow-xl">THE BIGGEST LEAP</span>
              </div>
            }
          />
          <TemplateCard 
            title="Minimalist Clean" 
            desc="Simple, elegant text with subtle drop shadows. Perfect for corporate and interviews."
            tags={['Clean', 'Professional']}
            preview={
              <div className="flex items-center justify-center h-full bg-[#0c1220]">
                <span className="text-white font-medium text-xl px-2 py-1 leading-none shadow-black drop-shadow-md">The biggest leap</span>
              </div>
            }
          />
          <TemplateCard 
            title="Typewriter Green" 
            desc="Terminal style monospace font. Great for tech and coding tutorials."
            tags={['Monospace', 'Tech']}
            preview={
              <div className="flex items-center justify-center h-full bg-[#0c1220]">
                <span className="text-green-400 font-mono font-bold text-xl px-2 py-1 leading-none bg-black/80 border border-green-500/30 rounded">the_biggest_leap_</span>
              </div>
            }
          />
          <TemplateCard 
            title="Pop Outline" 
            desc="Thick outlines with vibrant colors. Trendy style for Gen-Z content."
            tags={['Trendy', 'Colorful']}
            preview={
              <div className="flex items-center justify-center h-full bg-[#0c1220]">
                <span className="text-white font-black text-2xl px-2 py-1 leading-none tracking-tight" style={{ WebkitTextStroke: '2px #3b82f6' }}>THE BIGGEST LEAP</span>
              </div>
            }
          />
        </div>
      )}

      {activeCategory === 'lower-thirds' && (
        <div className="grid grid-cols-3 gap-6 animate-in fade-in duration-300">
          <TemplateCard 
            title="Breaking News Red" 
            desc="Classic news channel ticker. Urgent and highly noticeable."
            tags={['News', 'Urgent']}
            preview={
              <div className="flex items-center justify-center h-full bg-[#0c1220] relative">
                <div className="absolute bottom-4 left-0 w-full flex flex-col items-center">
                  <div className="bg-red-600 text-white text-[10px] font-black uppercase px-3 py-1 shadow-lg border-l-4 border-white inline-block">Breaking News</div>
                  <div className="bg-white text-black text-xs font-bold px-4 py-1 shadow-xl text-center w-[80%] uppercase border-b-2 border-red-600">Zero latency AI</div>
                </div>
              </div>
            }
          />
          <TemplateCard 
            title="Sleek Corporate" 
            desc="Modern glassmorphism name tag with subtle blur. Ideal for executives."
            tags={['Glass', 'Modern']}
            preview={
              <div className="flex items-center justify-center h-full bg-[#0c1220] relative">
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-3 flex flex-col">
                  <span className="text-white font-bold text-sm">Jane Doe</span>
                  <span className="text-blue-400 text-[10px] font-medium">Chief Executive Officer</span>
                </div>
              </div>
            }
          />
          <TemplateCard 
            title="Minimal Line" 
            desc="A single colored line expanding into text. Very subtle and unobtrusive."
            tags={['Minimal', 'Elegant']}
            preview={
              <div className="flex items-center justify-center h-full bg-[#0c1220] relative">
                <div className="absolute bottom-8 left-6 flex flex-col gap-1">
                  <div className="h-0.5 w-12 bg-blue-500"></div>
                  <span className="text-white font-medium text-sm">Jane Doe</span>
                </div>
              </div>
            }
          />
        </div>
      )}

      {activeCategory === 'layouts' && (
        <div className="grid grid-cols-3 gap-6 animate-in fade-in duration-300">
          <TemplateCard 
            title="1v1 Interview Split" 
            desc="Standard 50/50 horizontal split. Perfect for podcasts and remote interviews."
            tags={['Podcast', 'Interview']}
            preview={
              <div className="flex items-center justify-center h-full bg-[#0c1220]">
                <div className="w-[100px] h-[150px] border-2 border-blue-400 rounded-lg flex flex-col overflow-hidden shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                  <div className="flex-1 bg-[#1a243a] border-b-2 border-black flex items-center justify-center text-xs text-slate-500 font-bold">HOST</div>
                  <div className="flex-1 bg-[#141b2f] flex items-center justify-center text-xs text-slate-500 font-bold">GUEST</div>
                </div>
              </div>
            }
          />
          <TemplateCard 
            title="News Desk (PIP)" 
            desc="Main speaker full screen with a secondary screen over the shoulder."
            tags={['News', 'Reaction']}
            preview={
              <div className="flex items-center justify-center h-full bg-[#0c1220]">
                <div className="w-[100px] h-[150px] border-2 border-slate-600 rounded-lg bg-[#1a243a] relative overflow-hidden shadow-lg">
                  <div className="absolute top-2 right-2 w-[40px] h-[60px] bg-[#0c1220] border border-white/20 rounded shadow-md flex items-center justify-center text-[8px] text-slate-500 font-bold">PIP</div>
                </div>
              </div>
            }
          />
          <TemplateCard 
            title="Three Speaker Grid" 
            desc="One large speaker on top, two smaller speakers below."
            tags={['Panel', 'Group']}
            preview={
              <div className="flex items-center justify-center h-full bg-[#0c1220]">
                <div className="w-[100px] h-[150px] border-2 border-slate-600 rounded-lg flex flex-col overflow-hidden shadow-lg">
                  <div className="h-[50%] bg-[#1a243a] border-b-2 border-black flex items-center justify-center text-[10px] text-slate-500 font-bold">SPK 1</div>
                  <div className="h-[50%] flex">
                    <div className="flex-1 bg-[#141b2f] border-r-2 border-black flex items-center justify-center text-[10px] text-slate-500 font-bold">SPK 2</div>
                    <div className="flex-1 bg-[#0c1220] flex items-center justify-center text-[10px] text-slate-500 font-bold">SPK 3</div>
                  </div>
                </div>
              </div>
            }
          />
        </div>
      )}

    </div>
  );
}

function TemplateCard({ title, desc, tags, preview }: { title: string, desc: string, tags: string[], preview: React.ReactNode }) {
  return (
    <div className="bg-[#141b2f] border border-white/5 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group shadow-sm hover:shadow-[0_8px_30px_-5px_#2563eb20] flex flex-col">
      {/* Visual Preview Area */}
      <div className="h-[200px] w-full border-b border-white/5 overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMGgyMHYyMEgwem0xIDE5aDE4VjFIMXoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMSkiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==')] z-0"></div>
        <div className="relative z-10 w-full h-full">
          {preview}
        </div>
        
        {/* Hover Action */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity z-20 flex items-center justify-center backdrop-blur-[2px]">
          <button className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all">Select Template</button>
        </div>
      </div>
      
      {/* Template Info */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-white font-bold text-base">{title}</h3>
          <button className="text-slate-500 hover:text-white transition-colors"><MoreHorizontal size={16} /></button>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
        
        <div className="flex items-center gap-2 mt-auto pt-2">
          {tags.map((tag, i) => (
            <span key={i} className="bg-white/5 border border-white/10 text-slate-300 text-[11px] font-medium px-2 py-1 rounded-md">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function IntegrationsView() {
  return (
    <div className="w-full max-w-5xl mx-auto py-6 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Social Integrations</h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Connect your accounts to enable one-click auto-publishing and scheduling directly from the Decouple editor.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <IntegrationCard 
          name="YouTube"
          desc="Auto-publish Shorts and full-length videos."
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M2.5 7.1C2.5 7.1 2.3 5.4 3 4.6 3.8 3.8 4.7 3.8 5.1 3.8 8.1 3.6 12 3.6 12 3.6s3.9 0 6.9.2c.4 0 1.3 0 2.1.8.7.8.5 2.5.5 2.5s.2 2 .2 4.1v1.5c0 2.1-.2 4.1-.2 4.1s-.2 1.7-.9 2.5c-.8.8-1.8.8-2.3.9-3.3.3-7.2.3-7.2.3s-3.9 0-6.9-.2c-.4 0-1.3 0-2.1-.8-.7-.8-.5-2.5-.5-2.5s-.2-2-.2-4.1v-1.5c0-2.1.2-4.1.2-4.1z"/><path d="M9.8 15l6.3-3.6-6.3-3.6v7.2z"/></svg>}
          bgColor="bg-red-600"
          status="connected"
          accountName="samay_edits"
        />
        <IntegrationCard 
          name="Instagram"
          desc="Publish directly to Reels and Stories."
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>}
          bgColor="bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600"
          status="disconnected"
        />
        <IntegrationCard 
          name="TikTok"
          desc="Seamlessly upload your viral clips."
          icon={
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 15.68a6.34 6.34 0 0 0 6.27 6.36 6.33 6.33 0 0 0 6.27-6.36v-6.3a8.16 8.16 0 0 0 4.67 1.48V7.41a4.84 4.84 0 0 1-2.62-.72z" fill="white"/>
            </svg>
          }
          bgColor="bg-black"
          status="connected"
          accountName="@samay_viral"
        />
        <IntegrationCard 
          name="X (Twitter)"
          desc="Post video snippets with threaded context."
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>}
          bgColor="bg-black border border-white/20"
          status="disconnected"
        />
        <IntegrationCard 
          name="LinkedIn"
          desc="Share professional highlights to your network."
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>}
          bgColor="bg-[#0077b5]"
          status="disconnected"
        />
      </div>
    </div>
  );
}

function IntegrationCard({ name, desc, icon, bgColor, status, accountName }: { name: string, desc: string, icon: React.ReactNode, bgColor: string, status: 'connected' | 'disconnected', accountName?: string }) {
  const isConnected = status === 'connected';

  return (
    <div className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${isConnected ? 'bg-[#12192b] border-blue-500/30 shadow-[0_0_20px_#2563eb10]' : 'bg-[#0c1220] border-white/5 hover:border-white/10'}`}>
      <div className="flex items-center gap-4">
        {/* Logo Box */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${bgColor}`}>
          {icon}
        </div>
        
        {/* Info */}
        <div>
          <h3 className="text-white font-bold text-base flex items-center gap-2">
            {name}
            {isConnected && <CheckCircle2 size={14} className="text-blue-400" />}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
        </div>
      </div>

      {/* Action Area */}
      <div>
        {isConnected ? (
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs font-semibold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">{accountName}</span>
            <button className="text-[10px] text-slate-500 hover:text-red-400 font-medium transition-colors">Disconnect</button>
          </div>
        ) : (
          <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-4 py-2 rounded-lg text-xs font-bold transition-all hover:scale-105 active:scale-95 shadow-sm">
            Connect
          </button>
        )}
      </div>
    </div>
  );
}

function BillingView() {
  return (
    <div className="w-full max-w-5xl mx-auto py-6 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="mb-8 border-b border-white/5 pb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Plan & Billing</h2>
        <p className="text-sm text-slate-400">Manage your subscription, credits usage, and billing history.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        
        {/* Current Plan & Usage */}
        <div className="lg:col-span-2 bg-[#141b2f] border border-white/5 rounded-2xl p-6 shadow-lg flex flex-col justify-between relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
          
          <div>
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div>
                <div className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-1">Current Plan</div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  Pro Tier <span className="bg-blue-600/20 text-blue-400 text-[10px] px-2 py-0.5 rounded border border-blue-500/20">Active</span>
                </h3>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">$49<span className="text-sm text-slate-500 font-medium">/mo</span></div>
                <div className="text-xs text-slate-500 mt-1">Renews on May 22, 2026</div>
              </div>
            </div>

            {/* Usage Bar */}
            <div className="relative z-10 bg-[#0c1220] border border-white/5 p-4 rounded-xl">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300 font-medium">Credits Usage</span>
                <span className="text-white font-bold">2,450 <span className="text-slate-500 font-normal">/ 3,000</span></span>
              </div>
              <div className="w-full h-2.5 bg-[#1a243a] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-600 to-amber-500 w-[81%] rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
              </div>
              <p className="text-[11px] text-slate-500 mt-3 flex items-center gap-1">
                <Zap size={12} className="text-amber-500" fill="currentColor"/> You have 550 credits remaining for this billing cycle.
              </p>
            </div>
          </div>
          
          <div className="flex gap-3 mt-6 relative z-10">
            <button className="bg-white text-black font-bold px-5 py-2.5 rounded-lg text-sm transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-lg">Manage Subscription</button>
            <button className="bg-[#1a243a] hover:bg-[#1f2b45] text-white border border-white/10 font-bold px-5 py-2.5 rounded-lg text-sm transition-colors">Buy Extra Credits</button>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-[#141b2f] border border-white/5 rounded-2xl p-6 shadow-lg flex flex-col">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Payment Method</div>
          
          <div className="flex-1 flex flex-col justify-center items-center text-center bg-[#0c1220] border border-white/5 rounded-xl p-4 mb-4">
            <div className="w-12 h-8 bg-gradient-to-br from-slate-700 to-slate-900 rounded border border-white/10 flex items-center justify-between px-2 mb-3 shadow-inner">
               <div className="flex gap-1"><span className="w-1.5 h-1.5 rounded-full bg-white/50"></span><span className="w-1.5 h-1.5 rounded-full bg-white/50"></span></div>
               <span className="text-[10px] text-white font-bold font-mono">VISA</span>
            </div>
            <div className="text-sm font-bold text-white tracking-widest mb-1">•••• •••• •••• 4242</div>
            <div className="text-[11px] text-slate-500">Expires 12/28</div>
          </div>
          
          <button className="w-full text-sm font-semibold text-slate-400 hover:text-white transition-colors py-2 border border-white/5 hover:border-white/10 rounded-lg">Update Method</button>
        </div>
      </div>

      {/* Available Plans */}
      <h3 className="text-lg font-bold text-white mb-4">Available Plans</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Free Plan */}
        <div className="bg-[#0c1220] border border-white/5 rounded-2xl p-6">
          <h4 className="text-lg font-bold text-white mb-1">Starter</h4>
          <div className="text-sm text-slate-400 mb-4">For individuals trying out.</div>
          <div className="text-3xl font-bold text-white mb-6">$0<span className="text-sm text-slate-500 font-medium">/mo</span></div>
          <ul className="flex flex-col gap-3 mb-8 text-sm text-slate-300">
            <li className="flex gap-2 items-start"><Check size={16} className="text-slate-500 shrink-0 mt-0.5"/> 120 Credits / month</li>
            <li className="flex gap-2 items-start"><Check size={16} className="text-slate-500 shrink-0 mt-0.5"/> 720p Export Quality</li>
            <li className="flex gap-2 items-start"><Check size={16} className="text-slate-500 shrink-0 mt-0.5"/> Decouple Watermark</li>
          </ul>
          <button className="w-full py-2.5 rounded-lg border border-white/10 text-slate-400 text-sm font-bold opacity-50 cursor-not-allowed">Downgrade</button>
        </div>

        {/* Pro Plan (Active) */}
        <div className="bg-gradient-to-b from-[#141b2f] to-[#0c1220] border border-blue-500 rounded-2xl p-6 relative shadow-[0_0_30px_rgba(59,130,246,0.15)] transform md:-translate-y-2">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Current Plan</div>
          <h4 className="text-lg font-bold text-blue-400 mb-1">Pro</h4>
          <div className="text-sm text-slate-400 mb-4">For content creators & editors.</div>
          <div className="text-3xl font-bold text-white mb-6">$49<span className="text-sm text-slate-500 font-medium">/mo</span></div>
          <ul className="flex flex-col gap-3 mb-8 text-sm text-white">
            <li className="flex gap-2 items-start"><Check size={16} className="text-blue-500 shrink-0 mt-0.5"/> 3,000 Credits / month</li>
            <li className="flex gap-2 items-start"><Check size={16} className="text-blue-500 shrink-0 mt-0.5"/> 4K Export Quality</li>
            <li className="flex gap-2 items-start"><Check size={16} className="text-blue-500 shrink-0 mt-0.5"/> No Watermark</li>
            <li className="flex gap-2 items-start"><Check size={16} className="text-blue-500 shrink-0 mt-0.5"/> Custom Brand Templates</li>
          </ul>
          <button className="w-full py-2.5 rounded-lg bg-white/5 text-slate-300 text-sm font-bold cursor-default flex items-center justify-center gap-2">
            <CheckCircle2 size={16} className="text-blue-400" /> Active
          </button>
        </div>

        {/* Enterprise Plan */}
        <div className="bg-[#0c1220] border border-white/5 rounded-2xl p-6">
          <h4 className="text-lg font-bold text-white mb-1">Enterprise</h4>
          <div className="text-sm text-slate-400 mb-4">For agencies & newsrooms.</div>
          <div className="text-3xl font-bold text-white mb-6">$199<span className="text-sm text-slate-500 font-medium">/mo</span></div>
          <ul className="flex flex-col gap-3 mb-8 text-sm text-slate-300">
            <li className="flex gap-2 items-start"><Check size={16} className="text-slate-500 shrink-0 mt-0.5"/> Unlimited Credits</li>
            <li className="flex gap-2 items-start"><Check size={16} className="text-slate-500 shrink-0 mt-0.5"/> Custom API Access</li>
            <li className="flex gap-2 items-start"><Check size={16} className="text-slate-500 shrink-0 mt-0.5"/> Dedicated Account Manager</li>
            <li className="flex gap-2 items-start"><Check size={16} className="text-slate-500 shrink-0 mt-0.5"/> Priority Rendering Queue</li>
          </ul>
          <button className="w-full py-2.5 rounded-lg bg-white text-black text-sm font-bold hover:bg-slate-200 transition-colors">Upgrade</button>
        </div>
      </div>

      {/* Billing History */}
      <h3 className="text-lg font-bold text-white mb-4">Billing History</h3>
      <div className="bg-[#141b2f] border border-white/5 rounded-2xl overflow-hidden shadow-lg">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0c1220] border-b border-white/5">
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Description</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm">
            <tr className="hover:bg-white/[0.02] transition-colors">
              <td className="px-6 py-4 text-slate-300">Apr 22, 2026</td>
              <td className="px-6 py-4 text-white font-medium">Pro Plan - Monthly</td>
              <td className="px-6 py-4 text-slate-300">$49.00</td>
              <td className="px-6 py-4 text-right">
                <button className="text-slate-500 hover:text-blue-400 transition-colors"><Download size={16} /></button>
              </td>
            </tr>
            <tr className="hover:bg-white/[0.02] transition-colors">
              <td className="px-6 py-4 text-slate-300">Mar 22, 2026</td>
              <td className="px-6 py-4 text-white font-medium">Pro Plan - Monthly</td>
              <td className="px-6 py-4 text-slate-300">$49.00</td>
              <td className="px-6 py-4 text-right">
                <button className="text-slate-500 hover:text-blue-400 transition-colors"><Download size={16} /></button>
              </td>
            </tr>
            <tr className="hover:bg-white/[0.02] transition-colors">
              <td className="px-6 py-4 text-slate-300">Feb 22, 2026</td>
              <td className="px-6 py-4 text-white font-medium">Pro Plan - Monthly</td>
              <td className="px-6 py-4 text-slate-300">$49.00</td>
              <td className="px-6 py-4 text-right">
                <button className="text-slate-500 hover:text-blue-400 transition-colors"><Download size={16} /></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}
