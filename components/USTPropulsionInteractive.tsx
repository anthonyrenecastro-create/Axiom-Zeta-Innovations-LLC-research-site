/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - UST–MMURM Propulsion Interactive Demonstrations
*/

import React, { useState, useRef, useEffect } from 'react';
import { Zap, Gauge, AlertTriangle, ShieldCheck, CheckCircle2, Sliders, Lock, Unlock, HelpCircle } from 'lucide-react';

export const USTPlasmaVisualization: React.FC = () => {
  // Control States
  const [rfPowerKW, setRfPowerKW] = useState<number>(2.5); // 0.5 to 5.0 kW
  const [magneticFieldT, setMagneticFieldT] = useState<number>(0.8); // 0.1 to 1.5 T
  const [flowSccm, setFlowSccm] = useState<number>(25); // 5 to 50 sccm Argon

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Qualitative simulation derived values
  const estimatedTe = (2.1 + (rfPowerKW / 5.0) * 4.2).toFixed(2); // eV
  const nozzleDivergenceDeg = (38 - (magneticFieldT / 1.5) * 22).toFixed(1); // degrees
  const coilCurrentAmps = (rfPowerKW * 12.8).toFixed(1); // A
  const estimatedIonization = (15 + (rfPowerKW / 5.0) * 35 * (magneticFieldT / 1.5)).toFixed(1); // %

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 360);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    let t = 0;

    const render = () => {
      t += 0.03;
      ctx.clearRect(0, 0, width, height);

      const centerY = height / 2;
      const chamberLeft = 50;
      const chamberWidth = width * 0.42;
      const chamberHeight = 110;
      const chamberRight = chamberLeft + chamberWidth;

      // 1. Draw Background Grid
      ctx.strokeStyle = 'rgba(220, 232, 243, 0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // 2. Draw Magnetic Field Lines (Solenoiod + Expanding Nozzle)
      const fieldStrengthNorm = magneticFieldT / 1.5;
      const numLines = 6;
      ctx.lineWidth = 1.2;

      for (let i = 1; i <= numLines; i++) {
        const offset = (i / numLines) * (chamberHeight / 2 - 8);
        const divergence = (38 - fieldStrengthNorm * 22) * (Math.PI / 180);

        // Top line
        ctx.beginPath();
        ctx.moveTo(chamberLeft - 20, centerY - offset);
        // Throat
        ctx.bezierCurveTo(
          chamberLeft + chamberWidth * 0.6,
          centerY - offset * 0.9,
          chamberRight,
          centerY - offset * 0.8,
          width - 30,
          centerY - offset - Math.tan(divergence) * (width - chamberRight) * 0.6
        );
        ctx.strokeStyle = `rgba(0, 217, 255, ${0.12 + fieldStrengthNorm * 0.25})`;
        ctx.stroke();

        // Bottom line
        ctx.beginPath();
        ctx.moveTo(chamberLeft - 20, centerY + offset);
        ctx.bezierCurveTo(
          chamberLeft + chamberWidth * 0.6,
          centerY + offset * 0.9,
          chamberRight,
          centerY + offset * 0.8,
          width - 30,
          centerY + offset + Math.tan(divergence) * (width - chamberRight) * 0.6
        );
        ctx.stroke();
      }

      // 3. Draw Quartz Chamber Body
      ctx.strokeStyle = 'rgba(220, 232, 243, 0.4)';
      ctx.lineWidth = 2;
      ctx.fillStyle = 'rgba(18, 27, 43, 0.5)';
      ctx.fillRect(chamberLeft, centerY - chamberHeight / 2, chamberWidth, chamberHeight);
      ctx.strokeRect(chamberLeft, centerY - chamberHeight / 2, chamberWidth, chamberHeight);

      // Gas injector at left
      ctx.fillStyle = '#273854';
      ctx.fillRect(chamberLeft - 25, centerY - 25, 25, 50);
      ctx.strokeStyle = '#00D9FF';
      ctx.strokeRect(chamberLeft - 25, centerY - 25, 25, 50);

      // 4. Draw RF Plasma Discharge Column (Quartz Interior)
      const powerNorm = rfPowerKW / 5.0;
      const plasmaAlpha = 0.4 + powerNorm * 0.5;

      const plasmaGrad = ctx.createLinearGradient(chamberLeft, centerY, chamberRight, centerY);
      plasmaGrad.addColorStop(0, `rgba(135, 91, 255, ${plasmaAlpha * 0.8})`);
      plasmaGrad.addColorStop(0.5, `rgba(0, 217, 255, ${plasmaAlpha})`);
      plasmaGrad.addColorStop(1, `rgba(135, 91, 255, ${plasmaAlpha * 0.9})`);

      ctx.fillStyle = plasmaGrad;
      const plasmaH = (chamberHeight - 24) * (0.6 + fieldStrengthNorm * 0.35);
      ctx.beginPath();
      ctx.roundRect(chamberLeft + 10, centerY - plasmaH / 2, chamberWidth - 10, plasmaH, 12);
      ctx.fill();

      // High-intensity core filament
      const coreH = plasmaH * 0.35;
      const coreGrad = ctx.createLinearGradient(chamberLeft, centerY, chamberRight, centerY);
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      coreGrad.addColorStop(1, 'rgba(0, 217, 255, 0.8)');
      ctx.fillStyle = coreGrad;
      ctx.fillRect(chamberLeft + 20, centerY - coreH / 2 + Math.sin(t * 3) * 2, chamberWidth - 20, coreH);

      // 5. Draw RF Helical Coils (Copper coils surrounding quartz)
      const numCoils = 7;
      const coilSpacing = (chamberWidth - 60) / numCoils;
      ctx.strokeStyle = '#D97706'; // copper
      ctx.lineWidth = 5;
      for (let c = 0; c < numCoils; c++) {
        const cx = chamberLeft + 30 + c * coilSpacing;
        ctx.beginPath();
        ctx.moveTo(cx, centerY - chamberHeight / 2 - 8);
        ctx.lineTo(cx + 8, centerY + chamberHeight / 2 + 8);
        ctx.stroke();
      }

      // 6. Draw Magnetic Nozzle Rings (Throat Coil)
      ctx.strokeStyle = '#00D9FF';
      ctx.lineWidth = 6;
      ctx.strokeRect(chamberRight - 10, centerY - chamberHeight / 2 - 16, 16, chamberHeight + 32);

      // 7. Draw Directed Plasma Exhaust Plume
      const exhaustLen = width - chamberRight;
      const divRad = (Number(nozzleDivergenceDeg) * Math.PI) / 180;
      const exhaustSpread = Math.tan(divRad) * exhaustLen;

      const plumeGrad = ctx.createRadialGradient(
        chamberRight,
        centerY,
        10,
        chamberRight + exhaustLen * 0.7,
        centerY,
        exhaustSpread * 1.3
      );
      plumeGrad.addColorStop(0, `rgba(0, 217, 255, ${0.8 * powerNorm + 0.2})`);
      plumeGrad.addColorStop(0.3, `rgba(135, 91, 255, ${0.6 * powerNorm + 0.1})`);
      plumeGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = plumeGrad;
      ctx.beginPath();
      ctx.moveTo(chamberRight, centerY - 20);
      ctx.lineTo(width - 20, centerY - exhaustSpread);
      ctx.lineTo(width - 20, centerY + exhaustSpread);
      ctx.lineTo(chamberRight, centerY + 20);
      ctx.closePath();
      ctx.fill();

      // Exhaust particle streams
      const particleCount = Math.floor(flowSccm * 0.8);
      ctx.fillStyle = '#F3F7FF';
      for (let p = 0; p < particleCount; p++) {
        const prog = ((t * 2 + p * 0.2) % 1);
        const px = chamberRight + prog * exhaustLen;
        const spreadAtPx = (px - chamberRight) * Math.tan(divRad);
        const py = centerY + (Math.sin(p * 37 + t) * spreadAtPx * 0.8);

        ctx.beginPath();
        ctx.arc(px, py, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Labels on canvas
      ctx.font = '500 10px "Space Grotesk", sans-serif';
      ctx.fillStyle = '#8B9BB4';
      ctx.textAlign = 'left';
      ctx.fillText('INJECTOR (Ar)', chamberLeft - 35, centerY - 32);
      ctx.fillText('RF HELICAL COUPLER (13.56 MHz)', chamberLeft + 25, centerY - chamberHeight / 2 - 20);
      ctx.fillText('MAGNETIC NOZZLE THROAT', chamberRight - 40, centerY - chamberHeight / 2 - 24);
      ctx.fillText('SUPERSONIC EXHAUST PLUME', chamberRight + 50, centerY - 60);

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [rfPowerKW, magneticFieldT, flowSccm, nozzleDivergenceDeg]);

  return (
    <div className="bg-graphite-card border border-graphite-border rounded-xl p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-graphite-border">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-electric mb-1">Experimental Chamber Concept</div>
          <h3 className="text-lg font-display font-semibold text-soft-white">Resonant RF Plasma & Magnetic Nozzle Visualization</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-cyan-electric px-2.5 py-1 bg-cyan-electric/10 border border-cyan-electric/30 rounded">
            QUALITATIVE SIMULATION
          </span>
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div className="relative w-full h-[280px] md:h-[340px] bg-midnight rounded-xl border border-graphite-border overflow-hidden mb-6">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute bottom-3 left-3 text-[10px] font-mono text-silver-muted/80 bg-midnight/80 px-2.5 py-1 rounded border border-graphite-border">
          CONFINEMENT TOPOLOGY: AXISYMMETRIC B-FIELD
        </div>
      </div>

      {/* Interactive Controls & Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sliders Column */}
        <div className="lg:col-span-7 space-y-4 p-4 bg-graphite-surface rounded-lg border border-graphite-border">
          <div className="text-xs font-mono text-silver-muted uppercase flex items-center justify-between pb-2 border-b border-graphite-border">
            <span className="flex items-center gap-1.5">
              <Sliders size={13} className="text-cyan-electric" />
              <span>Simulated Input Parameters</span>
            </span>
            <span className="text-[11px] text-cyan-electric">Adjust to observe qualitative plume dynamics</span>
          </div>

          {/* RF Power */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <label htmlFor="rf-power-slider" className="text-silver-metallic">RF Input Power (13.56 MHz)</label>
              <span className="font-bold text-cyan-electric tabular-nums">{rfPowerKW.toFixed(1)} kW</span>
            </div>
            <input
              id="rf-power-slider"
              type="range"
              min="0.5"
              max="5.0"
              step="0.1"
              value={rfPowerKW}
              onChange={(e) => setRfPowerKW(Number(e.target.value))}
              className="w-full h-1.5 bg-graphite-border rounded-lg appearance-none cursor-pointer accent-cyan-electric"
            />
          </div>

          {/* Magnetic Field */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <label htmlFor="b-field-slider" className="text-silver-metallic">Magnetic Nozzle Field (B₀)</label>
              <span className="font-bold text-cyan-electric tabular-nums">{magneticFieldT.toFixed(2)} Tesla</span>
            </div>
            <input
              id="b-field-slider"
              type="range"
              min="0.1"
              max="1.5"
              step="0.05"
              value={magneticFieldT}
              onChange={(e) => setMagneticFieldT(Number(e.target.value))}
              className="w-full h-1.5 bg-graphite-border rounded-lg appearance-none cursor-pointer accent-cyan-electric"
            />
          </div>

          {/* Propellant Flow */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <label htmlFor="propellant-flow-slider" className="text-silver-metallic">Argon Propellant Mass Flow</label>
              <span className="font-bold text-cyan-electric tabular-nums">{flowSccm} sccm</span>
            </div>
            <input
              id="propellant-flow-slider"
              type="range"
              min="5"
              max="50"
              step="1"
              value={flowSccm}
              onChange={(e) => setFlowSccm(Number(e.target.value))}
              className="w-full h-1.5 bg-graphite-border rounded-lg appearance-none cursor-pointer accent-cyan-electric"
            />
          </div>
        </div>

        {/* Qualitative Telemetry Column */}
        <div className="lg:col-span-5 p-4 bg-midnight rounded-lg border border-graphite-border space-y-3">
          <div className="text-xs font-mono text-cyan-electric uppercase pb-2 border-b border-graphite-border flex items-center justify-between">
            <span>QUALITATIVE READOUT</span>
            <span className="text-silver-muted text-[10px]">SIMULATED</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
            <div className="p-2 bg-graphite-card rounded border border-graphite-border">
              <span className="text-[10px] text-silver-muted block">Nozzle Divergence</span>
              <span className="text-base font-bold text-soft-white tabular-nums">{nozzleDivergenceDeg}°</span>
            </div>
            <div className="p-2 bg-graphite-card rounded border border-graphite-border">
              <span className="text-[10px] text-silver-muted block">Est. Electron Temp (T_e)</span>
              <span className="text-base font-bold text-cyan-electric tabular-nums">{estimatedTe} eV</span>
            </div>
            <div className="p-2 bg-graphite-card rounded border border-graphite-border">
              <span className="text-[10px] text-silver-muted block">Coil RF Current</span>
              <span className="text-base font-bold text-soft-white tabular-nums">{coilCurrentAmps} A</span>
            </div>
            <div className="p-2 bg-graphite-card rounded border border-graphite-border">
              <span className="text-[10px] text-silver-muted block">Est. Ionization Rate</span>
              <span className="text-base font-bold text-violet-accent tabular-nums">{estimatedIonization}%</span>
            </div>
          </div>

          <div className="p-2.5 bg-graphite/40 rounded border border-graphite-border text-[11px] text-silver-muted flex items-start gap-2">
            <AlertTriangle size={14} className="text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Scientific Disclaimer:</strong> This visual demonstration is conceptual and illustrative. It does not represent an integrated plasma solver and makes no claims of reactionless thrust or unvalidated propulsion efficiency.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- SCIENTIFIC VALIDATION AREA (CONSERVATION LAWS & DATA PENDING) ---
export const USTValidationDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'conservation' | 'measurements' | 'replication'>('conservation');

  return (
    <div className="bg-graphite-card border border-graphite-border rounded-xl p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-graphite-border">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-electric mb-1">Scientific Integrity Framework</div>
          <h3 className="text-lg font-display font-semibold text-soft-white">Rigorous Empirical Validation & Accounting</h3>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 p-1 bg-graphite rounded-lg border border-graphite-border text-xs font-mono">
          <button
            onClick={() => setActiveTab('conservation')}
            className={`px-3 py-1.5 rounded transition-all ${activeTab === 'conservation' ? 'bg-cyan-electric/15 text-cyan-electric font-semibold' : 'text-silver-muted hover:text-soft-white'}`}
          >
            Conservation Laws
          </button>
          <button
            onClick={() => setActiveTab('measurements')}
            className={`px-3 py-1.5 rounded transition-all ${activeTab === 'measurements' ? 'bg-cyan-electric/15 text-cyan-electric font-semibold' : 'text-silver-muted hover:text-soft-white'}`}
          >
            Physical Parameters
          </button>
          <button
            onClick={() => setActiveTab('replication')}
            className={`px-3 py-1.5 rounded transition-all ${activeTab === 'replication' ? 'bg-cyan-electric/15 text-cyan-electric font-semibold' : 'text-silver-muted hover:text-soft-white'}`}
          >
            Replication Protocol
          </button>
        </div>
      </div>

      {/* Tab 1: Conservation Laws */}
      {activeTab === 'conservation' && (
        <div className="space-y-6">
          <p className="text-sm text-silver-metallic leading-relaxed">
            All theoretical models within UST–MMURM are strictly bounded by established thermodynamic and physical conservation laws. Axiom Zeta does not entertain claims of reactionless drive, anomalous vacuum energy extraction, or broken symmetry without independent, calibrated confirmation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-graphite-surface rounded-lg border border-graphite-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-cyan-electric uppercase tracking-wider">Audit Item 01</span>
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                  <ShieldCheck size={13} /> Enforced
                </span>
              </div>
              <h4 className="text-sm font-semibold text-soft-white font-display mb-1">Conservation of Energy</h4>
              <p className="text-xs text-silver-muted leading-relaxed">
                Total RF power input (P_RF) is audited against plasma ionization energy, ion kinetic exhaust, electromagnetic radiation loss, and chamber wall thermal dissipation:
                <code className="block mt-2 p-2 bg-midnight rounded text-[11px] font-mono text-cyan-electric">
                  P_RF = P_ionization + P_exhaust + P_radiation + P_thermal
                </code>
              </p>
            </div>

            <div className="p-4 bg-graphite-surface rounded-lg border border-graphite-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-cyan-electric uppercase tracking-wider">Audit Item 02</span>
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                  <ShieldCheck size={13} /> Enforced
                </span>
              </div>
              <h4 className="text-sm font-semibold text-soft-white font-display mb-1">Conservation of Linear Momentum</h4>
              <p className="text-xs text-silver-muted leading-relaxed">
                Apparent thrust must equal the integrated exhaust momentum flux plus electromagnetic field momentum. Tare forces from cable heating and asymmetric RF reflection are rigorously isolated:
                <code className="block mt-2 p-2 bg-midnight rounded text-[11px] font-mono text-cyan-electric">
                  F_thrust = ∮ (ρ v v + p) · dA + d/dt ∫ (ε₀ E × B) dV
                </code>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Measurements Status ("Data pending experimental validation") */}
      {activeTab === 'measurements' && (
        <div className="space-y-4">
          <p className="text-sm text-silver-metallic leading-relaxed">
            To ensure complete empirical accountability, all performance metrics maintain explicit data-provenance status tags. No metric is marked validated until physical trials conclude at accredited facilities.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border border-graphite-border">
              <thead className="bg-midnight text-silver-muted uppercase border-b border-graphite-border">
                <tr>
                  <th className="p-3">Physical Metric</th>
                  <th className="p-3">Diagnostic Tool</th>
                  <th className="p-3">Theoretical Prediction</th>
                  <th className="p-3">Empirical Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-graphite-border bg-graphite-surface/50 text-silver-metallic">
                <tr>
                  <td className="p-3 font-semibold text-soft-white">Plasma Electron Density (n_e)</td>
                  <td className="p-3">Quadruple Langmuir Probe</td>
                  <td className="p-3">1.2 × 10¹⁸ m⁻³</td>
                  <td className="p-3 text-amber-400">Data pending experimental validation</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-soft-white">Electron Temperature (T_e)</td>
                  <td className="p-3">Optical Emission Spectroscopy</td>
                  <td className="p-3">3.5 – 5.8 eV</td>
                  <td className="p-3 text-amber-400">Data pending experimental validation</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-soft-white">RF Cavity Quality Factor (Q)</td>
                  <td className="p-3">Vector Network Analyzer (VNA)</td>
                  <td className="p-3">Q₀ ≈ 4,200 (Unloaded)</td>
                  <td className="p-3 text-amber-400">Data pending experimental validation</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-soft-white">Directed Exhaust Velocity (v_ex)</td>
                  <td className="p-3">Retarding Potential Analyzer (RPA)</td>
                  <td className="p-3">18 – 32 km/s (Argon)</td>
                  <td className="p-3 text-amber-400">Data pending experimental validation</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-soft-white">Specific Impulse (I_sp)</td>
                  <td className="p-3">Calibrated Torsion Balance</td>
                  <td className="p-3">1,800 – 3,200 s</td>
                  <td className="p-3 text-amber-400">Data pending experimental validation</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Replication Protocol */}
      {activeTab === 'replication' && (
        <div className="space-y-4 text-xs text-silver-metallic leading-relaxed">
          <p>
            Phase 1 provides an open replication blueprint for independent academic and research laboratories equipped with vacuum chambers (≤ 10⁻⁵ Torr) and 13.56 MHz RF power supplies.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 bg-graphite-surface rounded border border-graphite-border">
              <span className="font-mono text-cyan-electric block mb-1">01. Tare Isolation</span>
              <p className="text-silver-muted text-[11px]">
                Operate RF cavity at full forward power with non-ionizing gas load to quantify thermal expansion and Lorentz cable interactions on the thrust stand.
              </p>
            </div>
            <div className="p-3 bg-graphite-surface rounded border border-graphite-border">
              <span className="font-mono text-cyan-electric block mb-1">02. Closed Calorimetry</span>
              <p className="text-silver-muted text-[11px]">
                Chamber cooling loops instrumented with calibrated RTD sensors to account for all dissipated thermal watts across test duration.
              </p>
            </div>
            <div className="p-3 bg-graphite-surface rounded border border-graphite-border">
              <span className="font-mono text-cyan-electric block mb-1">03. Open Data Logging</span>
              <p className="text-silver-muted text-[11px]">
                Standardized HDF5 data format for time-series Langmuir traces, RF reflections, and thrust stand displacement curves uploaded to public repository.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
