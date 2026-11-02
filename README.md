# AXIOM ZETA INNOVATIONS | OPEN RESEARCH PLATFORM

> **"Open Knowledge. Collaborative Science. Measurable Progress."**

**Organization:** Axiom Zeta Innovations LLC  
**Research Director & Founder:** Anthony Rene Castro  
**GitHub Organization:** [https://github.com/Axiom-Zeta-Innovations-LLC](https://github.com/Axiom-Zeta-Innovations-LLC)  
**Company Website:** [https://axiomzetainnovations.com](https://axiomzetainnovations.com)  

---

## 1. Executive Overview

The Axiom Zeta Innovations Open Research Platform showcases three founding interdisciplinary scientific research programs. It provides researchers, engineers, and academic partners with access to open reference architectures, numerical simulation benchmarks, publication libraries, and collaboration pathways:

1. **Harmonium — The Intelligent Materials Research Program (AZ-MAT-01)**
   - *Focus:* Structural materials capable of distributed sensing, history-dependent response, and integrated mechanical functionality.
   - *Reference Architecture:* SetSilk Bio-C (silk-derived gradient composite structures with PEDOT:PSS conductive polymer networks, carbon sensing domains, and hysteretic state retention).
   - *Target Prototype:* 10 cm × 10 cm robotic sensing patch with 16–64 discrete sensing nodes.
   - *Scientific Boundary:* Proposed research framework under active computational modeling.

2. **SynaptiGel — Bio-Inspired Materials Research (AZ-BIO-02)**
   - *Focus:* Ionotronic and biomimetic polymeric hydrogel matrices for adaptive electromechanical interfaces.
   - *Status:* Preliminary research profile under active manuscript intake.
   - *Scientific Boundary:* Focuses on fundamental polymer mechanics and ion transport. Contains no unsubstantiated pharmacological, medical, or clinical efficacy claims.

3. **UST–MMURM — Resonant Plasma Propulsion Research (AZ-PROP-03)**
   - *Focus:* RF-driven argon plasma confinement, resonant electromagnetic coupling, and magnetic nozzle physics.
   - *Four-Phase Architecture:* Phase 1 (Open Research Foundation), Phase 2 (Advanced Resonant Coupling - Proprietary), Phase 3 (Integrated Architecture - Proprietary), Phase 4 (Scale-Up - Proprietary).
   - *Scientific Guardrails:* Explicitly enforces conservation of energy and linear momentum. Rejects non-physical reactionless drive and net-energy claims. All experimental metrics marked *"Data pending experimental validation"*.

---

## 2. Interactive Simulation Modules

- **Triad Interconnected Domains (Hero):** Interactive real-time orbital visualization showing the interdisciplinary connections between Materials, Bio-Systems, and Propulsion without implying unproven technological dependencies.
- **SetSilk Bio-C Tri-Layer Cross-Section:** Interactive layered-material diagram with three selectable zones (Zone 1: Compliant Structural Layer, Zone 2: Sensing & Memory Layer, Zone 3: Protective Outer Layer).
- **8 × 8 Tactile Sensing Array Simulator:** 64-node simulation of the 10 cm × 10 cm patch with touch pressure, spatial gradient spread, hysteretic recovery decay, and real-time $\Delta R/R_0$ readout.
- **UST Resonant Plasma Chamber Simulator:** Real-time controls for RF input power (13.56 MHz), magnetic nozzle field strength, and argon mass flow, demonstrating qualitative shifts in nozzle divergence and electron temperature ($T_e$).
- **Scientific Validation & Accounting Dashboard:** Formal energy and linear momentum balance equations with experimental diagnostic verification matrices.
- **Searchable Publication Library:** Document library with category filters, citation generators (APA / BibTeX), and text monograph export.
- **7-Stage Public Research Roadmap:** Visual milestone tracking with status tags (*Planned*, *In progress*, *Under review*, *Validated*, *Blocked*) and GitHub issue links.
- **Admin Data Console:** In-memory configuration editor and JSON schema exporter.

---

## 3. Technology Stack

- **Framework:** React 19 with TypeScript
- **Bundler:** Vite
- **Styling:** Tailwind CSS with custom scientific dark-mode palette (`#080D18` Midnight, `#121B2B` Graphite, `#00D9FF` Electric Cyan, `#875BFF` Violet)
- **Typography:** Space Grotesk (Headings), Inter (Body), JetBrains Mono (Data & Telemetry)
- **Icons:** Lucide React
- **Animations:** HTML5 Canvas, Framer Motion, and CSS transitions

---

## 4. Local Development

To run the application locally:

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# The application runs at http://localhost:3000
```

To compile and verify the build:

```bash
npm run build
```

---

## 5. Deployment Instructions (Vercel)

The platform is designed as a standard Vite React single-page application and deploys seamlessly to Vercel:

1. Push the repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Axiom Zeta Open Research Platform"
   git remote add origin https://github.com/Axiom-Zeta-Innovations-LLC/open-research-platform.git
   git push -u origin main
   ```
2. In the [Vercel Dashboard](https://vercel.com/):
   - Click **Add New Project** and select your GitHub repository.
   - **Framework Preset:** Select `Vite`.
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
3. Click **Deploy**. Vercel will build and assign a global CDN URL with automatic HTTPS and instant edge distribution.

---

## 6. Open Science & Intellectual Property Policy

Axiom Zeta Innovations LLC strictly distinguishes between:
- **Tier I (Open Research):** Baseline mathematical models, open simulation code, replication protocols, and pre-print monographs released under Creative Commons or MIT licenses.
- **Tier II (Proprietary Engineering):** Specific catalyst ratios, high-temperature coil windings, cavity Q optimization, and commercial flight hardware.

---

## 7. Contact & Collaboration

Independent researchers, university laboratories, and propulsion test facilities are invited to submit collaboration inquiries directly to:

- **Research Desk:** `anthony.castro@axiomzetainnovations.com`
- **GitHub Discussions:** [https://github.com/orgs/Axiom-Zeta-Innovations-LLC/discussions](https://github.com/orgs/Axiom-Zeta-Innovations-LLC/discussions)
