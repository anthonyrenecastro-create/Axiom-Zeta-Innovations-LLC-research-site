/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - Dedicated Research Program Views
*/

import React from 'react';
import { ResearchProgramData } from '../types';
import { HarmoniumLayerDiagram, HarmoniumSensingGrid } from './HarmoniumInteractive';
import { USTPlasmaVisualization, USTValidationDashboard } from './USTPropulsionInteractive';
import { Layers, Dna, Zap, AlertTriangle, ShieldCheck, CheckCircle2, Lock, ArrowRight, BookOpen, Users, Compass, ExternalLink } from 'lucide-react';

interface ProgramViewProps {
  program: ResearchProgramData;
  onNavigateTab: (tabId: string) => void;
}

// ==========================================
// 1. HARMONIUM PROGRAM PAGE
// ==========================================
export const HarmoniumProgramView: React.FC<ProgramViewProps> = ({ program, onNavigateTab }) => {
  return (
    <div className="space-y-16">
      {/* Hero Header */}
      <div className="space-y-4 max-w-4xl">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-silver-muted">
          <span className="text-cyan-electric">{program.code}</span>
          <span aria-hidden="true">·</span>
          <span>{program.discipline}</span>
          <span aria-hidden="true">·</span>
          <span className="text-amber-400">Proposed Research Framework</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-display font-semibold text-soft-white leading-tight">
          {program.title}
        </h1>

        <p className="text-lg md:text-xl text-silver-metallic font-light leading-relaxed">
          "{program.subtitle}"
        </p>
      </div>

      {/* Program Hero Image & Status Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-graphite-card border border-graphite-border rounded-xl p-6 md:p-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-mono text-cyan-electric uppercase tracking-wider">
            Architecture Specification
          </div>
          <h2 className="text-2xl font-display font-semibold text-soft-white">
            SetSilk Bio-C Gradient Composite Matrix
          </h2>
          <p className="text-xs md:text-sm text-silver-metallic leading-relaxed">
            {program.description}
          </p>

          <div className="p-3 bg-midnight rounded-lg border border-graphite-border text-xs font-mono text-silver-muted space-y-1">
            <div><strong className="text-cyan-electric">Target Prototype:</strong> {program.targetSpec}</div>
            <div><strong className="text-silver-metallic">Disclosure Model:</strong> {program.disclosurePolicy}</div>
          </div>

          <div className="p-3 bg-midnight/60 rounded border border-amber-500/30 text-xs text-silver-muted flex items-start gap-2">
            <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Scientific Notice:</strong> Harmonium is a proposed research program under active theoretical modeling and coupon design. Axiom Zeta does not claim integrated multi-layer Harmonium materials have been fully fabricated or experimentally validated beyond preliminary constituent tests.
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 relative rounded-lg overflow-hidden border border-graphite-border shadow-2xl">
          <img
            src={program.image}
            alt="Harmonium SetSilk Bio-C smart material prototype coupon"
            className="w-full h-72 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-2 left-2 right-2 p-2 bg-midnight/85 backdrop-blur-sm rounded border border-graphite-border text-[10px] font-mono text-silver-muted flex justify-between">
            <span>SPECIMEN #04: SETSILK BIO-C</span>
            <span className="text-cyan-electric">PROPOSED ARCHITECTURE</span>
          </div>
        </div>
      </div>

      {/* Interactive Demonstration 1: Layer Diagram */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="text-cyan-electric" size={20} />
          <h3 className="text-xl font-display font-semibold text-soft-white">
            01. Interactive Layered-Material Architecture
          </h3>
        </div>
        <p className="text-xs text-silver-muted max-w-2xl">
          Explore the tripartite mechanical gradient of SetSilk Bio-C: each zone fulfills discrete mechanical, sensory, and protective roles.
        </p>
        <HarmoniumLayerDiagram />
      </div>

      {/* Interactive Demonstration 2: 8x8 Sensing Grid */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Zap className="text-cyan-electric" size={20} />
          <h3 className="text-xl font-display font-semibold text-soft-white">
            02. Simulated 8 × 8 Nodal Sensing Patch
          </h3>
        </div>
        <p className="text-xs text-silver-muted max-w-2xl">
          Interact with simulated multi-point contact pressure across the proposed 10 cm × 10 cm sensing surface.
        </p>
        <HarmoniumSensingGrid />
      </div>

      {/* Proposed Testing Program */}
      <div className="p-6 md:p-8 bg-graphite-card border border-graphite-border rounded-xl space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-graphite-border">
          <ShieldCheck className="text-cyan-electric" size={20} />
          <h3 className="text-xl font-display font-semibold text-soft-white">
            Proposed Experimental Characterization Program
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {program.testingProgram?.map((test, idx) => (
            <div key={idx} className="p-4 bg-midnight rounded-lg border border-graphite-border space-y-1">
              <span className="text-[10px] font-mono text-cyan-electric uppercase">Protocol {idx + 1}</span>
              <p className="text-xs text-silver-metallic leading-relaxed">{test}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Priorities & Collaboration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 bg-graphite-card border border-graphite-border rounded-xl space-y-4">
          <div className="flex items-center gap-2 text-cyan-electric">
            <Compass size={18} />
            <h4 className="text-base font-display font-semibold text-soft-white">Immediate Research Priorities</h4>
          </div>
          <ul className="space-y-2 text-xs text-silver-muted">
            {program.keyPriorities.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-cyan-electric font-mono">0{idx + 1}.</span>
                <span className="text-silver-metallic">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 bg-graphite-card border border-graphite-border rounded-xl space-y-4">
          <div className="flex items-center gap-2 text-violet-accent">
            <Users size={18} />
            <h4 className="text-base font-display font-semibold text-soft-white">Collaboration Profiles</h4>
          </div>
          <p className="text-xs text-silver-muted">
            We actively invite researchers in these domains to participate in simulation modeling, coupon synthesis, and physical testing:
          </p>
          <ul className="space-y-1.5 text-xs text-silver-metallic">
            {program.collaboratorProfiles.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="text-violet-accent">▪</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <button
              onClick={() => onNavigateTab('collaborate')}
              className="px-4 py-2 bg-cyan-electric text-midnight font-display font-semibold text-xs rounded-lg hover:bg-cyan-electric/90 transition-all flex items-center gap-1.5"
            >
              <span>Submit Collaboration Proposal</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. SYNAPTIGEL PROGRAM PAGE
// ==========================================
export const SynaptiGelProgramView: React.FC<ProgramViewProps> = ({ program, onNavigateTab }) => {
  return (
    <div className="space-y-16">
      {/* Hero Header */}
      <div className="space-y-4 max-w-4xl">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-silver-muted">
          <span className="text-violet-accent">{program.code}</span>
          <span aria-hidden="true">·</span>
          <span>{program.discipline}</span>
          <span aria-hidden="true">·</span>
          <span className="text-cyan-electric">Preliminary Research Profile</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-display font-semibold text-soft-white leading-tight">
          {program.title}
        </h1>

        <p className="text-lg md:text-xl text-silver-metallic font-light leading-relaxed">
          "{program.subtitle}"
        </p>
      </div>

      {/* Program Profile Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-graphite-card border border-graphite-border rounded-xl p-6 md:p-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-mono text-violet-accent uppercase tracking-wider">
            Technical Documentation Intake
          </div>
          <h2 className="text-2xl font-display font-semibold text-soft-white">
            Bio-Inspired Polymeric Networks
          </h2>
          <p className="text-xs md:text-sm text-silver-metallic leading-relaxed">
            {program.description}
          </p>

          <div className="p-3.5 bg-midnight rounded-lg border border-graphite-border text-xs font-mono text-silver-muted space-y-1">
            <div><strong className="text-violet-accent">Reference Matrix:</strong> {program.referenceArchitecture}</div>
            <div><strong className="text-silver-metallic">Intake Status:</strong> Full technical whitepaper under peer formatting</div>
          </div>

          <div className="p-3.5 bg-midnight/80 rounded border border-graphite-border text-xs text-silver-muted flex items-start gap-2">
            <ShieldCheck size={16} className="text-cyan-electric shrink-0 mt-0.5" />
            <span>
              <strong>Scientific Boundaries:</strong> The SynaptiGel program investigates fundamental polymer mechanics and ion transport. Axiom Zeta does not make unverified pharmacological, medical, clinical, or therapeutic claims.
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 relative rounded-lg overflow-hidden border border-graphite-border shadow-2xl">
          <img
            src={program.image}
            alt="SynaptiGel bio-inspired polymeric hydrogel specimen in test cell"
            className="w-full h-72 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-2 left-2 right-2 p-2 bg-midnight/85 backdrop-blur-sm rounded border border-graphite-border text-[10px] font-mono text-silver-muted flex justify-between">
            <span>SPECIMEN: IONOTRONIC NETWORK</span>
            <span className="text-violet-accent">PRELIMINARY PROFILE</span>
          </div>
        </div>
      </div>

      {/* Research Questions & Validation Framework */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 bg-graphite-card border border-graphite-border rounded-xl space-y-4">
          <div className="flex items-center gap-2 text-violet-accent">
            <Compass size={18} />
            <h3 className="text-base font-display font-semibold text-soft-white">Formal Research Inquiries</h3>
          </div>
          <p className="text-xs text-silver-muted leading-relaxed">
            Key theoretical and material questions under active formulation:
          </p>
          <ul className="space-y-2 text-xs text-silver-metallic">
            <li className="flex items-start gap-2">
              <span className="text-violet-accent font-mono">Q1:</span>
              <span>How does localized shear stress modulate ionic conductivity across cross-linked hydrogel networks?</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-accent font-mono">Q2:</span>
              <span>Can ionotronic polarization kinetics match biological action potential timeframes (1–10 ms)?</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-accent font-mono">Q3:</span>
              <span>What degradation mechanisms dominate during continuous electromechanical cycling in saline media?</span>
            </li>
          </ul>
        </div>

        <div className="p-6 bg-graphite-card border border-graphite-border rounded-xl space-y-4">
          <div className="flex items-center gap-2 text-cyan-electric">
            <ShieldCheck size={18} />
            <h3 className="text-base font-display font-semibold text-soft-white">Proposed Validation Framework</h3>
          </div>
          <p className="text-xs text-silver-muted leading-relaxed">
            Target empirical benchmarks established for incoming academic partners:
          </p>
          <ul className="space-y-2 text-xs text-silver-metallic">
            <li className="flex items-start gap-2">
              <span className="text-cyan-electric font-mono">01.</span>
              <span>Electrochemical Impedance Spectroscopy (EIS) from 0.1 Hz to 100 kHz</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-electric font-mono">02.</span>
              <span>Parallel-plate dynamic mechanical analysis (DMA) for storage modulus G' and loss modulus G''</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-electric font-mono">03.</span>
              <span>Standardized in vitro baseline cytotoxicity screening (ISO 10993-5 compliant protocol)</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Document & Publication Placeholders */}
      <div className="p-6 md:p-8 bg-graphite-card border border-graphite-border rounded-xl space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-graphite-border">
          <div>
            <span className="text-xs font-mono text-cyan-electric uppercase tracking-wider">Publications & Whitepapers</span>
            <h3 className="text-lg font-display font-semibold text-soft-white">Technical Documentation Intake Status</h3>
          </div>
          <span className="text-xs font-mono text-silver-muted px-2.5 py-1 bg-midnight rounded border border-graphite-border">
            Status: Intake & Peer Review
          </span>
        </div>

        <div className="space-y-3">
          <div className="p-4 bg-midnight rounded-lg border border-graphite-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-mono text-violet-accent">Rev 0.3 · Preliminary Whitepaper</span>
              <h4 className="text-sm font-semibold text-soft-white font-display mt-0.5">
                SynaptiGel Research Scope and Preliminary Materials Framework
              </h4>
              <p className="text-xs text-silver-muted mt-1">Anthony Rene Castro · Released 2024-10-18</p>
            </div>
            <button
              onClick={() => onNavigateTab('publications')}
              className="px-3.5 py-2 text-xs font-mono rounded bg-graphite-surface hover:bg-graphite-highlight border border-graphite-border text-soft-white transition-all flex items-center gap-1.5 shrink-0"
            >
              <BookOpen size={13} className="text-cyan-electric" />
              <span>View in Library</span>
            </button>
          </div>

          <div className="p-4 bg-midnight/50 rounded-lg border border-dashed border-graphite-border text-xs text-silver-muted flex items-center justify-between">
            <span>SynaptiGel Full Monograph: Experimental Rheology & Synthesis Protocol</span>
            <span className="font-mono text-cyan-electric">Document in Intake</span>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={() => onNavigateTab('collaborate')}
            className="px-4 py-2 bg-violet-accent text-white font-display font-semibold text-xs rounded-lg hover:bg-violet-accent/90 transition-all flex items-center gap-1.5"
          >
            <span>Collaborate on SynaptiGel Research</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. UST–MMURM PROPULSION PROGRAM PAGE
// ==========================================
export const USTProgramView: React.FC<ProgramViewProps> = ({ program, onNavigateTab }) => {
  return (
    <div className="space-y-16">
      {/* Hero Header */}
      <div className="space-y-4 max-w-4xl">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-silver-muted">
          <span className="text-cyan-electric">{program.code}</span>
          <span aria-hidden="true">·</span>
          <span>{program.discipline}</span>
          <span aria-hidden="true">·</span>
          <span className="text-emerald-400">Phase 1 Open Foundation</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-display font-semibold text-soft-white leading-tight">
          {program.title}
        </h1>

        <p className="text-lg md:text-xl text-silver-metallic font-light leading-relaxed">
          "{program.subtitle}"
        </p>
      </div>

      {/* Program Description & Guardrails Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-graphite-card border border-graphite-border rounded-xl p-6 md:p-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-mono text-cyan-electric uppercase tracking-wider">
            Experimental Electric Propulsion Framework
          </div>
          <h2 className="text-2xl font-display font-semibold text-soft-white">
            Resonant RF Argon Plasma Confinement & Acceleration
          </h2>
          <p className="text-xs md:text-sm text-silver-metallic leading-relaxed">
            {program.description}
          </p>

          <div className="p-3 bg-midnight rounded-lg border border-graphite-border text-xs font-mono text-silver-muted space-y-1">
            <div><strong className="text-cyan-electric">Baseline Hardware:</strong> RF inductively coupled plasma source (13.56 MHz) with expanding magnetic nozzle.</div>
            <div><strong className="text-silver-metallic">Theoretical Core:</strong> Interplayed Field Theory (IFT) candidate modeling & Waveform Bridging (WFB).</div>
          </div>

          <div className="p-3 bg-midnight/70 rounded border border-rose-500/30 text-xs text-silver-muted flex items-start gap-2">
            <AlertTriangle size={16} className="text-rose-400 shrink-0 mt-0.5" />
            <span>
              <strong>Scientific Guardrails:</strong> UST–MMURM investigates classical electromagnetic plasma physics and momentum coupling. Axiom Zeta does not claim reactionless thrust, vacuum-energy extraction, or net-energy production. All apparent thrust signals must be verified against rigorous tare accounting.
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 relative rounded-lg overflow-hidden border border-graphite-border shadow-2xl">
          <img
            src={program.image}
            alt="UST-MMURM resonant plasma thruster experimental vacuum test setup"
            className="w-full h-72 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-2 left-2 right-2 p-2 bg-midnight/85 backdrop-blur-sm rounded border border-graphite-border text-[10px] font-mono text-silver-muted flex justify-between">
            <span>UST TEST BENCH: RF DISCHARGE</span>
            <span className="text-cyan-electric">VACUUM CHAMBER RUN</span>
          </div>
        </div>
      </div>

      {/* Interactive Demonstration: Plasma Thruster */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Zap className="text-cyan-electric" size={20} />
          <h3 className="text-xl font-display font-semibold text-soft-white">
            Interactive Resonant Plasma Thruster Demonstration
          </h3>
        </div>
        <p className="text-xs text-silver-muted max-w-2xl">
          Adjust RF input power, magnetic field confinement, and argon propellant flow to observe simulated qualitative shifts in nozzle divergence and electron temperature.
        </p>
        <USTPlasmaVisualization />
      </div>

      {/* Four-Phase Development Roadmap */}
      <div className="p-6 md:p-8 bg-graphite-card border border-graphite-border rounded-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-graphite-border">
          <div>
            <span className="text-xs font-mono text-cyan-electric uppercase tracking-wider">Development Phases</span>
            <h3 className="text-xl font-display font-semibold text-soft-white">
              Four-Phase Strategic Architecture
            </h3>
          </div>
          <span className="text-xs font-mono text-silver-muted">
            Phase 1 Open Access · Phases 2–4 Proprietary
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {program.phases?.map((phase) => (
            <div
              key={phase.id}
              className={`p-4 rounded-xl border flex flex-col justify-between ${
                phase.isPublic
                  ? 'bg-midnight border-cyan-electric/40'
                  : 'bg-graphite-surface/60 border-graphite-border'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className={phase.isPublic ? 'text-cyan-electric font-semibold' : 'text-silver-muted'}>
                    PHASE 0{phase.id}
                  </span>
                  <span className={`flex items-center gap-1 text-[10px] ${phase.isPublic ? 'text-emerald-400' : 'text-silver-muted'}`}>
                    {phase.isPublic ? <CheckCircle2 size={11} /> : <Lock size={11} />}
                    <span>{phase.accessLevel}</span>
                  </span>
                </div>
                <h4 className="text-sm font-display font-semibold text-soft-white">{phase.name}</h4>
                <p className="text-xs text-silver-muted leading-relaxed">{phase.description}</p>
              </div>

              <div className="pt-4 mt-3 border-t border-graphite-border/60 text-[11px] font-mono">
                {phase.isPublic ? (
                  <span className="text-cyan-electric">Open Publication Approved</span>
                ) : (
                  <span className="text-silver-muted">Restricted Engineering Tier</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scientific Validation Dashboard */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-cyan-electric" size={20} />
          <h3 className="text-xl font-display font-semibold text-soft-white">
            Scientific Validation Area & Empirical Accountability
          </h3>
        </div>
        <p className="text-xs text-silver-muted max-w-2xl">
          Complete accounting of thermodynamic constraints, energy and momentum conservation audits, and data provenance.
        </p>
        <USTValidationDashboard />
      </div>

      {/* Collaboration Call */}
      <div className="p-6 bg-graphite-card border border-graphite-border rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <h4 className="text-base font-display font-semibold text-soft-white">
            Call for Independent Vacuum Test Facilities & Plasma Physicists
          </h4>
          <p className="text-xs text-silver-muted max-w-xl">
            Axiom Zeta seeks university electric propulsion laboratories equipped with high-vacuum chambers and torsion balances to execute the Phase 1 independent replication protocol.
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('collaborate')}
          className="px-5 py-2.5 bg-cyan-electric text-midnight font-display font-semibold text-xs rounded-lg hover:bg-cyan-electric/90 transition-all flex items-center gap-2 shrink-0"
        >
          <span>Participate as Test Laboratory</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};
