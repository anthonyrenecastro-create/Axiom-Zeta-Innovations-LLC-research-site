/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - Research Roadmap Component
*/

import React, { useState } from 'react';
import { ResearchMilestone, MilestoneStatus, RoadmapStage, ResearchDomainId } from '../types';
import { CheckCircle2, Clock, Eye, AlertCircle, Ban, ExternalLink, Filter, Edit3, ShieldAlert } from 'lucide-react';

interface RoadmapViewProps {
  milestones: ResearchMilestone[];
  onUpdateMilestoneStatus: (id: string, newStatus: MilestoneStatus) => void;
}

const STAGES: RoadmapStage[] = [
  'Conceptual Research',
  'Mathematical Formalization',
  'Computational Modeling',
  'Experimental Design',
  'Prototype Development',
  'Independent Validation',
  'Publication and Collaboration'
];

export const RoadmapView: React.FC<RoadmapViewProps> = ({ milestones, onUpdateMilestoneStatus }) => {
  const [selectedProject, setSelectedProject] = useState<string>('All');
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [editingMilestoneId, setEditingMilestoneId] = useState<string | null>(null);

  const filteredMilestones = milestones.filter((m) => {
    const matchesProject = selectedProject === 'All' || m.projectId === selectedProject;
    const matchesStage = selectedStage === 'All' || m.stage === selectedStage;
    return matchesProject && matchesStage;
  });

  const getStatusBadge = (status: MilestoneStatus) => {
    switch (status) {
      case 'Validated':
        return (
          <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            <CheckCircle2 size={12} /> Validated
          </span>
        );
      case 'In progress':
        return (
          <span className="flex items-center gap-1 text-[11px] font-mono text-cyan-electric bg-cyan-electric/10 px-2 py-0.5 rounded border border-cyan-electric/30">
            <Clock size={12} /> In progress
          </span>
        );
      case 'Under review':
        return (
          <span className="flex items-center gap-1 text-[11px] font-mono text-violet-accent bg-violet-accent/10 px-2 py-0.5 rounded border border-violet-accent/30">
            <Eye size={12} /> Under review
          </span>
        );
      case 'Blocked':
        return (
          <span className="flex items-center gap-1 text-[11px] font-mono text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
            <Ban size={12} /> Blocked
          </span>
        );
      case 'Planned':
      default:
        return (
          <span className="flex items-center gap-1 text-[11px] font-mono text-silver-muted bg-graphite px-2 py-0.5 rounded border border-graphite-border">
            <AlertCircle size={12} /> Planned
          </span>
        );
    }
  };

  const getProjectLabel = (projectId: ResearchDomainId) => {
    switch (projectId) {
      case 'harmonium':
        return { name: 'Harmonium', color: 'text-cyan-electric' };
      case 'synaptigel':
        return { name: 'SynaptiGel', color: 'text-violet-accent' };
      case 'propulsion':
        return { name: 'UST–MMURM', color: 'text-cyan-electric' };
      default:
        return { name: projectId, color: 'text-silver-muted' };
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Filter Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-graphite-border">
        {/* Project Selector */}
        <div className="flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-mono text-silver-muted uppercase mr-1">Project:</span>
          {['All', 'harmonium', 'synaptigel', 'propulsion'].map((p) => (
            <button
              key={p}
              onClick={() => setSelectedProject(p)}
              className={`px-3 py-1.5 text-xs font-mono rounded whitespace-nowrap transition-colors ${
                selectedProject === p
                  ? 'bg-cyan-electric/15 text-cyan-electric font-semibold border border-cyan-electric/40'
                  : 'bg-graphite text-silver-muted hover:text-soft-white border border-graphite-border'
              }`}
            >
              {p === 'All' ? 'All Programs' : p === 'harmonium' ? 'Harmonium' : p === 'synaptigel' ? 'SynaptiGel' : 'UST–MMURM'}
            </button>
          ))}
        </div>

        {/* Scientific Principle Callout */}
        <div className="flex items-center gap-2 text-xs font-mono text-silver-muted bg-graphite-card px-3 py-1.5 rounded border border-graphite-border">
          <ShieldAlert size={14} className="text-amber-400" />
          <span>Empirical Standard: Simulation alone does not constitute validation.</span>
        </div>
      </div>

      {/* 7-Stage Process Strip */}
      <div className="hidden lg:grid grid-cols-7 gap-2 pb-2">
        {STAGES.map((stg, idx) => {
          const countInStage = milestones.filter((m) => m.stage === stg && (selectedProject === 'All' || m.projectId === selectedProject)).length;
          const isSelected = selectedStage === stg;
          return (
            <button
              key={stg}
              onClick={() => setSelectedStage(selectedStage === stg ? 'All' : stg)}
              className={`p-3 text-left rounded-lg border transition-all ${
                isSelected
                  ? 'bg-cyan-electric/10 border-cyan-electric/50 text-soft-white'
                  : 'bg-graphite-card border-graphite-border text-silver-muted hover:border-slate-600'
              }`}
            >
              <div className="text-[10px] font-mono text-cyan-electric uppercase mb-1">0{idx + 1}. Stage</div>
              <div className="text-xs font-display font-medium text-soft-white truncate">{stg}</div>
              <div className="text-[11px] font-mono text-silver-muted mt-2">{countInStage} milestones</div>
            </button>
          );
        })}
      </div>

      {/* Milestones List */}
      <div className="space-y-4">
        {filteredMilestones.map((milestone) => {
          const proj = getProjectLabel(milestone.projectId);
          const isEditing = editingMilestoneId === milestone.id;

          return (
            <div
              key={milestone.id}
              className="p-5 bg-graphite-card border border-graphite-border rounded-xl hover:border-slate-600 transition-all space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className={proj.color}>{proj.name}</span>
                  <span className="text-silver-muted" aria-hidden="true">·</span>
                  <span className="text-silver-muted">{milestone.stage}</span>
                  <span className="text-silver-muted" aria-hidden="true">·</span>
                  <span className="text-silver-muted">Target: {milestone.targetDate}</span>
                </div>

                <div className="flex items-center gap-2">
                  {getStatusBadge(milestone.status)}

                  <button
                    onClick={() => setEditingMilestoneId(isEditing ? null : milestone.id)}
                    className="p-1 text-silver-muted hover:text-soft-white rounded"
                    title="Edit milestone status"
                  >
                    <Edit3 size={13} />
                  </button>
                </div>
              </div>

              <div>
                <h4 className="text-base font-display font-semibold text-soft-white">{milestone.title}</h4>
                <p className="text-xs text-silver-metallic leading-relaxed mt-1">{milestone.description}</p>
              </div>

              {milestone.validationNotes && (
                <div className="p-2.5 bg-midnight rounded border border-graphite-border text-[11px] font-mono text-silver-muted">
                  <span className="text-cyan-electric mr-1.5">EMPIRICAL CRITERIA:</span>
                  <span>{milestone.validationNotes}</span>
                </div>
              )}

              {/* Status Update Quick-Bar (Visible when edit toggled) */}
              {isEditing && (
                <div className="p-3 bg-graphite-surface rounded-lg border border-cyan-electric/30 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-silver-muted">Update Status for this Milestone:</span>
                  <div className="flex items-center gap-1.5">
                    {(['Planned', 'In progress', 'Under review', 'Validated', 'Blocked'] as MilestoneStatus[]).map((st) => (
                      <button
                        key={st}
                        onClick={() => {
                          onUpdateMilestoneStatus(milestone.id, st);
                          setEditingMilestoneId(null);
                        }}
                        className={`px-2.5 py-1 rounded text-xs transition-colors ${
                          milestone.status === st ? 'bg-cyan-electric text-midnight font-bold' : 'bg-midnight text-silver-muted hover:text-soft-white'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {milestone.githubIssueUrl && (
                <div className="pt-2 border-t border-graphite-border/60 flex items-center justify-end">
                  <a
                    href={milestone.githubIssueUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-cyan-electric hover:underline flex items-center gap-1"
                  >
                    <span>View GitHub Issue & Tracking</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </div>
          );
        })}

        {filteredMilestones.length === 0 && (
          <div className="p-12 text-center bg-graphite-card rounded-xl border border-graphite-border">
            <AlertCircle size={32} className="mx-auto text-silver-muted mb-2 opacity-60" />
            <h4 className="text-base font-semibold text-soft-white font-display">No milestones found</h4>
            <p className="text-xs text-silver-muted mt-1">Try resetting the stage or project filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};
