/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Axiom Zeta Innovations LLC - Hero Interactive Domain Visualization
*/

import React, { useRef, useEffect, useState } from 'react';
import { Layers, Dna, Zap } from 'lucide-react';

interface DomainNode {
  id: 'harmonium' | 'synaptigel' | 'propulsion';
  name: string;
  subtitle: string;
  color: string;
  angle: number;
}

export const HeroScene: React.FC<{ onSelectDomain?: (id: 'harmonium' | 'synaptigel' | 'propulsion') => void }> = ({ onSelectDomain }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredDomain, setHoveredDomain] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes
    const particleCount = 45;
    const particles: { x: number; y: number; vx: number; vy: number; radius: number; alpha: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 0.8,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    let t = 0;

    const render = () => {
      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const orbitRadius = Math.min(width, height) * 0.32;

      // Draw faint coordinate grid
      ctx.strokeStyle = 'rgba(220, 232, 243, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw subtle orbital rings
      ctx.beginPath();
      ctx.arc(centerX, centerY, orbitRadius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(220, 232, 243, 0.06)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(centerX, centerY, orbitRadius * 0.55, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 217, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Background ambient particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 232, 243, ${p.alpha})`;
        ctx.fill();
      }

      // 3 Main Domain positions (Equilateral formation)
      const domains: DomainNode[] = [
        { id: 'harmonium', name: 'Intelligent Materials', subtitle: 'Harmonium (SetSilk Bio-C)', color: '#00D9FF', angle: t },
        { id: 'synaptigel', name: 'Bio-Integrated Systems', subtitle: 'SynaptiGel Polymerics', color: '#875BFF', angle: t + (2 * Math.PI) / 3 },
        { id: 'propulsion', name: 'Resonant Propulsion', subtitle: 'UST–MMURM Argon Plasma', color: '#00D9FF', angle: t + (4 * Math.PI) / 3 },
      ];

      const domainCoords = domains.map((d) => ({
        ...d,
        x: centerX + Math.cos(d.angle) * orbitRadius,
        y: centerY + Math.sin(d.angle) * orbitRadius * 0.75, // slight isometric tilt
      }));

      // Connect domain nodes with flowing dashed line
      ctx.lineWidth = 1.2;
      for (let i = 0; i < domainCoords.length; i++) {
        const p1 = domainCoords[i];
        const p2 = domainCoords[(i + 1) % domainCoords.length];

        const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
        grad.addColorStop(0, p1.id === 'synaptigel' ? 'rgba(135, 91, 255, 0.35)' : 'rgba(0, 217, 255, 0.35)');
        grad.addColorStop(1, p2.id === 'synaptigel' ? 'rgba(135, 91, 255, 0.35)' : 'rgba(0, 217, 255, 0.35)');
        ctx.strokeStyle = grad;

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        // Flowing energy bead on the connector
        const beadProgress = (t * 1.5 + i / 3) % 1;
        const bx = p1.x + (p2.x - p1.x) * beadProgress;
        const by = p1.y + (p2.y - p1.y) * beadProgress;
        ctx.beginPath();
        ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#DCE8F3';
        ctx.fill();
      }

      // Draw center core
      ctx.beginPath();
      ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(220, 232, 243, 0.6)';
      ctx.fill();

      // Radiate faint spokes to center
      domainCoords.forEach((d) => {
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(d.x, d.y);
        ctx.strokeStyle = 'rgba(220, 232, 243, 0.08)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Draw nodes
      domainCoords.forEach((d) => {
        const isHovered = hoveredDomain === d.id;

        // Outer glow
        const glowRadius = isHovered ? 28 : 20;
        const glow = ctx.createRadialGradient(d.x, d.y, 2, d.x, d.y, glowRadius);
        glow.addColorStop(0, d.color === '#875BFF' ? 'rgba(135, 91, 255, 0.4)' : 'rgba(0, 217, 255, 0.4)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(d.x, d.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Node circle
        ctx.beginPath();
        ctx.arc(d.x, d.y, isHovered ? 8 : 6, 0, Math.PI * 2);
        ctx.fillStyle = '#080D18';
        ctx.fill();
        ctx.lineWidth = isHovered ? 2.5 : 1.5;
        ctx.strokeStyle = d.color;
        ctx.stroke();

        // Inner pip
        ctx.beginPath();
        ctx.arc(d.x, d.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.fill();

        // Label above or below
        ctx.font = '500 11px "Space Grotesk", sans-serif';
        ctx.fillStyle = isHovered ? '#FFFFFF' : '#DCE8F3';
        ctx.textAlign = 'center';
        ctx.fillText(d.name.toUpperCase(), d.x, d.y - 16);

        ctx.font = '400 9px "JetBrains Mono", monospace';
        ctx.fillStyle = '#8B9BB4';
        ctx.fillText(d.subtitle, d.x, d.y + 22);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [hoveredDomain]);

  return (
    <div className="relative w-full h-[380px] md:h-[460px] overflow-hidden rounded-xl border border-graphite-border bg-graphite-card/60 backdrop-blur-sm">
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Domain Interactive Click Strips */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 p-3 bg-graphite/90 border border-graphite-border rounded-lg text-xs">
        <div className="flex items-center gap-2 text-silver-muted font-mono">
          <span className="text-cyan-electric">TRIAD:</span>
          <span>Interdisciplinary Research Spheres</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelectDomain?.('harmonium')}
            onMouseEnter={() => setHoveredDomain('harmonium')}
            onMouseLeave={() => setHoveredDomain(null)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-graphite-surface hover:bg-graphite-highlight border border-graphite-border hover:border-cyan-electric/50 text-soft-white transition-all text-xs"
          >
            <Layers size={13} className="text-cyan-electric" />
            <span>Materials</span>
          </button>
          <span className="text-graphite-border">→</span>
          <button
            onClick={() => onSelectDomain?.('synaptigel')}
            onMouseEnter={() => setHoveredDomain('synaptigel')}
            onMouseLeave={() => setHoveredDomain(null)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-graphite-surface hover:bg-graphite-highlight border border-graphite-border hover:border-violet-accent/50 text-soft-white transition-all text-xs"
          >
            <Dna size={13} className="text-violet-accent" />
            <span>Bio-Systems</span>
          </button>
          <span className="text-graphite-border">→</span>
          <button
            onClick={() => onSelectDomain?.('propulsion')}
            onMouseEnter={() => setHoveredDomain('propulsion')}
            onMouseLeave={() => setHoveredDomain(null)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-graphite-surface hover:bg-graphite-highlight border border-graphite-border hover:border-cyan-electric/50 text-soft-white transition-all text-xs"
          >
            <Zap size={13} className="text-cyan-electric" />
            <span>Propulsion</span>
          </button>
        </div>
      </div>
    </div>
  );
};
