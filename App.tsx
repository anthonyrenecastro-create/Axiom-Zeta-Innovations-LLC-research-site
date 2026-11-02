/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - Open Research Platform
 * Founder & Research Director: Anthony Rene Castro
*/

import React, { useState, useEffect } from 'react';
import { 
  ORGANIZATION_INFO, 
  RESEARCH_PROGRAMS, 
  INITIAL_ROADMAP, 
  INITIAL_PUBLICATIONS 
} from './data/researchData';
import { ResearchProgramData, ResearchMilestone, PublicationItem, MilestoneStatus } from './types';
import { HeroScene } from './components/HeroScene';
import { HarmoniumProgramView, SynaptiGelProgramView, USTProgramView } from './components/ProgramViews';
import { PublicationsView } from './components/PublicationsView';
import { RoadmapView } from './components/RoadmapView';
import { CollaborateView } from './components/CollaborateView';
import { AboutView } from './components/AboutView';
import { AdminDrawer } from './components/AdminDrawer';
import { 
  ArrowRight, 
  Github, 
  ExternalLink, 
  Layers, 
  Dna, 
  Zap, 
  BookOpen, 
  Compass, 
  Sliders, 
  ChevronRight, 
  Menu, 
  X, 
  ShieldCheck, 
  FileText, 
  CheckCircle2,
  Atom,
  Sparkles
} from 'lucide-react';

