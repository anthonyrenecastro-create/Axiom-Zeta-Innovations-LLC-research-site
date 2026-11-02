/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - Harmonium Interactive Demonstrations
*/

import React, { useState, useEffect } from 'react';
import { Layers, Activity, RotateCcw, Info, Sliders, Shield, Zap } from 'lucide-react';

// --- ZONE DATA FOR LAYER DIAGRAM ---
interface LayerZone {
  id: number;
  name: string;
  category: string;
  thickness: string;
  modulus: string;
  proposedConstituents: string[];
  proposedFunctions: string[];
  electricalProperties: string;
  color: string;
  borderColor: string;
}

const ZONES: LayerZone[] = [
  {
    id: 3,
    name: 'Zone 3: Protective Outer Layer',
    category: 'Environmental & Tribological Passivation',
    thickness: '40 – 80 μm',
    modulus: '12 – 25 MPa',
    proposedConstituents: [
      'Cross-linked siloxane-modified silk fibroin film',
      'Hydrophobic fluoropolymer nano-coatings',
      'Elastomeric encapsulation blend'
    ],
    proposedFunctions: [
      'Isolate internal conductive networks from moisture and ambient oxidative degradation',
      'Provide mechanical shear and abrasion resistance during robotic contact cycling',
      'Prevent ion leakage from interior ionotronic electrolyte domains'
    ],
    electricalProperties: 'Dielectric insulation (Resistivity > 10^12 Ω·cm)',
    color: 'from-cyan-900/40 to-slate-900/60',
    borderColor: 'border-cyan-500/50'
  },
  {
    id: 2,
    name: 'Zone 2: Sensing and Memory Layer',
    category: 'Piezoresistive & Hysteretic Transduction',
    thickness: '150 – 250 μm',
    modulus: '1.2 – 3.5 MPa (Gradient compliance)',
    proposedConstituents: [
      'Interpenetrating PEDOT:PSS conductive polymer pathways',
      'Percolating multi-walled carbon nanotube (MWCNT) networks',
      'Ionic liquid / ionic hydrogel sub-micellar domains',
      'Redox-active polyaniline / quinone hysteretic complexes'
    ],
    proposedFunctions: [
      'Translate compressive strain into localized volumetric resistance changes (ΔR/R0)',
      'Provide analog state retention / overload memory through hysteretic redox or ion reconfiguration',
      'Support multi-nodal spatial mapping across 16–64 discrete electrode intersections'
    ],
    electricalProperties: 'Semiconducting / percolating conductor (Base resistance ~100–500 Ω/sq)',
    color: 'from-violet-900/50 to-cyan-900/40',
    borderColor: 'border-violet-500/60'
  },
  {
    id: 1,
    name: 'Zone 1: Compliant Structural Layer',
    category: 'Substrate & Load Redistribution',
    thickness: '600 – 900 μm',
    modulus: '0.4 – 1.0 MPa (Ultra-compliant biological match)',
    proposedConstituents: [
      'Regenerated Antheraea pernyi / Bombyx mori silk fibroin sponges',
      'Bio-compatible polyurethane / polydimethylsiloxane interpenetrating networks',
      'Gradient porosity elastomeric base'
    ],
    proposedFunctions: [
      'Conform intimately to 3D curved robotic appendages and soft robotic effectors',
      'Absorb shock deflection and dissipate peak mechanical impact energy',
      'Provide strain-relief backing to prevent delamination during high-cycle bending'
    ],
    electricalProperties: 'Passive structural elastomer (Non-conductive, low loss tangent)',
    color: 'from-slate-900/80 to-graphite-card',
    borderColor: 'border-slate-600/50'
  }
];

