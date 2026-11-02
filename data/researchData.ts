/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - Core Research Data Store
*/

import { ResearchProgramData, ResearchMilestone, PublicationItem } from '../types';
import harmoniumImage from '../src/assets/images/harmonium_material_patch_1793610103692.jpg';
import synaptigelImage from '../src/assets/images/synaptigel_biomaterial_1793610105399.jpg';
import ustImage from '../src/assets/images/ust_plasma_propulsion_1793610105090.jpg';

export const ORGANIZATION_INFO = {
  name: 'Axiom Zeta Innovations LLC',
  shortName: 'Axiom Zeta',
  tagline: 'Open Knowledge. Collaborative Science. Measurable Progress.',
  heroTagline: 'Advancing materials science, bio-inspired systems, and next-generation propulsion through collaborative, reproducible research.',
  founder: 'Anthony Rene Castro',
  role: 'Research Director & Founder',
  email: 'anthony.castro@axiomzetainnovations.com',
  website: 'https://axiomzetainnovations.com',
  githubOrg: 'https://github.com/Axiom-Zeta-Innovations-LLC',
  established: '2024',
};

export const RESEARCH_PROGRAMS: Record<string, ResearchProgramData> = {
  harmonium: {
    id: 'harmonium',
    code: 'AZ-MAT-01',
    title: 'HARMONIUM — THE INTELLIGENT MATERIALS RESEARCH PROGRAM',
    shortTitle: 'Harmonium Materials',
    subtitle: 'Exploring structural materials capable of distributed sensing, history-dependent response, and integrated mechanical functionality.',
    tagline: 'Bio-inspired gradient composites with distributed tactile sensing and state memory.',
    discipline: 'Materials Science & Soft Robotics',
    statusSummary: 'Proposed Research / Computational Modeling',
    disclosurePolicy: 'Open Reference Architecture (SetSilk Bio-C) with publicly licensed simulation models.',
    isOpenAccess: true,
    image: harmoniumImage,
    referenceArchitecture: 'SetSilk Bio-C',
    targetSpec: '10 cm × 10 cm robotic sensing patch containing 16–64 effective sensing regions.',
    description: `Harmonium represents a proposed family of multifunctional engineered materials designed to bridge the gap between passive structural composites and active biological skins. Built upon the SetSilk Bio-C reference architecture, Harmonium investigates the synergy of silk-derived proteinaceous gradient matrices, conductive polymer percolation networks, and ionotronic sensing domains capable of hysteretic state retention.`,
    testingProgram: [
      'Spatial pressure localization and multi-point touch resolution across 16–64 discrete nodes',
      'High-cycle mechanical fatigue testing (10^4 – 10^5 compression-relaxation cycles)',
      'Transient and steady-state electrical impedance spectroscopy under variable mechanical strain',
      'Overload-state retention and hysteretic resistive recovery kinetics following plastic deflection',
      'Long-term ambient environmental durability and tribological surface wear resistance',
      'Quantitative comparative benchmarking against conventional piezoresistive sensor overlays'
    ],
    keyPriorities: [
      'Design and fabricate the baseline 10 cm × 10 cm tactile sensing prototype',
      'Develop open-source reproducible finite-element and resistor-network simulation models',
      'Establish candidate formulation libraries for silk-fibroin / PEDOT:PSS / CNT composites',
      'Formulate standardized experimental characterization protocols for distributed sensing',
      'Benchmark signal-to-noise ratio against conventional commercial piezoresistive arrays',
      'Recruit academic collaborators across polymer chemistry, soft robotics, and computational modeling'
    ],
    collaboratorProfiles: [
      'Materials Scientists & Polymer Chemists',
      'Soft Robotics & Haptics Engineers',
      'Computational Mechanics & Multiphysics Modelers',
      'Electrical Instrumentation & Embedded Systems Engineers',
      'Bioengineering & Protein Polymer Researchers'
    ]
  },
  synaptigel: {
    id: 'synaptigel',
    code: 'AZ-BIO-02',
    title: 'SYNAPTIGEL — BIO-INSPIRED MATERIALS RESEARCH',
    shortTitle: 'SynaptiGel',
    subtitle: 'Developing ionotronic and biomimetic polymeric matrices for adaptive structural and robotic interfaces.',
    tagline: 'Preliminary research profile exploring biomimetic hydrogel networks and ion-transport mechanics.',
    discipline: 'Biomaterials & Interdisciplinary Engineering',
    statusSummary: 'Preliminary Research Profile / Technical Intake',
    disclosurePolicy: 'Open Conceptual Profile. Detailed whitepaper currently under intake and peer verification.',
    isOpenAccess: true,
    image: synaptigelImage,
    referenceArchitecture: 'SynaptiGel Biopolymer Matrix (Pre-Release)',
    targetSpec: 'Synthetic hydrogel test cell for ion-mobility and electromechanical transduction characterization.',
    description: `SynaptiGel is a preliminary bio-inspired materials research initiative focused on synthetic hydrogel structures that exhibit bio-mimetic ion transport and adaptive compliance. The program is maintained as a strictly documented preliminary research profile while authoritative technical documentation undergoes intake. Axiom Zeta does not make unverified pharmacological, medical, or clinical efficacy claims.`,
    testingProgram: [
      'Hydrogel cross-linking density characterization and hydration equilibrium kinetics',
      'Ionic conductivity and electrolyte diffusion rate quantification under static shear',
      'Electromechanical transduction efficiency across physiological solute concentrations',
      'Interfacial biocompatibility and baseline cytotoxic screening protocols (in vitro models)',
      'Mechanical hysteresis and dynamic storage/loss modulus determination via rheology'
    ],
    keyPriorities: [
      'Complete technical manuscript intake and publish open baseline whitepaper',
      'Define clear formal research questions regarding ionotronic signal propagation',
      'Establish rigorous computational simulation models for ionic migration in hydrogel networks',
      'Identify academic laboratory partners with rheological and electrochemical testing setups',
      'Prepare open laboratory characterization protocols for community reproduction'
    ],
    collaboratorProfiles: [
      'Biomaterials Researchers & Hydrogel Chemists',
      'Electrochemical Impedance Specialists',
      'Computational Biophysicists',
      'Academic Research Laboratories & Instrumentation Facilities'
    ]
  },
  propulsion: {
    id: 'propulsion',
    code: 'AZ-PROP-03',
    title: 'UST–MMURM — RESONANT PLASMA PROPULSION RESEARCH',
    shortTitle: 'UST–MMURM Propulsion',
    subtitle: 'Investigating resonant electromagnetic coupling, plasma-state control, and measurable electric propulsion performance.',
    tagline: 'Experimental RF argon plasma confinement, resonant electromagnetic coupling, and momentum accounting.',
    discipline: 'Plasma Physics & Resonant Electromagnetics',
    statusSummary: 'Phase 1 Open Foundation / Controlled Tiered Research',
    disclosurePolicy: 'Phase 1 Open Research Foundation is publicly released. Phases 2–4 represent proprietary engineering.',
    isOpenAccess: false,
    image: ustImage,
    referenceArchitecture: 'UST-MMURM RF Resonance Test Unit',
    targetSpec: 'Argon inductively coupled RF plasma source with variable magnetic nozzle geometry.',
    description: `UST–MMURM is an experimental electric propulsion research framework exploring the physics of RF-driven argon plasma discharges within resonant electromagnetic cavities. The program investigates whether resonant cavity tuning and magnetic nozzle geometry can improve energy coupling and directed exhaust momentum, evaluated strictly against rigorous conservation-law accounting. Axiom Zeta unequivocally rejects claims of reactionless thrust, net-energy production, or unverified vacuum-energy extraction.`,
    testingProgram: [
      'RF inductive power absorption efficiency and impedance matching in argon discharges (13.56 MHz)',
      'Langmuir probe plasma density (n_e) and electron temperature (T_e) profile mapping',
      'Magnetic nozzle divergence angle characterization via retarding potential analyzer',
      'Strict calorimeter and RF directional coupler energy accounting across cavity boundaries',
      'Torsion-pendulum thrust stand verification with zero-plasma electromagnetic tare correction',
      'Independent replication protocol development for third-party vacuum chamber facilities'
    ],
    keyPriorities: [
      'Publish open baseline simulation tools and conservation-law validation code (Phase 1)',
      'Perform detailed numerical magnetohydrodynamic (MHD) modeling of the RF ionization zone',
      'Calibrate electromagnetic tare forces on the thrust stand to eliminate false positives',
      'Establish open test protocols for third-party vacuum chamber replication',
      'Validate Interplayed Field Theory (IFT) candidate models against conventional plasma equations'
    ],
    collaboratorProfiles: [
      'Plasma Physicists & Magnetoplasmadynamic Specialists',
      'Spacecraft Electric Propulsion Engineers',
      'RF Cavity & Microwave Engineering Specialists',
      'Vacuum Test Facility Directors & Instrumentation Scientists',
      'Numerical MHD Simulation Specialists'
    ],
    phases: [
      {
        id: 1,
        name: 'Phase 1 — Open Research Foundation',
        description: 'Publicly accessible baseline physical models, simulation methods, conservation-law verification suites, and open experimental protocols.',
        accessLevel: 'Open Research',
        isPublic: true
      },
      {
        id: 2,
        name: 'Phase 2 — Advanced Resonant Coupling',
        description: 'Proprietary investigation of resonant electromagnetic geometry, Waveform Bridging (WFB) coupling, and enhanced cavity Q-factor designs.',
        accessLevel: 'Proprietary R&D',
        isPublic: false
      },
      {
        id: 3,
        name: 'Phase 3 — Integrated Propulsion Architecture',
        description: 'Proprietary engineering of full-scale RF power distribution, high-temperature magnetic nozzle assemblies, and space-qualifiable feed systems.',
        accessLevel: 'Proprietary Engineering',
        isPublic: false
      },
      {
        id: 4,
        name: 'Phase 4 — System Optimization and Scale-Up',
        description: 'Proprietary flight-candidate testing, vacuum chamber qualification, multi-megawatt scaling models, and commercial licensing pathways.',
        accessLevel: 'Proprietary Engineering',
        isPublic: false
      }
    ]
  }
};

