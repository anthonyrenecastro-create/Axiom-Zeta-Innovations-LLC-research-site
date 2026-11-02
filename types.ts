/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - Type Definitions
*/

export type ResearchDomainId = 'harmonium' | 'synaptigel' | 'propulsion';

export type MilestoneStatus = 'Planned' | 'In progress' | 'Under review' | 'Validated' | 'Blocked';

export type RoadmapStage = 
  | 'Conceptual Research'
  | 'Mathematical Formalization'
  | 'Computational Modeling'
  | 'Experimental Design'
  | 'Prototype Development'
  | 'Independent Validation'
  | 'Publication and Collaboration';

export interface ResearchMilestone {
  id: string;
  projectId: ResearchDomainId;
  stage: RoadmapStage;
  title: string;
  description: string;
  status: MilestoneStatus;
  targetDate: string;
  githubIssueUrl?: string;
  validationNotes?: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  authors: string[];
  date: string;
  revision: string;
  abstract: string;
  projectId: ResearchDomainId;
  projectName: string;
  category: 'Materials Science' | 'Biomaterials' | 'Propulsion' | 'Physics' | 'Simulation' | 'Engineering';
  status: 'Approved Open Release' | 'In Review' | 'Preliminary Whitepaper' | 'Open Technical Note';
  license?: string;
  doi?: string;
  githubUrl?: string;
  downloadUrl?: string;
  isApprovedForRelease: boolean;
}

export interface ResearchProgramData {
  id: ResearchDomainId;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tagline: string;
  discipline: string;
  statusSummary: string;
  disclosurePolicy: string;
  isOpenAccess: boolean;
  image: string;
  description: string;
  referenceArchitecture?: string;
  targetSpec?: string;
  testingProgram?: string[];
  keyPriorities: string[];
  collaboratorProfiles: string[];
  phases?: {
    id: number;
    name: string;
    description: string;
    accessLevel: 'Open Research' | 'Proprietary R&D' | 'Proprietary Engineering';
    isPublic: boolean;
  }[];
}

export interface CollaborationSubmission {
  fullName: string;
  email: string;
  organization?: string;
  scientificDiscipline: string;
  projectOfInterest: ResearchDomainId | 'All Programs' | 'Institutional Partnership';
  areaOfExpertise: string;
  profileUrl?: string;
  proposedContribution: string;
  consentContact: boolean;
}