export const HarmoniumLayerDiagram: React.FC = () => {
  const [selectedZoneId, setSelectedZoneId] = useState<number>(2);
  const activeZone = ZONES.find((z) => z.id === selectedZoneId) || ZONES[1];

  return (
    <div className="bg-graphite-card border border-graphite-border rounded-xl p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-graphite-border">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-electric mb-1">SetSilk Bio-C Architecture</div>
          <h3 className="text-lg font-display font-semibold text-soft-white">Conceptual Layered-Material Diagram</h3>
        </div>
        <div className="text-xs font-mono text-silver-muted px-2.5 py-1 bg-graphite-surface rounded border border-graphite-border">
          Interactive Cross-Section Specifier
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 3D-styled Layer Stack */}
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs text-silver-muted mb-3 font-mono">
            SELECT A LAYER ZONE TO INSPECT CONSTITUENTS AND FUNCTIONS:
          </p>

          {ZONES.map((zone) => {
            const isSelected = selectedZoneId === zone.id;
            return (
              <div
                key={zone.id}
                onClick={() => setSelectedZoneId(zone.id)}
                className={`cursor-pointer rounded-lg p-4 border transition-all ${
                  isSelected
                    ? `${zone.borderColor} bg-graphite-surface shadow-lg`
                    : 'border-graphite-border bg-graphite/60 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm font-semibold font-display ${isSelected ? 'text-soft-white' : 'text-silver-metallic'}`}>
                    {zone.name}
                  </span>
                  <span className="text-xs font-mono text-silver-muted">
                    {zone.thickness}
                  </span>
                </div>
                <div className="text-xs text-silver-muted">
                  {zone.category}
                </div>

                {/* Layer cross-section representation */}
                <div
                  className={`mt-3 h-4 rounded w-full bg-gradient-to-r ${zone.color} border ${
                    isSelected ? 'border-cyan-electric/80' : 'border-graphite-border'
                  }`}
                />
              </div>
            );
          })}

          <div className="p-3 bg-graphite/40 border border-graphite-border rounded text-[11px] text-silver-muted flex items-start gap-2">
            <Info size={14} className="text-cyan-electric shrink-0 mt-0.5" />
            <span>
              <strong>Note:</strong> All proposed layers are part of the SetSilk Bio-C reference research architecture. Structural properties are theoretical estimates for modeling.
            </span>
          </div>
        </div>

        {/* Right: Detailed Specification Card */}
        <div className="lg:col-span-7 bg-graphite-surface/90 border border-graphite-border rounded-lg p-6">
          <div className="flex items-center justify-between pb-3 border-b border-graphite-border mb-4">
            <div>
              <span className="text-xs font-mono text-cyan-electric uppercase tracking-wider">Detailed Specification</span>
              <h4 className="text-base font-semibold text-soft-white font-display mt-0.5">{activeZone.name}</h4>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-silver-muted block">Estimated Modulus</span>
              <span className="text-sm font-mono font-medium text-cyan-electric">{activeZone.modulus}</span>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <span className="font-mono text-silver-muted uppercase tracking-wider block mb-1">Electrical Transduction Envelope</span>
              <p className="text-silver-metallic bg-graphite/80 p-2.5 rounded border border-graphite-border font-mono">
                {activeZone.electricalProperties}
              </p>
            </div>

            <div>
              <span className="font-mono text-silver-muted uppercase tracking-wider block mb-1.5">Proposed Chemical Constituents</span>
              <ul className="space-y-1.5">
                {activeZone.proposedConstituents.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-silver-metallic">
                    <span className="text-cyan-electric text-xs mt-0.5">▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="font-mono text-silver-muted uppercase tracking-wider block mb-1.5">Proposed Functional Mechanisms</span>
              <ul className="space-y-1.5">
                {activeZone.proposedFunctions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-silver-metallic">
                    <span className="text-violet-accent text-xs mt-0.5">▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 8x8 TACTILE SENSING GRID SIMULATOR ---
export const HarmoniumSensingGrid: React.FC = () => {
  const GRID_SIZE = 8;
  const [gridValues, setGridValues] = useState<number[]>(() => new Array(GRID_SIZE * GRID_SIZE).fill(0));
  const [appliedPressure, setAppliedPressure] = useState<number>(65); // kPa
  const [selectedNode, setSelectedNode] = useState<{ row: number; col: number; val: number } | null>({ row: 3, col: 4, val: 65 });
  const [isHysteresisActive, setIsHysteresisActive] = useState<boolean>(true);

  // Apply touch at node with Gaussian spatial spread
  const applyTouchAt = (centerRow: number, centerCol: number, baseIntensity: number) => {
    setGridValues((prev) => {
      const next = [...prev];
      for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
          const distSq = (r - centerRow) ** 2 + (c - centerCol) ** 2;
          const spreadFactor = Math.exp(-distSq / 1.8);
          const add = baseIntensity * spreadFactor;
          const idx = r * GRID_SIZE + c;
          next[idx] = Math.min(100, Math.round(next[idx] + add));
        }
      }
      return next;
    });

    setSelectedNode({
      row: centerRow,
      col: centerCol,
      val: baseIntensity
    });
  };

  // Preset patterns
  const handlePreset = (pattern: 'single' | 'pinch' | 'shear' | 'overload') => {
    const next = new Array(GRID_SIZE * GRID_SIZE).fill(0);
    if (pattern === 'single') {
      applyTouchAt(3, 3, appliedPressure);
    } else if (pattern === 'pinch') {
      for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
          const d1 = (r - 2) ** 2 + (c - 2) ** 2;
          const d2 = (r - 5) ** 2 + (c - 5) ** 2;
          const v = 85 * Math.exp(-d1 / 1.5) + 85 * Math.exp(-d2 / 1.5);
          next[r * GRID_SIZE + c] = Math.min(100, Math.round(v));
        }
      }
      setGridValues(next);
      setSelectedNode({ row: 2, col: 2, val: 85 });
    } else if (pattern === 'shear') {
      for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
          const d = (r - 3) ** 2 + (c - c) * 0.2;
          const gradient = (c / 7) * 75 * Math.exp(-Math.abs(r - 3) / 1.2);
          next[r * GRID_SIZE + c] = Math.min(100, Math.round(gradient));
        }
      }
      setGridValues(next);
      setSelectedNode({ row: 3, col: 6, val: 72 });
    } else if (pattern === 'overload') {
      // Plastic saturation state testing hysteretic recovery
      for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
          const d = (r - 3.5) ** 2 + (c - 3.5) ** 2;
          next[r * GRID_SIZE + c] = d < 8 ? 100 : Math.round(50 * Math.exp(-d / 6));
        }
      }
      setGridValues(next);
      setSelectedNode({ row: 4, col: 4, val: 100 });
    }
  };

  // Gradual decay simulation (relaxation with hysteretic tail)
  useEffect(() => {
    const timer = setInterval(() => {
      setGridValues((prev) => {
        let changed = false;
        const next = prev.map((v) => {
          if (v <= 0) return 0;
          changed = true;
          // If hysteresis is active, decays slower at high saturation
          const decayRate = isHysteresisActive && v > 70 ? 0.94 : 0.88;
          const decayed = v * decayRate;
          return decayed < 1 ? 0 : Math.round(decayed);
        });
        return changed ? next : prev;
      });
    }, 400);

    return () => clearInterval(timer);
  }, [isHysteresisActive]);

  const clearGrid = () => {
    setGridValues(new Array(GRID_SIZE * GRID_SIZE).fill(0));
    setSelectedNode(null);
  };

  // Calculate simulated resistance delta for selected node: ΔR / R0 = -0.65 * (pressure / 100)
  const currentPressure = selectedNode ? gridValues[selectedNode.row * GRID_SIZE + selectedNode.col] || 0 : 0;
  const resistanceDeltaPercent = (-0.72 * currentPressure).toFixed(1);
  const estimatedConductivity = (1.2 + (currentPressure / 100) * 8.4).toFixed(2);

  return (
    <div className="bg-graphite-card border border-graphite-border rounded-xl p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-graphite-border">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-electric mb-1">10 cm × 10 cm Sensing Patch Prototype</div>
          <h3 className="text-lg font-display font-semibold text-soft-white">Interactive 8 × 8 Tactile Sensing Grid</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-cyan-electric px-2.5 py-1 bg-cyan-electric/10 border border-cyan-electric/30 rounded">
            SIMULATION MODEL
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 8x8 Interactive Grid Stage */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative p-4 bg-midnight rounded-xl border border-graphite-border shadow-inner">
            {/* Axis Labels */}
            <div className="flex justify-between w-64 md:w-80 text-[10px] font-mono text-silver-muted mb-1 px-1">
              <span>X: 0 mm</span>
              <span>Node Array (16–64 regions)</span>
              <span>100 mm</span>
            </div>

            {/* 8x8 Nodes Grid */}
            <div className="grid grid-cols-8 gap-1.5 w-64 h-64 md:w-80 md:h-80 bg-graphite/40 p-2 rounded-lg border border-graphite-border">
              {gridValues.map((val, idx) => {
                const row = Math.floor(idx / GRID_SIZE);
                const col = idx % GRID_SIZE;
                const isSelected = selectedNode?.row === row && selectedNode?.col === col;

                // Color calculation based on intensity
                let bgColor = '#121B2B';
                if (val > 0) {
                  const hue = val > 75 ? 275 : 190; // violet for overload/hysteretic, cyan for linear
                  const alpha = Math.min(1, 0.2 + (val / 100) * 0.8);
                  bgColor = val > 75 
                    ? `rgba(135, 91, 255, ${alpha})` 
                    : `rgba(0, 217, 255, ${alpha})`;
                }

                return (
                  <button
                    key={idx}
                    onClick={() => applyTouchAt(row, col, appliedPressure)}
                    className={`relative rounded transition-colors flex items-center justify-center text-[9px] font-mono font-medium ${
                      isSelected ? 'ring-2 ring-soft-white z-10' : ''
                    }`}
                    style={{ backgroundColor: bgColor }}
                    title={`Node [${row}, ${col}] - ${val} kPa`}
                  >
                    {val > 20 && (
                      <span className={val > 60 ? 'text-midnight font-bold' : 'text-soft-white'}>
                        {val}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between w-64 md:w-80 text-[10px] font-mono text-silver-muted mt-1 px-1">
              <span>Y: 0 mm</span>
              <span>Pitch: 12.5 mm</span>
              <span>100 mm</span>
            </div>
          </div>

          <p className="text-[11px] font-mono text-silver-muted mt-3 text-center">
            Click any cell to apply simulated localized pressure. Adjacent cells model continuous gradient strain.
          </p>
        </div>

        {/* Right: Controls & Real-Time Nodal Readout */}
        <div className="lg:col-span-6 space-y-6">
          {/* Pressure Slider & Patterns */}
          <div className="p-4 bg-graphite-surface rounded-lg border border-graphite-border space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="pressure-slider" className="text-xs font-mono uppercase text-silver-muted flex items-center gap-1.5">
                <Sliders size={13} className="text-cyan-electric" />
                <span>Simulated Touch Force</span>
              </label>
              <span className="text-sm font-mono font-bold text-cyan-electric tabular-nums">{appliedPressure} kPa</span>
            </div>

            <input
              id="pressure-slider"
              type="range"
              min="10"
              max="100"
              step="5"
              value={appliedPressure}
              onChange={(e) => setAppliedPressure(Number(e.target.value))}
              className="w-full h-1.5 bg-graphite-border rounded-lg appearance-none cursor-pointer accent-cyan-electric"
            />

            <div>
              <span className="text-xs font-mono text-silver-muted block mb-2">Simulated Multi-Point Presets:</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  onClick={() => handlePreset('single')}
                  className="px-2.5 py-1.5 text-xs font-mono rounded bg-graphite hover:bg-graphite-highlight border border-graphite-border text-silver-metallic hover:text-soft-white"
                >
                  Center Point
                </button>
                <button
                  onClick={() => handlePreset('pinch')}
                  className="px-2.5 py-1.5 text-xs font-mono rounded bg-graphite hover:bg-graphite-highlight border border-graphite-border text-silver-metallic hover:text-soft-white"
                >
                  Dual Pinch
                </button>
                <button
                  onClick={() => handlePreset('shear')}
                  className="px-2.5 py-1.5 text-xs font-mono rounded bg-graphite hover:bg-graphite-highlight border border-graphite-border text-silver-metallic hover:text-soft-white"
                >
                  Shear Sweep
                </button>
                <button
                  onClick={() => handlePreset('overload')}
                  className="px-2.5 py-1.5 text-xs font-mono rounded bg-graphite hover:bg-graphite-highlight border border-graphite-border text-violet-accent hover:text-soft-white"
                >
                  Overload State
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-graphite-border">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-silver-metallic">
                <input
                  type="checkbox"
                  checked={isHysteresisActive}
                  onChange={(e) => setIsHysteresisActive(e.target.checked)}
                  className="rounded bg-graphite border-graphite-border text-violet-accent focus:ring-0"
                />
                <span>Simulate Hysteretic State Retention</span>
              </label>
              <button
                onClick={clearGrid}
                className="flex items-center gap-1 text-xs text-silver-muted hover:text-soft-white"
              >
                <RotateCcw size={12} />
                <span>Reset Grid</span>
              </button>
            </div>
          </div>

          {/* Node Telemetry Box */}
          <div className="p-4 bg-midnight border border-graphite-border rounded-lg">
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-graphite-border text-xs font-mono">
              <span className="text-cyan-electric">NODAL TELEMETRY READOUT</span>
              <span className="text-silver-muted">
                {selectedNode ? `Node [Row ${selectedNode.row}, Col ${selectedNode.col}]` : 'Select a node'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-2.5 bg-graphite-card rounded border border-graphite-border">
                <span className="text-[10px] font-mono text-silver-muted block uppercase">Local Pressure</span>
                <span className="text-lg font-mono font-bold text-soft-white tabular-nums">{currentPressure}</span>
                <span className="text-[10px] font-mono text-silver-muted ml-1">kPa</span>
              </div>
              <div className="p-2.5 bg-graphite-card rounded border border-graphite-border">
                <span className="text-[10px] font-mono text-silver-muted block uppercase">ΔR / R₀</span>
                <span className={`text-lg font-mono font-bold tabular-nums ${Number(resistanceDeltaPercent) < -30 ? 'text-violet-accent' : 'text-cyan-electric'}`}>
                  {resistanceDeltaPercent}
                </span>
                <span className="text-[10px] font-mono text-silver-muted ml-1">%</span>
              </div>
              <div className="p-2.5 bg-graphite-card rounded border border-graphite-border">
                <span className="text-[10px] font-mono text-silver-muted block uppercase">Conductivity</span>
                <span className="text-lg font-mono font-bold text-soft-white tabular-nums">{estimatedConductivity}</span>
                <span className="text-[10px] font-mono text-silver-muted ml-1">S/m</span>
              </div>
            </div>

            <div className="mt-4 p-2.5 bg-graphite/60 rounded border border-graphite-border/70 text-[11px] text-silver-muted flex items-start gap-2">
              <Activity size={14} className="text-cyan-electric shrink-0 mt-0.5" />
              <span>
                <strong>Data Disclosure:</strong> Illustrative simulation data derived from effective medium percolation models, not physical laboratory measurements. Prototype fabrication pending experimental cycling.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