export const INITIAL_ROADMAP: ResearchMilestone[] = [
  {
    id: 'm1',
    projectId: 'harmonium',
    stage: 'Conceptual Research',
    title: 'SetSilk Bio-C Structural Specification',
    description: 'Formalized structural and material parameter envelopes for gradient silk fibroin elastomeric composite.',
    status: 'Validated',
    targetDate: 'Q2 2024',
    githubIssueUrl: 'https://github.com/Axiom-Zeta-Innovations-LLC/harmonium-setsilk-sim/issues/1',
    validationNotes: 'Analytical constitutive model verified for 3-zone gradient elasticity.'
  },
  {
    id: 'm2',
    projectId: 'harmonium',
    stage: 'Mathematical Formalization',
    title: 'Percolation Network & Hysteresis Modeling',
    description: 'Mathematical formulation of CNT/PEDOT conductive percolation pathways under cyclic mechanical strain.',
    status: 'Validated',
    targetDate: 'Q4 2024',
    githubIssueUrl: 'https://github.com/Axiom-Zeta-Innovations-LLC/harmonium-setsilk-sim/issues/3',
    validationNotes: 'Effective medium approximation closed-form equations documented.'
  },
  {
    id: 'm3',
    projectId: 'harmonium',
    stage: 'Computational Modeling',
    title: '8×8 Tactile Patch Finite-Element Simulation',
    description: 'Coupled multiphysics modeling of 10 cm × 10 cm sensing surface under multi-point normal and shear stresses.',
    status: 'In progress',
    targetDate: 'Q1 2025',
    githubIssueUrl: 'https://github.com/Axiom-Zeta-Innovations-LLC/harmonium-setsilk-sim/issues/7'
  },
  {
    id: 'm4',
    projectId: 'harmonium',
    stage: 'Experimental Design',
    title: 'Tactile Patch Benchmarking Protocol',
    description: 'Experimental apparatus design for automated cycler testing and comparison with commercial piezoresistive sheets.',
    status: 'Under review',
    targetDate: 'Q2 2025'
  },
  {
    id: 'm5',
    projectId: 'harmonium',
    stage: 'Prototype Development',
    title: 'First Physical 16-Region Patch Coupon',
    description: 'Laboratory casting of 10 cm × 10 cm coupon using synthesized silk-fibroin composite formulations.',
    status: 'Planned',
    targetDate: 'Q4 2025'
  },
  {
    id: 'm6',
    projectId: 'synaptigel',
    stage: 'Conceptual Research',
    title: 'Biomimetic Hydrogel Matrix Definition',
    description: 'Initial scoping of synthetic cross-linked hydrogel matrices exhibiting high ionic mobility and mechanical compliance.',
    status: 'In progress',
    targetDate: 'Q1 2025'
  },
  {
    id: 'm7',
    projectId: 'synaptigel',
    stage: 'Mathematical Formalization',
    title: 'Nernst-Planck Ion Transport Formulations',
    description: 'Analytical boundary value problem formulation for transient ion displacement under mechanical compression.',
    status: 'Planned',
    targetDate: 'Q3 2025'
  },
  {
    id: 'm8',
    projectId: 'synaptigel',
    stage: 'Publication and Collaboration',
    title: 'Preliminary SynaptiGel Whitepaper Intake',
    description: 'Formalize open technical whitepaper and establish university materials laboratory collaboration network.',
    status: 'In progress',
    targetDate: 'Q2 2025'
  },
  {
    id: 'm9',
    projectId: 'propulsion',
    stage: 'Conceptual Research',
    title: 'Resonant RF Cavity Thermodynamic Limits',
    description: 'Strict energy and momentum balance constraints applied to RF argon discharge coupled with magnetic nozzle.',
    status: 'Validated',
    targetDate: 'Q3 2024',
    githubIssueUrl: 'https://github.com/Axiom-Zeta-Innovations-LLC/ust-mmurm-open-core/issues/2',
    validationNotes: 'Energy conservation verified across all control boundaries; no anomalous momentum sources identified.'
  },
  {
    id: 'm10',
    projectId: 'propulsion',
    stage: 'Mathematical Formalization',
    title: 'Interplayed Field Theory (IFT) Candidate Model',
    description: 'Mathematical derivation of electromagnetic wave coupling modes in high-Q resonant chambers with moving plasma boundary.',
    status: 'Validated',
    targetDate: 'Q4 2024',
    githubIssueUrl: 'https://github.com/Axiom-Zeta-Innovations-LLC/ust-mmurm-open-core/issues/4'
  },
  {
    id: 'm11',
    projectId: 'propulsion',
    stage: 'Computational Modeling',
    title: 'Phase 1 Open Conservation Law Simulation Suite',
    description: 'Python / NumPy open numerical simulation verifying Poynting flux, particle acceleration, and thermal dissipation.',
    status: 'In progress',
    targetDate: 'Q1 2025',
    githubIssueUrl: 'https://github.com/Axiom-Zeta-Innovations-LLC/ust-mmurm-open-core'
  },
  {
    id: 'm12',
    projectId: 'propulsion',
    stage: 'Experimental Design',
    title: 'Independent Vacuum Facility Replication Protocol',
    description: 'Standardized test procedure for measuring thrust stand tare forces, RF leakage, and true plasma impulse in vacuum.',
    status: 'Under review',
    targetDate: 'Q2 2025'
  },
  {
    id: 'm13',
    projectId: 'propulsion',
    stage: 'Independent Validation',
    title: 'Third-Party Vacuum Chamber Facility Trials',
    description: 'Execution of Phase 1 open protocol at an independent accredited university electric propulsion laboratory.',
    status: 'Planned',
    targetDate: 'Q4 2025'
  }
];

