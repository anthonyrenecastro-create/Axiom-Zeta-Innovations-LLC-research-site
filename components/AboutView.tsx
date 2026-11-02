/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - About Organization Profile
*/

import React from 'react';
import { ORGANIZATION_INFO } from '../data/researchData';
import { ShieldCheck, Compass, GitBranch, Scale, Lock, FileCode, CheckCircle2, User, Globe, Mail } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="space-y-16 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-block text-xs font-mono text-cyan-electric uppercase tracking-widest px-3 py-1 bg-cyan-electric/10 rounded-full border border-cyan-electric/30">
          ABOUT AXIOM ZETA INNOVATIONS
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-semibold text-soft-white">
          Empirical Accountability & Open Inquiry
        </h2>
        <p className="text-sm md:text-base text-silver-metallic max-w-2xl mx-auto leading-relaxed">
          {ORGANIZATION_INFO.name} is an independent research and technology-development organization pursuing interdisciplinary scientific programs across computational science, intelligent materials, bio-inspired systems, and advanced electric propulsion.
        </p>
      </div>

      {/* Leadership Profile */}
      <div className="p-6 md:p-8 bg-graphite-card border border-graphite-border rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex flex-col items-center text-center p-6 bg-midnight rounded-xl border border-graphite-border">
            <div className="w-24 h-24 rounded-full bg-graphite-surface border-2 border-cyan-electric/40 flex items-center justify-center text-cyan-electric mb-4 shadow-inner">
              <User size={40} />
            </div>
            <h3 className="text-xl font-display font-semibold text-soft-white">{ORGANIZATION_INFO.founder}</h3>
            <span className="text-xs font-mono text-cyan-electric mt-0.5">{ORGANIZATION_INFO.role}</span>
            <p className="text-xs text-silver-muted mt-2 font-mono">Axiom Zeta Innovations LLC</p>

            <div className="mt-4 pt-4 border-t border-graphite-border w-full flex flex-col gap-2 text-xs font-mono">
              <a
                href={`mailto:${ORGANIZATION_INFO.email}`}
                className="text-silver-metallic hover:text-cyan-electric flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mail size={13} />
                <span className="truncate">{ORGANIZATION_INFO.email}</span>
              </a>
              <a
                href={ORGANIZATION_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-silver-metallic hover:text-cyan-electric flex items-center justify-center gap-1.5 transition-colors"
              >
                <Globe size={13} />
                <span>axiomzetainnovations.com</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-8 space-y-4 text-xs md:text-sm text-silver-metallic leading-relaxed">
            <div className="text-xs font-mono text-silver-muted uppercase tracking-wider">Founding Rationale</div>
            <p>
              Founded by <strong>{ORGANIZATION_INFO.founder}</strong>, Axiom Zeta Innovations was established to explore foundational physics and multi-functional materials that frequently fall outside conventional commercial horizons or short-term venture cycles.
            </p>
            <p>
              Our operating model bridges rigorous analytical formalization with open, community-accessible computational benchmarks. We believe that ambitious engineering concepts demand visible unanswered questions, explicit boundary limits, and zero tolerance for pseudo-scientific claims.
            </p>
            <div className="p-3 bg-midnight rounded border border-graphite-border text-xs font-mono text-silver-muted flex items-start gap-2">
              <Scale size={14} className="text-cyan-electric shrink-0 mt-0.5" />
              <span>
                <strong>Independent Governance:</strong> Axiom Zeta Innovations LLC is a self-directed independent research initiative. We do not claim unverified university accreditations, government certifications, or institutional endorsements without independent documentary evidence.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Philosophy & Scientific Principles */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-graphite-border">
          <Compass className="text-cyan-electric" size={18} />
          <h3 className="text-xl font-display font-semibold text-soft-white">Core Research Principles</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 bg-graphite-card border border-graphite-border rounded-xl space-y-2">
            <span className="text-xs font-mono text-cyan-electric uppercase tracking-wider">Principle 01</span>
            <h4 className="text-base font-display font-semibold text-soft-white">Open Scientific Inquiry</h4>
            <p className="text-xs text-silver-muted leading-relaxed">
              Foundational equations, reference constitutive architectures, and numerical models must be publicly inspectable so that third-party investigators can test their validity.
            </p>
          </div>

          <div className="p-5 bg-graphite-card border border-graphite-border rounded-xl space-y-2">
            <span className="text-xs font-mono text-cyan-electric uppercase tracking-wider">Principle 02</span>
            <h4 className="text-base font-display font-semibold text-soft-white">Independent Replication</h4>
            <p className="text-xs text-silver-muted leading-relaxed">
              No scientific claim is considered established until an independent laboratory or peer investigator has reproduced the measurements under standardized protocols.
            </p>
          </div>

          <div className="p-5 bg-graphite-card border border-graphite-border rounded-xl space-y-2">
            <span className="text-xs font-mono text-cyan-electric uppercase tracking-wider">Principle 03</span>
            <h4 className="text-base font-display font-semibold text-soft-white">Empirical Accountability</h4>
            <p className="text-xs text-silver-muted leading-relaxed">
              Conservation of energy and linear momentum are absolute invariant constraints. Any anomalous signal is treated as an instrumentation artifact until proven otherwise.
            </p>
          </div>
        </div>
      </div>

      {/* Open Source & Intellectual Property Delineation */}
      <div className="p-6 md:p-8 bg-graphite-card border border-graphite-border rounded-xl space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-graphite-border">
          <Scale className="text-violet-accent" size={18} />
          <h3 className="text-xl font-display font-semibold text-soft-white">
            Intellectual Property & Disclosure Architecture
          </h3>
        </div>

        <p className="text-xs md:text-sm text-silver-metallic leading-relaxed">
          Axiom Zeta Innovations maintains a principled distinction between publicly disseminated scientific knowledge and proprietary engineering implementations:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 bg-midnight rounded-xl border border-cyan-electric/40 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-cyan-electric font-semibold flex items-center gap-1.5">
                <FileCode size={14} /> TIER I: OPEN RESEARCH
              </span>
              <span className="text-emerald-400">Public Release</span>
            </div>
            <ul className="space-y-2 text-xs text-silver-muted">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan-electric shrink-0 mt-0.5" />
                <span>Foundational mathematical formulations and conservation equations</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan-electric shrink-0 mt-0.5" />
                <span>Open-source Python / NumPy numerical simulation suites</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan-electric shrink-0 mt-0.5" />
                <span>Baseline reference architectures (SetSilk Bio-C, UST-MMURM Phase 1)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan-electric shrink-0 mt-0.5" />
                <span>Standardized laboratory replication protocols and diagnostic methodologies</span>
              </li>
            </ul>
          </div>

          <div className="p-5 bg-midnight rounded-xl border border-violet-accent/40 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-violet-accent font-semibold flex items-center gap-1.5">
                <Lock size={14} /> TIER II: PROPRIETARY ENGINEERING
              </span>
              <span className="text-silver-muted">Controlled Access</span>
            </div>
            <ul className="space-y-2 text-xs text-silver-muted">
              <li className="flex items-start gap-2">
                <Lock size={13} className="text-violet-accent shrink-0 mt-0.5" />
                <span>Proprietary chemical synthesis recipes and specific catalyst ratios</span>
              </li>
              <li className="flex items-start gap-2">
                <Lock size={13} className="text-violet-accent shrink-0 mt-0.5" />
                <span>Advanced resonant RF cavity geometries (UST-MMURM Phases 2–4)</span>
              </li>
              <li className="flex items-start gap-2">
                <Lock size={13} className="text-violet-accent shrink-0 mt-0.5" />
                <span>High-temperature magnetic nozzle coil winding specifications</span>
              </li>
              <li className="flex items-start gap-2">
                <Lock size={13} className="text-violet-accent shrink-0 mt-0.5" />
                <span>Commercial flight-candidate propulsion hardware and integration designs</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
