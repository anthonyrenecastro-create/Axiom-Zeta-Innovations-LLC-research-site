/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - Site Administration & Content Console
*/

import React, { useState } from 'react';
import { ResearchProgramData, ResearchMilestone, PublicationItem } from '../types';
import { Sliders, Download, Check, Save, Lock, Unlock, Database, Code, X, Shield, RefreshCw } from 'lucide-react';

interface AdminDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  programs: Record<string, ResearchProgramData>;
  milestones: ResearchMilestone[];
  publications: PublicationItem[];
  onUpdateProgram: (id: string, updated: Partial<ResearchProgramData>) => void;
  onUpdatePublication: (id: string, updated: Partial<PublicationItem>) => void;
}

export const AdminDrawer: React.FC<AdminDrawerProps> = ({
  isOpen,
  onClose,
  programs,
  milestones,
  publications,
  onUpdateProgram,
  onUpdatePublication,
}) => {
  const [activeTab, setActiveTab] = useState<'programs' | 'publications' | 'json'>('programs');
  const [selectedProgId, setSelectedProgId] = useState<string>('harmonium');
  const [exportNotice, setExportNotice] = useState(false);

  if (!isOpen) return null;

  const currentProg = programs[selectedProgId];

  const handleExportJSON = () => {
    const fullConfig = {
      exportedAt: new Date().toISOString(),
      organization: 'Axiom Zeta Innovations LLC',
      programs,
      milestones,
      publications
    };

    const blob = new Blob([JSON.stringify(fullConfig, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `axiom_zeta_research_config_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    setExportNotice(true);
    setTimeout(() => setExportNotice(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-midnight/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl h-full bg-graphite-card border-l border-graphite-border shadow-2xl flex flex-col overflow-hidden">
        {/* Drawer Header */}
        <div className="p-5 border-b border-graphite-border flex items-center justify-between bg-midnight">
          <div className="flex items-center gap-2">
            <Sliders size={18} className="text-cyan-electric" />
            <div>
              <h3 className="text-sm font-display font-semibold text-soft-white">Research Data & Content Console</h3>
              <p className="text-[11px] font-mono text-silver-muted">Live In-Memory Editor & JSON Schema Exporter</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportJSON}
              className="px-3 py-1.5 text-xs font-mono rounded bg-cyan-electric/15 text-cyan-electric border border-cyan-electric/40 hover:bg-cyan-electric/25 transition-all flex items-center gap-1.5"
            >
              {exportNotice ? <Check size={13} className="text-emerald-400" /> : <Download size={13} />}
              <span>{exportNotice ? 'Exported' : 'Export JSON'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-silver-muted hover:text-soft-white rounded-lg hover:bg-graphite-surface"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-graphite-border bg-graphite px-4 text-xs font-mono">
          <button
            onClick={() => setActiveTab('programs')}
            className={`py-3 px-4 border-b-2 font-medium transition-colors ${
              activeTab === 'programs'
                ? 'border-cyan-electric text-cyan-electric'
                : 'border-transparent text-silver-muted hover:text-soft-white'
            }`}
          >
            Programs & Disclosure Flags
          </button>
          <button
            onClick={() => setActiveTab('publications')}
            className={`py-3 px-4 border-b-2 font-medium transition-colors ${
              activeTab === 'publications'
                ? 'border-cyan-electric text-cyan-electric'
                : 'border-transparent text-silver-muted hover:text-soft-white'
            }`}
          >
            Publications Metadata
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`py-3 px-4 border-b-2 font-medium transition-colors ${
              activeTab === 'json'
                ? 'border-cyan-electric text-cyan-electric'
                : 'border-transparent text-silver-muted hover:text-soft-white'
            }`}
          >
            Raw Configuration Schema
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'programs' && (
            <div className="space-y-6">
              {/* Program Selector */}
              <div className="flex items-center gap-2">
                {Object.keys(programs).map((id) => (
                  <button
                    key={id}
                    onClick={() => setSelectedProgId(id)}
                    className={`px-3 py-1.5 text-xs font-mono rounded transition-colors ${
                      selectedProgId === id
                        ? 'bg-cyan-electric text-midnight font-bold'
                        : 'bg-graphite text-silver-muted hover:text-soft-white border border-graphite-border'
                    }`}
                  >
                    {programs[id].shortTitle}
                  </button>
                ))}
              </div>

              {currentProg && (
                <div className="p-4 bg-midnight rounded-xl border border-graphite-border space-y-4 text-xs">
                  <div>
                    <label className="font-mono text-silver-muted uppercase block mb-1">Program Title</label>
                    <input
                      type="text"
                      value={currentProg.title}
                      onChange={(e) => onUpdateProgram(selectedProgId, { title: e.target.value })}
                      className="w-full px-3 py-2 bg-graphite-surface rounded border border-graphite-border text-soft-white font-mono text-xs focus:outline-none focus:border-cyan-electric"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-silver-muted uppercase block mb-1">Scientific Subtitle</label>
                    <textarea
                      rows={2}
                      value={currentProg.subtitle}
                      onChange={(e) => onUpdateProgram(selectedProgId, { subtitle: e.target.value })}
                      className="w-full px-3 py-2 bg-graphite-surface rounded border border-graphite-border text-soft-white font-mono text-xs focus:outline-none focus:border-cyan-electric"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-mono text-silver-muted uppercase block mb-1">Discipline Code</label>
                      <input
                        type="text"
                        value={currentProg.code}
                        onChange={(e) => onUpdateProgram(selectedProgId, { code: e.target.value })}
                        className="w-full px-3 py-2 bg-graphite-surface rounded border border-graphite-border text-soft-white font-mono text-xs focus:outline-none focus:border-cyan-electric"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-silver-muted uppercase block mb-1">Status Summary</label>
                      <input
                        type="text"
                        value={currentProg.statusSummary}
                        onChange={(e) => onUpdateProgram(selectedProgId, { statusSummary: e.target.value })}
                        className="w-full px-3 py-2 bg-graphite-surface rounded border border-graphite-border text-soft-white font-mono text-xs focus:outline-none focus:border-cyan-electric"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-silver-muted uppercase block mb-1">Disclosure & IP Policy</label>
                    <input
                      type="text"
                      value={currentProg.disclosurePolicy}
                      onChange={(e) => onUpdateProgram(selectedProgId, { disclosurePolicy: e.target.value })}
                      className="w-full px-3 py-2 bg-graphite-surface rounded border border-graphite-border text-soft-white font-mono text-xs focus:outline-none focus:border-cyan-electric"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 cursor-pointer font-mono text-silver-metallic pt-2">
                      <input
                        type="checkbox"
                        checked={currentProg.isOpenAccess}
                        onChange={(e) => onUpdateProgram(selectedProgId, { isOpenAccess: e.target.checked })}
                        className="rounded bg-graphite border-graphite-border text-cyan-electric"
                      />
                      <span>Public Open-Access Tier Enabled</span>
                    </label>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'publications' && (
            <div className="space-y-4">
              <span className="text-xs font-mono text-silver-muted uppercase">Manage Publication Approval & Links:</span>
              {publications.map((pub) => (
                <div key={pub.id} className="p-4 bg-midnight rounded-xl border border-graphite-border space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-soft-white font-display truncate max-w-sm">{pub.title}</span>
                    <label className="flex items-center gap-1.5 text-xs font-mono cursor-pointer">
                      <input
                        type="checkbox"
                        checked={pub.isApprovedForRelease}
                        onChange={(e) => onUpdatePublication(pub.id, { isApprovedForRelease: e.target.checked })}
                        className="rounded bg-graphite border-graphite-border text-cyan-electric"
                      />
                      <span className={pub.isApprovedForRelease ? 'text-emerald-400' : 'text-silver-muted'}>
                        {pub.isApprovedForRelease ? 'Approved' : 'Restricted'}
                      </span>
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2 font-mono text-[11px] pt-1">
                    <div>
                      <span className="text-silver-muted block">Revision / Tag:</span>
                      <input
                        type="text"
                        value={pub.revision}
                        onChange={(e) => onUpdatePublication(pub.id, { revision: e.target.value })}
                        className="w-full px-2 py-1 bg-graphite-surface rounded border border-graphite-border text-silver-metallic"
                      />
                    </div>
                    <div>
                      <span className="text-silver-muted block">DOI / Pre-print:</span>
                      <input
                        type="text"
                        value={pub.doi || ''}
                        onChange={(e) => onUpdatePublication(pub.id, { doi: e.target.value })}
                        placeholder="e.g. 10.xxxx/..."
                        className="w-full px-2 py-1 bg-graphite-surface rounded border border-graphite-border text-silver-metallic"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'json' && (
            <div className="space-y-3">
              <span className="text-xs font-mono text-silver-muted uppercase">Live Schema State (JSON):</span>
              <pre className="p-4 bg-midnight rounded-xl border border-graphite-border text-[11px] font-mono text-silver-muted overflow-x-auto max-h-[480px]">
                {JSON.stringify({ programs, milestones, publications }, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-graphite-border bg-midnight text-xs font-mono text-silver-muted flex items-center justify-between">
          <span>Security Model: Client State (Zero Secrets Exposed)</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-graphite-surface hover:bg-graphite-highlight text-soft-white rounded border border-graphite-border"
          >
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
};