export const INITIAL_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-01',
    title: 'SetSilk Bio-C: Gradient Composite Architecture for Tactile Sensing Patches in Soft Robotics',
    authors: ['Anthony Rene Castro'],
    date: '2024-08-14',
    revision: 'Rev 1.2',
    abstract: 'We introduce the SetSilk Bio-C reference architecture, a multi-layer gradient composite designed to integrate structural compliance, distributed piezoresistive sensing, and hysteretic state retention in a monolithic 10 cm × 10 cm footprint. By combining silk-fibroin derived biopolymers with a percolating network of conductive polymers and carbon nanotubes, the architecture establishes 16–64 discrete sensing nodes capable of resolving multi-touch contacts and transient overpressure regimes without rigid ceramic transducer stacks.',
    projectId: 'harmonium',
    projectName: 'Harmonium Materials',
    category: 'Materials Science',
    status: 'Approved Open Release',
    license: 'CC BY-NC-SA 4.0',
    doi: 'Pending registration (Open Pre-print)',
    githubUrl: 'https://github.com/Axiom-Zeta-Innovations-LLC/harmonium-setsilk-sim',
    isApprovedForRelease: true
  },
  {
    id: 'pub-02',
    title: 'Interplayed Field Theory (IFT) & Waveform Bridging: Mathematical Formulations for Resonant Plasma Cavities',
    authors: ['Anthony Rene Castro'],
    date: '2024-06-20',
    revision: 'Rev 0.9 (Phase 1 Baseline)',
    abstract: 'This technical monograph presents the mathematical framework of Interplayed Field Theory (IFT) applied to radiofrequency-driven argon plasma discharges in tuned electromagnetic resonators. We investigate Waveform Bridging (WFB) mechanisms and rigorously formulate the coupled Maxwell-Boltzmann system to ensure absolute conservation of energy and linear momentum, eliminating non-physical reactionless solutions.',
    projectId: 'propulsion',
    projectName: 'UST–MMURM Propulsion',
    category: 'Propulsion',
    status: 'Approved Open Release',
    license: 'CC BY-NC 4.0',
    githubUrl: 'https://github.com/Axiom-Zeta-Innovations-LLC/ust-mmurm-open-core',
    isApprovedForRelease: true
  },
  {
    id: 'pub-03',
    title: 'UST-MMURM Conservation Law Benchmarks: Energy and Momentum Accounting in RF-Driven Magnetoplasmas',
    authors: ['Anthony Rene Castro'],
    date: '2024-09-02',
    revision: 'Rev 1.0',
    abstract: 'A formal verification suite and computational protocol for evaluating electric propulsion candidates against strict thermodynamic and conservation laws. Provides open Python simulation code to audit RF input power, thermal losses, electromagnetic cavity tare forces, and directed ion kinetic energy in magnetic nozzle geometries.',
    projectId: 'propulsion',
    projectName: 'UST–MMURM Propulsion',
    category: 'Simulation',
    status: 'Approved Open Release',
    license: 'MIT Open Model',
    githubUrl: 'https://github.com/Axiom-Zeta-Innovations-LLC/ust-mmurm-open-core',
    isApprovedForRelease: true
  },
  {
    id: 'pub-04',
    title: 'SynaptiGel Research Scope and Preliminary Materials Framework',
    authors: ['Anthony Rene Castro'],
    date: '2024-10-18',
    revision: 'Rev 0.3',
    abstract: 'A preliminary programmatic overview establishing the research boundaries, material candidate spaces, and characterization methods for synthetic bio-inspired hydrogel networks. Identifies key experimental questions in ionotronic signaling and provides an open intake framework for university partners prior to full manuscript release.',
    projectId: 'synaptigel',
    projectName: 'SynaptiGel',
    category: 'Biomaterials',
    status: 'Preliminary Whitepaper',
    license: 'Open Evaluation Draft',
    isApprovedForRelease: true
  },
  {
    id: 'pub-05',
    title: 'Finite-Element Analysis of Strain-Partitioning in Gradient Fiber-Reinforced Sensor Matrices',
    authors: ['Anthony Rene Castro'],
    date: '2024-10-29',
    revision: 'Rev 1.1',
    abstract: 'Numerical analysis investigating strain transmission across three discrete modulus zones within a 10 cm × 10 cm elastomeric patch. Demonstrates how structural gradient transitions prevent stress concentrations at embedded sensor boundaries during cyclic shear and normal mechanical loading.',
    projectId: 'harmonium',
    projectName: 'Harmonium Materials',
    category: 'Engineering',
    status: 'Open Technical Note',
    license: 'CC BY-NC-SA 4.0',
    githubUrl: 'https://github.com/Axiom-Zeta-Innovations-LLC/harmonium-setsilk-sim',
    isApprovedForRelease: true
  }
];

export const COLLABORATION_CATEGORIES = [
  'Independent Researcher',
  'University or Academic Laboratory',
  'Materials Scientist / Polymer Chemist',
  'Plasma Physicist / Electromagnetics Specialist',
  'Computational Scientist / Numerical Modeler',
  'Software Engineer / Open-Source Contributor',
  'Robotics Engineer / Haptics Specialist',
  'Scientific Reviewer / Peer Auditor',
  'Research Institution / Test Facility',
  'Industry Technology Partner'
];
