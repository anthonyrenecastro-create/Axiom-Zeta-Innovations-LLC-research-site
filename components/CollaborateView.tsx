/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - Collaboration Portal
*/

import React, { useState } from 'react';
import { COLLABORATION_CATEGORIES, ORGANIZATION_INFO } from '../data/researchData';
import { CollaborationSubmission, ResearchDomainId } from '../types';
import { Send, Mail, CheckCircle2, Copy, ExternalLink, ShieldCheck, AlertCircle, Github, MessageSquare, Terminal } from 'lucide-react';

export const CollaborateView: React.FC = () => {
  const [formData, setFormData] = useState<CollaborationSubmission>({
    fullName: '',
    email: '',
    organization: '',
    scientificDiscipline: 'Materials Science',
    projectOfInterest: 'All Programs',
    areaOfExpertise: '',
    profileUrl: '',
    proposedContribution: '',
    consentContact: false
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CollaborationSubmission, string>>>({});
  const [proposalReady, setProposalReady] = useState(false);
  const [copiedProposal, setCopiedProposal] = useState(false);

  const validate = () => {
    const errs: Partial<Record<keyof CollaborationSubmission, string>> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid email is required';
    if (!formData.scientificDiscipline.trim()) errs.scientificDiscipline = 'Discipline is required';
    if (!formData.areaOfExpertise.trim()) errs.areaOfExpertise = 'Area of expertise is required';
    if (!formData.proposedContribution.trim() || formData.proposedContribution.length < 20) {
      errs.proposedContribution = 'Please provide at least 20 characters describing your proposed research contribution.';
    }
    if (!formData.consentContact) errs.consentContact = 'Consent to be contacted is required to proceed.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const formattedProposalText = `AXIOM ZETA INNOVATIONS LLC — COLLABORATION PROPOSAL
======================================================
Applicant:     ${formData.fullName}
Email:         ${formData.email}
Affiliation:   ${formData.organization || 'Independent'}
Discipline:    ${formData.scientificDiscipline}
Target Project: ${formData.projectOfInterest}
Expertise:     ${formData.areaOfExpertise}
Profile/Repo:  ${formData.profileUrl || 'None specified'}

PROPOSED CONTRIBUTION / RESEARCH SCOPE:
${formData.proposedContribution}

Consent to contact granted: Yes
Date generated: ${new Date().toISOString().split('T')[0]}
======================================================`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setProposalReady(true);
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(`[Research Collaboration] ${formData.fullName} - ${formData.projectOfInterest}`);
    const body = encodeURIComponent(formattedProposalText);
    window.location.href = `mailto:${ORGANIZATION_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyProposal = () => {
    navigator.clipboard.writeText(formattedProposalText);
    setCopiedProposal(true);
    setTimeout(() => setCopiedProposal(false), 2500);
  };

  return (
    <div className="space-y-12 max-w-4xl mx-auto">
      {/* Title & Headline */}
      <div className="text-center space-y-3">
        <div className="inline-block text-xs font-mono text-cyan-electric uppercase tracking-widest px-3 py-1 bg-cyan-electric/10 rounded-full border border-cyan-electric/30">
          JOIN THE RESEARCH
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-semibold text-soft-white">
          Scientific progress is a collaborative endeavor.
        </h2>
        <p className="text-sm md:text-base text-silver-metallic max-w-2xl mx-auto leading-relaxed">
          Axiom Zeta Innovations actively welcomes university laboratories, independent theorists, and engineering specialists to contribute toward the formalization, simulation, critique, and experimental validation of our research initiatives.
        </p>
      </div>

      {/* Collaboration Channels Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <a
          href={ORGANIZATION_INFO.githubOrg}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-graphite-card hover:bg-graphite-surface rounded-xl border border-graphite-border hover:border-cyan-electric/50 transition-all flex items-start gap-3 group"
        >
          <Github className="text-cyan-electric mt-1 shrink-0" size={20} />
          <div>
            <div className="text-sm font-display font-semibold text-soft-white group-hover:text-cyan-electric flex items-center gap-1">
              <span>GitHub Organization</span>
              <ExternalLink size={12} />
            </div>
            <p className="text-xs text-silver-muted mt-1">Explore open repositories, codebases, and simulation scripts.</p>
          </div>
        </a>

        <a
          href="https://github.com/orgs/Axiom-Zeta-Innovations-LLC/discussions"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-graphite-card hover:bg-graphite-surface rounded-xl border border-graphite-border hover:border-violet-accent/50 transition-all flex items-start gap-3 group"
        >
          <MessageSquare className="text-violet-accent mt-1 shrink-0" size={20} />
          <div>
            <div className="text-sm font-display font-semibold text-soft-white group-hover:text-violet-accent flex items-center gap-1">
              <span>Scientific Discussions</span>
              <ExternalLink size={12} />
            </div>
            <p className="text-xs text-silver-muted mt-1">Engage in open mathematical and empirical peer feedback.</p>
          </div>
        </a>

        <a
          href={`mailto:${ORGANIZATION_INFO.email}`}
          className="p-4 bg-graphite-card hover:bg-graphite-surface rounded-xl border border-graphite-border hover:border-cyan-electric/50 transition-all flex items-start gap-3 group"
        >
          <Mail className="text-cyan-electric mt-1 shrink-0" size={20} />
          <div>
            <div className="text-sm font-display font-semibold text-soft-white group-hover:text-cyan-electric flex items-center gap-1">
              <span>Direct Research Desk</span>
              <ExternalLink size={12} />
            </div>
            <p className="text-xs text-silver-muted mt-1">Direct communication with Research Director Anthony Rene Castro.</p>
          </div>
        </a>
      </div>

      {/* Main Collaboration Application Card */}
      <div className="p-6 md:p-8 bg-graphite-card border border-graphite-border rounded-xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-graphite-border">
          <div>
            <span className="text-xs font-mono text-cyan-electric uppercase tracking-wider">Formal Intake</span>
            <h3 className="text-xl font-display font-semibold text-soft-white">Researcher & Partner Intake Application</h3>
          </div>

          {/* Backend Status Notice as required */}
          <div className="flex items-center gap-2 text-xs font-mono text-silver-muted bg-midnight px-3 py-1.5 rounded border border-graphite-border">
            <span className="w-2 h-2 rounded-full bg-cyan-electric/60" />
            <span>Secure Protocol: Direct Proposal Dispatch</span>
          </div>
        </div>

        {!proposalReady ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="text-xs font-mono uppercase text-silver-muted block mb-1.5">
                  Full Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Dr. Jane Smith / Anthony Vance"
                  className={`w-full px-3.5 py-2.5 bg-midnight rounded-lg border ${errors.fullName ? 'border-rose-500' : 'border-graphite-border'} text-sm text-soft-white focus:outline-none focus:border-cyan-electric`}
                />
                {errors.fullName && <p className="text-[11px] font-mono text-rose-400 mt-1">{errors.fullName}</p>}
              </div>

              {/* Email Address */}
              <div>
                <label className="text-xs font-mono uppercase text-silver-muted block mb-1.5">
                  Email Address <span className="text-rose-400">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="researcher@institution.edu"
                  className={`w-full px-3.5 py-2.5 bg-midnight rounded-lg border ${errors.email ? 'border-rose-500' : 'border-graphite-border'} text-sm text-soft-white focus:outline-none focus:border-cyan-electric`}
                />
                {errors.email && <p className="text-[11px] font-mono text-rose-400 mt-1">{errors.email}</p>}
              </div>

              {/* Organization or Affiliation */}
              <div>
                <label className="text-xs font-mono uppercase text-silver-muted block mb-1.5">
                  Organization / University / Laboratory (Optional)
                </label>
                <input
                  type="text"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="e.g. Department of Materials Science, Independent"
                  className="w-full px-3.5 py-2.5 bg-midnight rounded-lg border border-graphite-border text-sm text-soft-white focus:outline-none focus:border-cyan-electric"
                />
              </div>

              {/* Scientific Discipline */}
              <div>
                <label className="text-xs font-mono uppercase text-silver-muted block mb-1.5">
                  Scientific Discipline <span className="text-rose-400">*</span>
                </label>
                <select
                  value={formData.scientificDiscipline}
                  onChange={(e) => setFormData({ ...formData, scientificDiscipline: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-midnight rounded-lg border border-graphite-border text-sm text-soft-white focus:outline-none focus:border-cyan-electric font-mono text-xs"
                >
                  {COLLABORATION_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Project of Interest */}
              <div>
                <label className="text-xs font-mono uppercase text-silver-muted block mb-1.5">
                  Target Research Program <span className="text-rose-400">*</span>
                </label>
                <select
                  value={formData.projectOfInterest}
                  onChange={(e) => setFormData({ ...formData, projectOfInterest: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 bg-midnight rounded-lg border border-graphite-border text-sm text-soft-white focus:outline-none focus:border-cyan-electric font-mono text-xs"
                >
                  <option value="All Programs">All Programs / Interdisciplinary</option>
                  <option value="harmonium">HARMONIUM — Intelligent Materials (SetSilk Bio-C)</option>
                  <option value="synaptigel">SYNAPTIGEL — Bio-Inspired Materials</option>
                  <option value="propulsion">UST–MMURM — Resonant Plasma Propulsion</option>
                  <option value="Institutional Partnership">Institutional Test Facility Access</option>
                </select>
              </div>

              {/* Area of Expertise */}
              <div>
                <label className="text-xs font-mono uppercase text-silver-muted block mb-1.5">
                  Specific Area of Expertise <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.areaOfExpertise}
                  onChange={(e) => setFormData({ ...formData, areaOfExpertise: e.target.value })}
                  placeholder="e.g. RF impedance matching, hydrogel rheology, FEM modeling"
                  className={`w-full px-3.5 py-2.5 bg-midnight rounded-lg border ${errors.areaOfExpertise ? 'border-rose-500' : 'border-graphite-border'} text-sm text-soft-white focus:outline-none focus:border-cyan-electric`}
                />
                {errors.areaOfExpertise && <p className="text-[11px] font-mono text-rose-400 mt-1">{errors.areaOfExpertise}</p>}
              </div>
            </div>

            {/* Profile URL */}
            <div>
              <label className="text-xs font-mono uppercase text-silver-muted block mb-1.5">
                GitHub, ORCID, Google Scholar, or Professional Profile (Optional)
              </label>
              <input
                type="url"
                value={formData.profileUrl}
                onChange={(e) => setFormData({ ...formData, profileUrl: e.target.value })}
                placeholder="https://github.com/username or https://orcid.org/..."
                className="w-full px-3.5 py-2.5 bg-midnight rounded-lg border border-graphite-border text-sm text-soft-white focus:outline-none focus:border-cyan-electric"
              />
            </div>

            {/* Description of proposed contribution */}
            <div>
              <label className="text-xs font-mono uppercase text-silver-muted block mb-1.5">
                Description of Proposed Contribution or Replication Plan <span className="text-rose-400">*</span>
              </label>
              <textarea
                rows={4}
                value={formData.proposedContribution}
                onChange={(e) => setFormData({ ...formData, proposedContribution: e.target.value })}
                placeholder="Detail the theoretical inquiry, simulation methodology, or laboratory testing capacity you wish to apply..."
                className={`w-full px-3.5 py-2.5 bg-midnight rounded-lg border ${errors.proposedContribution ? 'border-rose-500' : 'border-graphite-border'} text-sm text-soft-white focus:outline-none focus:border-cyan-electric`}
              />
              {errors.proposedContribution && <p className="text-[11px] font-mono text-rose-400 mt-1">{errors.proposedContribution}</p>}
            </div>

            {/* Consent Checkbox */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.consentContact}
                  onChange={(e) => setFormData({ ...formData, consentContact: e.target.checked })}
                  className="mt-1 rounded bg-midnight border-graphite-border text-cyan-electric focus:ring-0"
                />
                <span className="text-xs text-silver-metallic leading-relaxed">
                  I consent to being contacted by Axiom Zeta Innovations LLC regarding this research collaboration inquiry. I acknowledge that Axiom Zeta Innovations upholds strict intellectual property delineations between Open Research and Proprietary engineering.
                </span>
              </label>
              {errors.consentContact && <p className="text-[11px] font-mono text-rose-400 mt-1">{errors.consentContact}</p>}
            </div>

            {/* Submit Action */}
            <div className="pt-4 border-t border-graphite-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-[11px] font-mono text-silver-muted flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-cyan-electric" />
                <span>Zero telemetry or automated tracking. Data dispatched directly.</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 bg-cyan-electric text-midnight font-display font-semibold text-sm rounded-lg hover:bg-cyan-electric/90 transition-all flex items-center justify-center gap-2"
              >
                <Send size={15} />
                <span>Format Research Proposal</span>
              </button>
            </div>
          </form>
        ) : (
          /* Formatted Output & Direct Dispatch (Respecting prompt rule: do not simulate a fake success) */
          <div className="space-y-6 animate-fade-in">
            <div className="p-4 bg-midnight rounded-xl border border-cyan-electric/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-graphite-border">
                <span className="text-xs font-mono text-cyan-electric uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  <span>Proposal Compiled & Validated</span>
                </span>
                <span className="text-xs font-mono text-silver-muted">Ready for Submission</span>
              </div>

              <p className="text-xs text-silver-metallic leading-relaxed">
                Your research proposal has been structured according to Axiom Zeta's intake schema. Because the platform uses secure direct routing without third-party tracking, please choose how you would like to transmit your proposal:
              </p>

              <pre className="p-4 bg-graphite-card rounded border border-graphite-border text-xs font-mono text-silver-muted overflow-x-auto whitespace-pre-wrap">
                {formattedProposalText}
              </pre>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                onClick={() => setProposalReady(false)}
                className="text-xs font-mono text-silver-muted hover:text-soft-white"
              >
                ← Edit Proposal Fields
              </button>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={handleCopyProposal}
                  className="flex-1 sm:flex-initial px-4 py-2.5 bg-graphite-surface hover:bg-graphite-highlight border border-graphite-border text-soft-white text-xs font-mono rounded-lg transition-all flex items-center justify-center gap-1.5"
                >
                  {copiedProposal ? <CheckCircle2 size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copiedProposal ? 'Copied to Clipboard' : 'Copy Formatted Proposal'}</span>
                </button>

                <button
                  onClick={handleSendEmail}
                  className="flex-1 sm:flex-initial px-5 py-2.5 bg-cyan-electric text-midnight font-display font-semibold text-xs rounded-lg hover:bg-cyan-electric/90 transition-all flex items-center justify-center gap-2"
                >
                  <Mail size={15} />
                  <span>Email Directly to Founder</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
