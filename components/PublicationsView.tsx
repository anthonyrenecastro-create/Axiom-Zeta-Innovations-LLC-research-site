/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - Publications and Document Library
*/

import React, { useState } from 'react';
import { PublicationItem } from '../types';
import { Search, Filter, FileText, ExternalLink, Download, BookOpen, GitBranch, Check, Copy, X } from 'lucide-react';

interface PublicationsViewProps {
  publications: PublicationItem[];
  onSelectProject?: (projectId: string) => void;
}

export const PublicationsView: React.FC<PublicationsViewProps> = ({ publications, onSelectProject }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalPub, setActiveModalPub] = useState<PublicationItem | null>(null);
  const [copiedCitation, setCopiedCitation] = useState<string | null>(null);

  const categories = ['All', 'Materials Science', 'Biomaterials', 'Propulsion', 'Physics', 'Simulation', 'Engineering'];

  const filteredPublications = publications.filter((pub) => {
    const matchesCategory = selectedCategory === 'All' || pub.category === selectedCategory;
    const matchesSearch =
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.authors.some((a) => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
      pub.projectName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const generateCitation = (pub: PublicationItem, format: 'bibtex' | 'apa') => {
    if (format === 'apa') {
      const year = pub.date.split('-')[0];
      return `${pub.authors.join(', ')} (${year}). ${pub.title} (${pub.revision}). Axiom Zeta Innovations Research Library. ${pub.doi || 'Pre-print.'}`;
    }
    // bibtex
    const key = `AxiomZeta_${pub.id.replace('-', '_')}_${pub.date.split('-')[0]}`;
    return `@article{${key},
  title = {${pub.title}},
  author = {${pub.authors.join(' and ')}},
  year = {${pub.date.split('-')[0]}},
  institution = {Axiom Zeta Innovations LLC},
  note = {${pub.revision}, ${pub.status}},
  url = {${pub.githubUrl || 'https://axiomzetainnovations.com'}}
}`;
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCitation(type);
    setTimeout(() => setCopiedCitation(null), 2000);
  };

  const triggerDownload = (pub: PublicationItem) => {
    // Generate clean text-based research monograph document
    const content = `================================================================================
AXIOM ZETA INNOVATIONS LLC | OPEN RESEARCH MONOGRAPH
================================================================================
Title:      ${pub.title}
Authors:    ${pub.authors.join(', ')}
Date:       ${pub.date}
Revision:   ${pub.revision}
Project:    ${pub.projectName} (${pub.projectId})
Category:   ${pub.category}
Status:     ${pub.status}
License:    ${pub.license || 'Proprietary / Evaluative'}
DOI:        ${pub.doi || 'Pending formal registration'}
Repository: ${pub.githubUrl || 'Internal repository archive'}
================================================================================

ABSTRACT:
${pub.abstract}

--------------------------------------------------------------------------------
DISCLOSURE NOTICE:
This publication is openly disseminated under Axiom Zeta Innovations Open Research
guidelines. All physical performance claims are subject to independent empirical
replication. Replicating facilities are invited to submit experimental logs to:
Anthony Rene Castro <anthony.castro@axiomzetainnovations.com>
================================================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AxiomZeta_${pub.id}_${pub.revision.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Header */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between pb-6 border-b border-graphite-border">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-silver-muted" />
          <input
            type="text"
            placeholder="Search papers, authors, abstracts, keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-graphite-card border border-graphite-border rounded-lg text-sm text-soft-white placeholder:text-silver-muted/60 focus:outline-none focus:border-cyan-electric/60"
          />
        </div>

        {/* Category Filter Pills (Functional Buttons) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <Filter size={14} className="text-silver-muted mr-1 shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-mono rounded whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-cyan-electric/15 text-cyan-electric font-semibold border border-cyan-electric/40'
                  : 'bg-graphite text-silver-muted hover:text-soft-white border border-graphite-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Publications Count */}
      <div className="flex items-center justify-between text-xs font-mono text-silver-muted">
        <span>Showing {filteredPublications.length} open research document{filteredPublications.length === 1 ? '' : 's'}</span>
        <span>Open Knowledge Policy: Peer Review & Pre-print Release</span>
      </div>

      {/* Publications Cards Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredPublications.map((pub) => (
          <div
            key={pub.id}
            className="bg-graphite-card hover:bg-graphite-surface/80 border border-graphite-border hover:border-slate-600 rounded-xl p-6 transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-3 flex-1">
                {/* Quiet unboxed metadata line */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-silver-muted font-mono">
                  <span className="text-cyan-electric">{pub.projectName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pub.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pub.revision}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pub.date}</span>
                </div>

                <h3
                  onClick={() => setActiveModalPub(pub)}
                  className="text-lg font-display font-semibold text-soft-white hover:text-cyan-electric cursor-pointer transition-colors"
                >
                  {pub.title}
                </h3>

                <p className="text-xs text-silver-metallic leading-relaxed line-clamp-2">
                  {pub.abstract}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-silver-muted font-mono">
                  <span>Author: {pub.authors.join(', ')}</span>
                  {pub.license && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>License: {pub.license}</span>
                    </>
                  )}
                  {pub.doi && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>DOI: {pub.doi}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0 pt-2 lg:pt-0">
                <button
                  onClick={() => setActiveModalPub(pub)}
                  className="px-3.5 py-2 text-xs font-mono rounded bg-graphite-surface hover:bg-graphite-highlight border border-graphite-border hover:border-cyan-electric/40 text-soft-white transition-all flex items-center gap-1.5"
                >
                  <BookOpen size={13} className="text-cyan-electric" />
                  <span>Read Abstract</span>
                </button>
                <button
                  onClick={() => triggerDownload(pub)}
                  className="px-3.5 py-2 text-xs font-mono rounded bg-midnight hover:bg-graphite-highlight border border-graphite-border text-silver-metallic hover:text-soft-white transition-all flex items-center gap-1.5"
                  title="Download Document"
                >
                  <Download size={13} />
                  <span>Download</span>
                </button>
                {pub.githubUrl && (
                  <a
                    href={pub.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-silver-muted hover:text-soft-white bg-graphite-surface border border-graphite-border rounded transition-colors"
                    title="View GitHub Repository"
                  >
                    <GitBranch size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredPublications.length === 0 && (
          <div className="p-12 text-center bg-graphite-card rounded-xl border border-graphite-border">
            <FileText size={32} className="mx-auto text-silver-muted mb-3 opacity-60" />
            <h4 className="text-base font-semibold text-soft-white font-display">No publications match your criteria</h4>
            <p className="text-xs text-silver-muted mt-1">Try adjusting your search query or selected category filter.</p>
          </div>
        )}
      </div>

      {/* Publication Detail Modal */}
      {activeModalPub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-graphite-card border border-graphite-border rounded-xl p-6 shadow-2xl space-y-6">
            <button
              onClick={() => setActiveModalPub(null)}
              className="absolute top-4 right-4 p-1.5 text-silver-muted hover:text-soft-white rounded-lg hover:bg-graphite-surface"
            >
              <X size={18} />
            </button>

            {/* Modal Title & Meta */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-electric mb-2">
                <span>{activeModalPub.projectName}</span>
                <span aria-hidden="true">·</span>
                <span>{activeModalPub.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeModalPub.revision}</span>
              </div>
              <h3 className="text-xl font-display font-semibold text-soft-white leading-snug">
                {activeModalPub.title}
              </h3>
              <p className="text-xs text-silver-muted font-mono mt-1">
                Authored by {activeModalPub.authors.join(', ')} · Released {activeModalPub.date}
              </p>
            </div>

            {/* Full Abstract */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-silver-muted tracking-wider block">Document Abstract</span>
              <div className="p-4 bg-midnight rounded-lg border border-graphite-border text-xs text-silver-metallic leading-relaxed">
                {activeModalPub.abstract}
              </div>
            </div>

            {/* Technical Specification Summary */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 bg-graphite-surface rounded border border-graphite-border">
                <span className="text-silver-muted block text-[10px] uppercase">Publication Status</span>
                <span className="text-cyan-electric font-semibold">{activeModalPub.status}</span>
              </div>
              <div className="p-3 bg-graphite-surface rounded border border-graphite-border">
                <span className="text-silver-muted block text-[10px] uppercase">Assigned License</span>
                <span className="text-soft-white">{activeModalPub.license || 'Not yet assigned'}</span>
              </div>
              <div className="p-3 bg-graphite-surface rounded border border-graphite-border">
                <span className="text-silver-muted block text-[10px] uppercase">DOI / Pre-print Reference</span>
                <span className="text-soft-white">{activeModalPub.doi || 'Pending formal registration'}</span>
              </div>
              <div className="p-3 bg-graphite-surface rounded border border-graphite-border">
                <span className="text-silver-muted block text-[10px] uppercase">Open Repository</span>
                {activeModalPub.githubUrl ? (
                  <a
                    href={activeModalPub.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-electric hover:underline flex items-center gap-1"
                  >
                    <span>View Repository</span>
                    <ExternalLink size={11} />
                  </a>
                ) : (
                  <span className="text-silver-muted">Pending intake</span>
                )}
              </div>
            </div>

            {/* Citation Generator */}
            <div className="space-y-2 pt-2 border-t border-graphite-border">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-silver-muted">Cite This Work</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => copyToClipboard(generateCitation(activeModalPub, 'apa'), 'apa')}
                    className="px-2.5 py-1 text-[11px] font-mono rounded bg-graphite-surface hover:bg-graphite-highlight border border-graphite-border text-silver-metallic hover:text-soft-white flex items-center gap-1"
                  >
                    {copiedCitation === 'apa' ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    <span>Copy APA</span>
                  </button>
                  <button
                    onClick={() => copyToClipboard(generateCitation(activeModalPub, 'bibtex'), 'bibtex')}
                    className="px-2.5 py-1 text-[11px] font-mono rounded bg-graphite-surface hover:bg-graphite-highlight border border-graphite-border text-silver-metallic hover:text-soft-white flex items-center gap-1"
                  >
                    {copiedCitation === 'bibtex' ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    <span>Copy BibTeX</span>
                  </button>
                </div>
              </div>
              <pre className="p-3 bg-midnight rounded border border-graphite-border text-[11px] font-mono text-silver-muted overflow-x-auto">
                {generateCitation(activeModalPub, 'bibtex')}
              </pre>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-graphite-border">
              <button
                onClick={() => triggerDownload(activeModalPub)}
                className="px-4 py-2 text-xs font-mono font-medium rounded-lg bg-cyan-electric text-midnight hover:bg-cyan-electric/90 transition-colors flex items-center gap-1.5"
              >
                <Download size={14} />
                <span>Download Whitepaper Document</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