export const App: React.FC = () => {
  // Navigation State with URL Hash Sync
  const [activeTab, setActiveTab] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [adminOpen, setAdminOpen] = useState<boolean>(false);

  // Dynamic Content State (Allows real-time customization without rebuilding)
  const [programs, setPrograms] = useState<Record<string, ResearchProgramData>>(RESEARCH_PROGRAMS);
  const [milestones, setMilestones] = useState<ResearchMilestone[]>(INITIAL_ROADMAP);
  const [publications, setPublications] = useState<PublicationItem[]>(INITIAL_PUBLICATIONS);

  // Handle Hash-Based Routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash && ['home', 'programs', 'harmonium', 'synaptigel', 'propulsion', 'publications', 'roadmap', 'collaborate', 'about'].includes(hash)) {
        setActiveTab(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (tabId: string) => {
    setActiveTab(tabId);
    window.location.hash = tabId;
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProgram = (id: string, updated: Partial<ResearchProgramData>) => {
    setPrograms((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...updated }
    }));
  };

  const handleUpdatePublication = (id: string, updated: Partial<PublicationItem>) => {
    setPublications((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
  };

  const handleUpdateMilestoneStatus = (id: string, newStatus: MilestoneStatus) => {
    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: newStatus } : m))
    );
  };

  return (
    <div className="min-h-screen bg-midnight text-soft-white font-sans selection:bg-cyan-electric selection:text-midnight flex flex-col">
      {/* ============================================================== */}
      {/* TOP BAR CONTRACT: Zone 1 (Wordmark) - Zone 2 (Links) - Zone 3 (CTA) */}
      {/* ============================================================== */}
      <header className="sticky top-0 z-40 bg-midnight/90 backdrop-blur-md border-b border-graphite-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 text-left text-base font-display font-bold tracking-tight text-soft-white hover:text-cyan-electric transition-colors whitespace-nowrap shrink-0 group"
          >
            <span className="w-7 h-7 rounded bg-graphite-surface border border-cyan-electric/40 flex items-center justify-center text-cyan-electric text-xs font-mono group-hover:border-cyan-electric">
              ΑΖ
            </span>
            <span>AXIOM ZETA INNOVATIONS</span>
          </button>

          {/* Zone 2: Navigation Links (Single-line, unboxed text) */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-mono uppercase tracking-wider text-silver-muted">
            <button
              onClick={() => navigateTo('home')}
              className={`hover:text-soft-white transition-colors whitespace-nowrap shrink-0 ${activeTab === 'home' ? 'text-cyan-electric font-semibold' : ''}`}
            >
              Overview
            </button>
            <button
              onClick={() => navigateTo('programs')}
              className={`hover:text-soft-white transition-colors whitespace-nowrap shrink-0 ${['programs', 'harmonium', 'synaptigel', 'propulsion'].includes(activeTab) ? 'text-cyan-electric font-semibold' : ''}`}
            >
              Research Programs
            </button>
            <button
              onClick={() => navigateTo('publications')}
              className={`hover:text-soft-white transition-colors whitespace-nowrap shrink-0 ${activeTab === 'publications' ? 'text-cyan-electric font-semibold' : ''}`}
            >
              Publications
            </button>
            <button
              onClick={() => navigateTo('roadmap')}
              className={`hover:text-soft-white transition-colors whitespace-nowrap shrink-0 ${activeTab === 'roadmap' ? 'text-cyan-electric font-semibold' : ''}`}
            >
              Roadmap
            </button>
            <button
              onClick={() => navigateTo('about')}
              className={`hover:text-soft-white transition-colors whitespace-nowrap shrink-0 ${activeTab === 'about' ? 'text-cyan-electric font-semibold' : ''}`}
            >
              About
            </button>
          </nav>

          {/* Zone 3: Primary Action & Quick Tools */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setAdminOpen(true)}
              className="p-2 text-silver-muted hover:text-cyan-electric bg-graphite-surface/60 hover:bg-graphite-surface rounded border border-graphite-border transition-colors hidden sm:block"
              title="Open Research Data & Admin Console"
            >
              <Sliders size={15} />
            </button>

            <button
              onClick={() => navigateTo('collaborate')}
              className="px-4 py-2 text-xs font-mono font-medium rounded-lg bg-cyan-electric text-midnight hover:bg-cyan-electric/90 transition-all whitespace-nowrap shrink-0 shadow-sm"
            >
              Join Research
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-silver-muted hover:text-soft-white rounded hover:bg-graphite-surface"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[65px] z-30 bg-midnight/95 backdrop-blur-lg border-b border-graphite-border p-6 flex flex-col gap-4 text-sm font-mono uppercase animate-fade-in">
          <button
            onClick={() => navigateTo('home')}
            className={`text-left py-2.5 border-b border-graphite-border ${activeTab === 'home' ? 'text-cyan-electric font-bold' : 'text-silver-muted'}`}
          >
            Overview
          </button>
          <div className="py-2 border-b border-graphite-border space-y-2">
            <span className="text-[11px] text-silver-muted/60 block">Research Programs</span>
            <button onClick={() => navigateTo('harmonium')} className="block text-left text-xs pl-2 text-silver-metallic hover:text-cyan-electric">
              → Harmonium Materials
            </button>
            <button onClick={() => navigateTo('synaptigel')} className="block text-left text-xs pl-2 text-silver-metallic hover:text-violet-accent">
              → SynaptiGel
            </button>
            <button onClick={() => navigateTo('propulsion')} className="block text-left text-xs pl-2 text-silver-metallic hover:text-cyan-electric">
              → UST–MMURM Propulsion
            </button>
          </div>
          <button
            onClick={() => navigateTo('publications')}
            className={`text-left py-2.5 border-b border-graphite-border ${activeTab === 'publications' ? 'text-cyan-electric font-bold' : 'text-silver-muted'}`}
          >
            Publications
          </button>
          <button
            onClick={() => navigateTo('roadmap')}
            className={`text-left py-2.5 border-b border-graphite-border ${activeTab === 'roadmap' ? 'text-cyan-electric font-bold' : 'text-silver-muted'}`}
          >
            Roadmap
          </button>
          <button
            onClick={() => navigateTo('about')}
            className={`text-left py-2.5 border-b border-graphite-border ${activeTab === 'about' ? 'text-cyan-electric font-bold' : 'text-silver-muted'}`}
          >
            About Axiom Zeta
          </button>
          <button
            onClick={() => navigateTo('collaborate')}
            className="text-left py-2.5 text-cyan-electric font-bold border-b border-graphite-border"
          >
            Collaborate / Join
          </button>
          <button
            onClick={() => { setAdminOpen(true); setMobileMenuOpen(false); }}
            className="text-left py-2.5 text-silver-muted hover:text-soft-white text-xs flex items-center gap-2"
          >
            <Sliders size={14} />
            <span>Open Admin Data Console</span>
          </button>
        </div>
      )}

      {/* ============================================================== */}
      {/* SECONDARY PROGRAM SUB-BAR (WHEN BROWSING RESEARCH DOMAINS) */}
      {/* ============================================================== */}
      {['programs', 'harmonium', 'synaptigel', 'propulsion'].includes(activeTab) && (
        <div className="bg-graphite border-b border-graphite-border px-6 py-2.5 text-xs font-mono">
          <div className="max-w-7xl mx-auto flex items-center gap-4 overflow-x-auto scrollbar-none">
            <span className="text-silver-muted uppercase mr-2 shrink-0">Programs:</span>
            <button
              onClick={() => navigateTo('programs')}
              className={`px-3 py-1 rounded transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'programs' ? 'bg-cyan-electric/15 text-cyan-electric font-semibold' : 'text-silver-muted hover:text-soft-white'
              }`}
            >
              Overview Hub
            </button>
            <button
              onClick={() => navigateTo('harmonium')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'harmonium' ? 'bg-cyan-electric/15 text-cyan-electric font-semibold' : 'text-silver-muted hover:text-soft-white'
              }`}
            >
              <Layers size={13} className="text-cyan-electric" />
              <span>Harmonium (SetSilk Bio-C)</span>
            </button>
            <button
              onClick={() => navigateTo('synaptigel')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'synaptigel' ? 'bg-violet-accent/15 text-violet-accent font-semibold' : 'text-silver-muted hover:text-soft-white'
              }`}
            >
              <Dna size={13} className="text-violet-accent" />
              <span>SynaptiGel</span>
            </button>
            <button
              onClick={() => navigateTo('propulsion')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'propulsion' ? 'bg-cyan-electric/15 text-cyan-electric font-semibold' : 'text-silver-muted hover:text-soft-white'
              }`}
            >
              <Zap size={13} className="text-cyan-electric" />
              <span>UST–MMURM Propulsion</span>
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MAIN CONTENT AREA */}
      {/* ============================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 md:py-14 space-y-20">
        
        {/* VIEW 1: HOME OVERVIEW */}
        {activeTab === 'home' && (
          <div className="space-y-20">
            {/* HERO SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-electric uppercase tracking-widest px-3 py-1 bg-cyan-electric/10 rounded-full border border-cyan-electric/30">
                  <span>OPEN RESEARCH INITIATIVE</span>
                  <span aria-hidden="true">·</span>
                  <span>EST. {ORGANIZATION_INFO.established}</span>
                </div>

                <h1 className="text-4xl md:text-6xl font-display font-semibold text-soft-white leading-[1.1] tracking-tight">
                  AXIOM ZETA INNOVATIONS
                </h1>

                <p className="text-lg md:text-xl text-silver-metallic font-light leading-relaxed max-w-2xl">
                  "{ORGANIZATION_INFO.heroTagline}"
                </p>

                {/* Primary CTAs & GitHub Link */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => navigateTo('programs')}
                    className="px-6 py-3 bg-cyan-electric text-midnight font-display font-semibold text-sm rounded-lg hover:bg-cyan-electric/90 transition-all flex items-center gap-2 shadow-lg"
                  >
                    <span>Explore Research</span>
                    <ArrowRight size={15} />
                  </button>

                  <button
                    onClick={() => navigateTo('collaborate')}
                    className="px-6 py-3 bg-graphite-surface hover:bg-graphite-highlight text-soft-white border border-graphite-border hover:border-cyan-electric/50 font-display font-medium text-sm rounded-lg transition-all"
                  >
                    Become a Collaborator
                  </button>

                  <a
                    href={ORGANIZATION_INFO.githubOrg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-mono text-silver-muted hover:text-cyan-electric transition-colors px-3 py-2"
                  >
                    <Github size={15} />
                    <span>View GitHub Organization</span>
                    <ExternalLink size={11} />
                  </a>
                </div>

                {/* Subtitle / Founding Trust Markers */}
                <div className="pt-4 border-t border-graphite-border/70 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-silver-muted">
                  <span>Founder: {ORGANIZATION_INFO.founder}</span>
                  <span aria-hidden="true">·</span>
                  <span>Model: Open Reference Architectures</span>
                  <span aria-hidden="true">·</span>
                  <span>Strict Conservation Accounting</span>
                </div>
              </div>

              {/* Hero Canvas / Triad Visual */}
              <div className="lg:col-span-5">
                <HeroScene onSelectDomain={(id) => navigateTo(id)} />
              </div>
            </div>

            {/* THREE FOUNDING RESEARCH PROGRAMS BENTO */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-graphite-border">
                <div>
                  <div className="text-xs font-mono uppercase text-cyan-electric tracking-wider">Scientific Portfolio</div>
                  <h2 className="text-2xl md:text-3xl font-display font-semibold text-soft-white mt-1">
                    Three Founding Research Programs
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo('programs')}
                  className="text-xs font-mono text-cyan-electric hover:underline flex items-center gap-1"
                >
                  <span>View Full Technical Hub</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Harmonium Card */}
                <div
                  onClick={() => navigateTo('harmonium')}
                  className="group cursor-pointer bg-graphite-card hover:bg-graphite-surface/90 border border-graphite-border hover:border-cyan-electric/50 rounded-xl overflow-hidden transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden border-b border-graphite-border">
                      <img
                        src={programs.harmonium.image}
                        alt="Harmonium SetSilk Bio-C smart material prototype coupon"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-midnight/80 backdrop-blur-sm text-[10px] font-mono text-cyan-electric border border-cyan-electric/30">
                        {programs.harmonium.code}
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-silver-muted">
                        <Layers size={13} className="text-cyan-electric" />
                        <span>{programs.harmonium.discipline}</span>
                      </div>
                      <h3 className="text-lg font-display font-semibold text-soft-white group-hover:text-cyan-electric transition-colors">
                        Harmonium Materials
                      </h3>
                      <p className="text-xs text-silver-metallic leading-relaxed">
                        {programs.harmonium.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 border-t border-graphite-border/60 flex items-center justify-between text-xs font-mono">
                    <span className="text-silver-muted">SetSilk Bio-C</span>
                    <span className="text-cyan-electric flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Explore <ArrowRight size={12} />
                    </span>
                  </div>
                </div>

                {/* SynaptiGel Card */}
                <div
                  onClick={() => navigateTo('synaptigel')}
                  className="group cursor-pointer bg-graphite-card hover:bg-graphite-surface/90 border border-graphite-border hover:border-violet-accent/50 rounded-xl overflow-hidden transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden border-b border-graphite-border">
                      <img
                        src={programs.synaptigel.image}
                        alt="SynaptiGel bio-inspired polymeric hydrogel specimen in test cell"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-midnight/80 backdrop-blur-sm text-[10px] font-mono text-violet-accent border border-violet-accent/30">
                        {programs.synaptigel.code}
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-silver-muted">
                        <Dna size={13} className="text-violet-accent" />
                        <span>{programs.synaptigel.discipline}</span>
                      </div>
                      <h3 className="text-lg font-display font-semibold text-soft-white group-hover:text-violet-accent transition-colors">
                        SynaptiGel
                      </h3>
                      <p className="text-xs text-silver-metallic leading-relaxed">
                        {programs.synaptigel.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 border-t border-graphite-border/60 flex items-center justify-between text-xs font-mono">
                    <span className="text-silver-muted">Preliminary Intake</span>
                    <span className="text-violet-accent flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Explore <ArrowRight size={12} />
                    </span>
                  </div>
                </div>

                {/* UST-MMURM Propulsion Card */}
                <div
                  onClick={() => navigateTo('propulsion')}
                  className="group cursor-pointer bg-graphite-card hover:bg-graphite-surface/90 border border-graphite-border hover:border-cyan-electric/50 rounded-xl overflow-hidden transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden border-b border-graphite-border">
                      <img
                        src={programs.propulsion.image}
                        alt="UST-MMURM resonant plasma thruster experimental vacuum test setup"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-midnight/80 backdrop-blur-sm text-[10px] font-mono text-cyan-electric border border-cyan-electric/30">
                        {programs.propulsion.code}
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-silver-muted">
                        <Zap size={13} className="text-cyan-electric" />
                        <span>{programs.propulsion.discipline}</span>
                      </div>
                      <h3 className="text-lg font-display font-semibold text-soft-white group-hover:text-cyan-electric transition-colors">
                        UST–MMURM Propulsion
                      </h3>
                      <p className="text-xs text-silver-metallic leading-relaxed">
                        {programs.propulsion.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 border-t border-graphite-border/60 flex items-center justify-between text-xs font-mono">
                    <span className="text-silver-muted">RF Argon Plasma</span>
                    <span className="text-cyan-electric flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Explore <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RESEARCH ROADMAP & PAPERS PREVIEW STRIP */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Latest Publications Preview */}
              <div className="lg:col-span-7 p-6 bg-graphite-card border border-graphite-border rounded-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-graphite-border">
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} className="text-cyan-electric" />
                    <h3 className="text-base font-display font-semibold text-soft-white">Open Research Publications</h3>
                  </div>
                  <button
                    onClick={() => navigateTo('publications')}
                    className="text-xs font-mono text-cyan-electric hover:underline"
                  >
                    View All ({publications.length})
                  </button>
                </div>

                <div className="space-y-3">
                  {publications.slice(0, 3).map((pub) => (
                    <div
                      key={pub.id}
                      onClick={() => navigateTo('publications')}
                      className="p-3.5 bg-midnight hover:bg-graphite-surface rounded-lg border border-graphite-border cursor-pointer transition-colors space-y-1"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-silver-muted">
                        <span className="text-cyan-electric">{pub.projectName}</span>
                        <span>{pub.date}</span>
                      </div>
                      <h4 className="text-xs font-semibold text-soft-white line-clamp-1">{pub.title}</h4>
                      <p className="text-[11px] text-silver-muted line-clamp-1">{pub.abstract}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Scientific Principles Callout */}
              <div className="lg:col-span-5 p-6 bg-graphite-card border border-graphite-border rounded-xl space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-graphite-border text-cyan-electric">
                  <ShieldCheck size={18} />
                  <h3 className="text-base font-display font-semibold text-soft-white">Axiom Zeta Science Standard</h3>
                </div>

                <p className="text-xs text-silver-metallic leading-relaxed">
                  We operate as an independent institute upholding rigorous scientific imagination balanced with strict empirical accountability:
                </p>

                <ul className="space-y-2.5 text-xs text-silver-muted">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-cyan-electric shrink-0 mt-0.5" />
                    <span>No unverified claims of reactionless thrust or over-unity energy.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-cyan-electric shrink-0 mt-0.5" />
                    <span>Simulation models published openly with conservation auditing suites.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-cyan-electric shrink-0 mt-0.5" />
                    <span>Explicit distinction between public baseline research and proprietary engineering.</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <button
                    onClick={() => navigateTo('collaborate')}
                    className="w-full py-2.5 bg-graphite-surface hover:bg-graphite-highlight text-soft-white text-xs font-mono rounded border border-graphite-border transition-colors text-center"
                  >
                    Review Collaboration Guidelines →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: RESEARCH PROGRAMS HUB */}
        {activeTab === 'programs' && (
          <div className="space-y-12">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-block text-xs font-mono text-cyan-electric uppercase tracking-widest px-3 py-1 bg-cyan-electric/10 rounded-full border border-cyan-electric/30">
                RESEARCH PORTFOLIO
              </div>
              <h1 className="text-3xl md:text-5xl font-display font-semibold text-soft-white">
                Core Scientific Research Programs
              </h1>
              <p className="text-sm md:text-base text-silver-metallic leading-relaxed">
                Axiom Zeta Innovations organizes its open research across three foundational domains: intelligent structural materials, bio-inspired polymeric interfaces, and resonant electromagnetic plasma propulsion.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Program 1 */}
              <div className="bg-graphite-card border border-graphite-border rounded-xl p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-cyan-electric">{programs.harmonium.code}</span>
                    <span className="text-silver-muted">Open Reference Model</span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-soft-white">Harmonium Materials</h3>
                  <p className="text-xs text-silver-metallic leading-relaxed">
                    {programs.harmonium.subtitle}
                  </p>
                  <div className="p-3 bg-midnight rounded border border-graphite-border text-xs font-mono text-silver-muted">
                    <span className="text-cyan-electric block mb-1">REFERENCE SPEC:</span>
                    <span>{programs.harmonium.targetSpec}</span>
                  </div>
                </div>

                <button
                  onClick={() => navigateTo('harmonium')}
                  className="w-full py-2.5 bg-cyan-electric text-midnight font-display font-semibold text-xs rounded-lg hover:bg-cyan-electric/90 transition-all flex items-center justify-center gap-2"
                >
                  <span>Launch Harmonium Deep Dive</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              {/* Program 2 */}
              <div className="bg-graphite-card border border-graphite-border rounded-xl p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-violet-accent">{programs.synaptigel.code}</span>
                    <span className="text-silver-muted">Preliminary Intake</span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-soft-white">SynaptiGel</h3>
                  <p className="text-xs text-silver-metallic leading-relaxed">
                    {programs.synaptigel.subtitle}
                  </p>
                  <div className="p-3 bg-midnight rounded border border-graphite-border text-xs font-mono text-silver-muted">
                    <span className="text-violet-accent block mb-1">INTAKE BOUNDARY:</span>
                    <span>Ionotronic transport without unsubstantiated medical claims.</span>
                  </div>
                </div>

                <button
                  onClick={() => navigateTo('synaptigel')}
                  className="w-full py-2.5 bg-violet-accent text-white font-display font-semibold text-xs rounded-lg hover:bg-violet-accent/90 transition-all flex items-center justify-center gap-2"
                >
                  <span>Explore SynaptiGel Profile</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              {/* Program 3 */}
              <div className="bg-graphite-card border border-graphite-border rounded-xl p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-cyan-electric">{programs.propulsion.code}</span>
                    <span className="text-emerald-400">Phase 1 Open</span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-soft-white">UST–MMURM Propulsion</h3>
                  <p className="text-xs text-silver-metallic leading-relaxed">
                    {programs.propulsion.subtitle}
                  </p>
                  <div className="p-3 bg-midnight rounded border border-graphite-border text-xs font-mono text-silver-muted">
                    <span className="text-cyan-electric block mb-1">CONSERVATION ENFORCED:</span>
                    <span>RF argon plasma discharge with zero tare tolerance.</span>
                  </div>
                </div>

                <button
                  onClick={() => navigateTo('propulsion')}
                  className="w-full py-2.5 bg-cyan-electric text-midnight font-display font-semibold text-xs rounded-lg hover:bg-cyan-electric/90 transition-all flex items-center justify-center gap-2"
                >
                  <span>Enter Propulsion Program</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: HARMONIUM DEDICATED PROGRAM */}
        {activeTab === 'harmonium' && (
          <HarmoniumProgramView program={programs.harmonium} onNavigateTab={navigateTo} />
        )}

        {/* VIEW 4: SYNAPTIGEL DEDICATED PROGRAM */}
        {activeTab === 'synaptigel' && (
          <SynaptiGelProgramView program={programs.synaptigel} onNavigateTab={navigateTo} />
        )}

        {/* VIEW 5: UST–MMURM PROPULSION DEDICATED PROGRAM */}
        {activeTab === 'propulsion' && (
          <USTProgramView program={programs.propulsion} onNavigateTab={navigateTo} />
        )}

        {/* VIEW 6: PUBLICATIONS LIBRARY */}
        {activeTab === 'publications' && (
          <div className="space-y-8">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-block text-xs font-mono text-cyan-electric uppercase tracking-widest px-3 py-1 bg-cyan-electric/10 rounded-full border border-cyan-electric/30">
                OPEN REPOSITORY
              </div>
              <h1 className="text-3xl md:text-5xl font-display font-semibold text-soft-white">
                Publications & Document Library
              </h1>
              <p className="text-sm md:text-base text-silver-metallic leading-relaxed">
                Access open-source technical monographs, simulation models, and validation benchmarks released under approved open research licenses.
              </p>
            </div>

            <PublicationsView publications={publications} onSelectProject={(id) => navigateTo(id)} />
          </div>
        )}

        {/* VIEW 7: RESEARCH ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="space-y-8">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-block text-xs font-mono text-cyan-electric uppercase tracking-widest px-3 py-1 bg-cyan-electric/10 rounded-full border border-cyan-electric/30">
                DEVELOPMENT PHASES
              </div>
              <h1 className="text-3xl md:text-5xl font-display font-semibold text-soft-white">
                Public Research Roadmap
              </h1>
              <p className="text-sm md:text-base text-silver-metallic leading-relaxed">
                Transparent milestones tracked across our seven stages of scientific maturity. Every milestone carries explicit validation notes and empirical criteria.
              </p>
            </div>

            <RoadmapView
              milestones={milestones}
              onUpdateMilestoneStatus={handleUpdateMilestoneStatus}
            />
          </div>
        )}

        {/* VIEW 8: COLLABORATION PORTAL */}
        {activeTab === 'collaborate' && (
          <CollaborateView />
        )}

        {/* VIEW 9: ABOUT AXIOM ZETA */}
        {activeTab === 'about' && (
          <AboutView />
        )}
      </main>

      {/* ============================================================== */}
      {/* PROFESSIONAL FOOTER */}
      {/* ============================================================== */}
      <footer className="mt-auto bg-midnight border-t border-graphite-border py-12 px-6 text-xs text-silver-muted">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-graphite-surface border border-cyan-electric/40 flex items-center justify-center text-cyan-electric text-xs font-mono">
                ΑΖ
              </span>
              <span className="font-display font-bold text-sm text-soft-white tracking-wide">
                AXIOM ZETA INNOVATIONS LLC
              </span>
            </div>
            <p className="text-xs text-silver-metallic font-light leading-relaxed">
              "Open Knowledge. Collaborative Science. Measurable Progress."
            </p>
            <p className="text-[11px] text-silver-muted/80 leading-relaxed">
              Research Director & Founder: Anthony Rene Castro.<br />
              Pursuing interdisciplinary breakthroughs in materials science, bio-inspired systems, and resonant electric propulsion.
            </p>
          </div>

          <div className="md:col-span-2 space-y-2">
            <span className="text-[11px] font-mono text-cyan-electric uppercase tracking-wider block">Programs</span>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => navigateTo('harmonium')} className="hover:text-soft-white">Harmonium Materials</button></li>
              <li><button onClick={() => navigateTo('synaptigel')} className="hover:text-soft-white">SynaptiGel</button></li>
              <li><button onClick={() => navigateTo('propulsion')} className="hover:text-soft-white">UST–MMURM Propulsion</button></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2">
            <span className="text-[11px] font-mono text-cyan-electric uppercase tracking-wider block">Open Research</span>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => navigateTo('publications')} className="hover:text-soft-white">Publications Library</button></li>
              <li><button onClick={() => navigateTo('roadmap')} className="hover:text-soft-white">Research Roadmap</button></li>
              <li><button onClick={() => navigateTo('collaborate')} className="hover:text-soft-white">Collaboration Intake</button></li>
              <li><button onClick={() => navigateTo('about')} className="hover:text-soft-white">IP & Disclosure Policy</button></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2">
            <span className="text-[11px] font-mono text-cyan-electric uppercase tracking-wider block">External Channels</span>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a href={ORGANIZATION_INFO.githubOrg} target="_blank" rel="noopener noreferrer" className="hover:text-soft-white flex items-center gap-1">
                  <span>GitHub Organization</span>
                  <ExternalLink size={10} />
                </a>
              </li>
              <li>
                <a href={ORGANIZATION_INFO.website} target="_blank" rel="noopener noreferrer" className="hover:text-soft-white flex items-center gap-1">
                  <span>axiomzetainnovations.com</span>
                  <ExternalLink size={10} />
                </a>
              </li>
              <li>
                <a href={`mailto:${ORGANIZATION_INFO.email}`} className="hover:text-soft-white">
                  Direct Desk: {ORGANIZATION_INFO.email}
                </a>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => setAdminOpen(true)}
                  className="text-[11px] font-mono text-cyan-electric/80 hover:text-cyan-electric flex items-center gap-1"
                >
                  <Sliders size={11} />
                  <span>Admin Data & Content Console</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-graphite-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <span>© {new Date().getFullYear()} Axiom Zeta Innovations LLC. Open research monographs released under CC BY-NC / MIT where marked.</span>
          <span className="font-mono text-silver-muted/80">Empirical Accountability · Independent Verification</span>
        </div>
      </footer>

      {/* ============================================================== */}
      {/* SITE ADMINISTRATION & DATA CONSOLE DRAWER */}
      {/* ============================================================== */}
      <AdminDrawer
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        programs={programs}
        milestones={milestones}
        publications={publications}
        onUpdateProgram={handleUpdateProgram}
        onUpdatePublication={handleUpdatePublication}
      />
    </div>
  );
};

export default App;
