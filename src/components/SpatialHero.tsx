import React, { Component, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Command, Cpu, Radio } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export interface SpatialHeroProps {
  onOpenPalette: () => void;
  onOpenResume: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: React.ReactNode; fallback: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticWaveFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 600 480"
        className="w-full h-full opacity-75"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fallback-wave-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {Array.from({ length: 14 }).map((_, i) => {
          const y = 70 + i * 26;
          return (
            <path
              key={i}
              d={`M 30 ${y} Q 180 ${y - 28}, 300 ${y} T 570 ${y}`}
              fill="none"
              stroke="url(#fallback-wave-grad)"
              strokeWidth={i % 3 === 0 ? '1.4' : '0.8'}
              opacity={0.25 + (i % 5) * 0.12}
            />
          );
        })}
      </svg>
    </div>
  );
}

function OceanicNeuralCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }

      const width = container.clientWidth || 600;
      const height = container.clientHeight || 500;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
      camera.position.set(0, 3.4, 9.2);
      camera.lookAt(0, -0.2, 0);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Grid dimensions for oceanic-neural particle wave
      const cols = 38;
      const rows = 28;
      const spacing = 0.34;
      const total = cols * rows;

      const positions = new Float32Array(total * 3);
      const colors = new Float32Array(total * 3);
      const baseCoords: Array<{ x: number; z: number }> = [];

      const cyan = new THREE.Color('#22D3EE');
      const indigo = new THREE.Color('#6366F1');
      const slateLight = new THREE.Color('#94A3B8');

      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c - (cols - 1) / 2) * spacing;
          const z = (r - (rows - 1) / 2) * spacing;
          baseCoords.push({ x, z });

          positions[idx * 3] = x;
          positions[idx * 3 + 1] = 0;
          positions[idx * 3 + 2] = z;

          const mixRatio = c / (cols - 1);
          const col = cyan.clone().lerp(indigo, mixRatio).lerp(slateLight, 0.12);
          colors[idx * 3] = col.r;
          colors[idx * 3 + 1] = col.g;
          colors[idx * 3 + 2] = col.b;
          idx++;
        }
      }

      const pointsGeometry = new THREE.BufferGeometry();
      pointsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pointsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const pointsMaterial = new THREE.PointsMaterial({
        size: 0.075,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        sizeAttenuation: true,
      });

      const points = new THREE.Points(pointsGeometry, pointsMaterial);
      scene.add(points);

      // Connecting lattice lines along rows & selected columns
      const lineIndices: number[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const current = r * cols + c;
          if (c < cols - 1) {
            lineIndices.push(current, current + 1);
          }
          if (r < rows - 1 && c % 2 === 0) {
            lineIndices.push(current, current + cols);
          }
        }
      }

      const lineGeometry = new THREE.BufferGeometry();
      lineGeometry.setAttribute('position', pointsGeometry.getAttribute('position'));
      lineGeometry.setIndex(lineIndices);

      const lineMaterial = new THREE.LineBasicMaterial({
        color: new THREE.Color('#22D3EE'),
        transparent: true,
        opacity: 0.14,
      });

      const latticeLines = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(latticeLines);

      // Pointer tracking for smooth tilt
      const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
        pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 600;
        const h = container.clientHeight || 500;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      let frameId = 0;
      const clock = new THREE.Clock();

      const updateWave = (elapsed: number) => {
        const posAttr = pointsGeometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < total; i++) {
          const { x, z } = baseCoords[i];
          const waveA = Math.sin(x * 0.72 + elapsed * 1.15) * 0.42;
          const waveB = Math.cos(z * 0.85 - elapsed * 0.9) * 0.34;
          const ripple = Math.sin((x + z) * 0.55 + elapsed * 0.7) * 0.18;
          arr[i * 3 + 1] = waveA + waveB + ripple;
        }
        posAttr.needsUpdate = true;
      };

      // Initial frame
      updateWave(0.8);
      renderer.render(scene, camera);

      const animate = () => {
        if (reducedMotion) return;
        frameId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        pointer.x += (pointer.targetX - pointer.x) * 0.045;
        pointer.y += (pointer.targetY - pointer.y) * 0.045;

        updateWave(elapsed);

        const groupRotY = pointer.x * 0.22 + Math.sin(elapsed * 0.18) * 0.08;
        const groupRotX = pointer.y * 0.12 + 0.06;
        points.rotation.y = groupRotY;
        points.rotation.x = groupRotX;
        latticeLines.rotation.y = groupRotY;
        latticeLines.rotation.x = groupRotX;

        renderer?.render(scene, camera);
      };

      if (!reducedMotion) {
        frameId = requestAnimationFrame(animate);
      }

      return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        pointsGeometry.dispose();
        pointsMaterial.dispose();
        lineGeometry.dispose();
        lineMaterial.dispose();
        renderer?.dispose();
        if (renderer?.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setWebglSupported(false);
      renderer?.dispose();
    }
  }, [reducedMotion]);

  if (!webglSupported) {
    return <StaticWaveFallback />;
  }

  return <div ref={containerRef} className="w-full h-full" aria-hidden="true" />;
}

export function SpatialHero({ onOpenPalette, onOpenResume }: SpatialHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#F5F8FC] dark:bg-[#070B14] transition-colors duration-300"
      >
        {/* Spatial Grid + Noise + Volumetric Glows */}
        <div className="pointer-events-none absolute inset-0 spatial-grid opacity-95" />
        <div className="pointer-events-none absolute inset-0 spatial-noise" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-cyan-400/20 dark:bg-cyan-500/12 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 -right-24 w-[560px] h-[560px] rounded-full bg-indigo-400/20 dark:bg-indigo-500/16 blur-[140px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Foreground */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 text-left"
            >
              {/* Status Telemetry Badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 dark:border-cyan-400/25 mb-7">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-cyan-400" />
                </span>
                <span className="font-mono text-[11px] tracking-[0.15em] text-cyan-800 dark:text-cyan-200 uppercase">
                  FIRST-CLASS MARINE ENGINEER · 9 MO. SEA SERVICE · AI &amp; DATA
                </span>
              </div>

              {/* Kinetic Display Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[3.85rem] font-bold leading-[1.06] tracking-tight text-slate-900 dark:text-slate-50 mb-6">
                Engineering intelligent systems from{' '}
                <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 dark:from-cyan-300 dark:via-cyan-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  ocean telemetry
                </span>{' '}
                to AI.
              </h1>

              {/* Unified Positioning Copy */}
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mb-8">
                <span className="text-slate-900 dark:text-white font-semibold">Abubakar Rabiu Salihawa</span> — uniting{' '}
                <span className="text-slate-800 dark:text-slate-100 font-medium">Marine Engineering (MT ST ILHAAM)</span>,{' '}
                <span className="text-slate-800 dark:text-slate-100 font-medium">Data Science</span>,{' '}
                <span className="text-slate-800 dark:text-slate-100 font-medium">AI Products</span>, and{' '}
                <span className="text-slate-800 dark:text-slate-100 font-medium">Full-Stack Software</span> to build resilient ML pipelines, FinTech tools, and modern web platforms.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <MagneticButton href="#work" variant="primary" size="lg">
                  <span>Explore Selected Work</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton href="#contact" variant="secondary" size="lg">
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                </MagneticButton>

                <MagneticButton
                  variant="ghost"
                  size="lg"
                  onClick={onOpenPalette}
                  ariaLabel="Open Command Palette"
                >
                  <Command className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <span>Open Command Palette</span>
                  <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                    Cmd+K
                  </kbd>
                </MagneticButton>
              </div>

              {/* Quick metadata strip */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                  <span>FOUNDER, SALNERA · KATSINA, NIGERIA</span>
                </span>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300 underline decoration-slate-300 dark:decoration-slate-700 underline-offset-4 transition-colors cursor-pointer"
                >
                  <span>View Interactive CV</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>

            {/* Right Centerpiece: Portrait + Interactive Three.js Oceanic-Neural Field */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative h-[430px] sm:h-[490px] lg:h-[520px] rounded-3xl bg-[#0A1324] border border-slate-200/80 dark:border-slate-700/70 overflow-hidden shadow-[0_28px_80px_-22px_rgba(15,23,42,0.28)] dark:shadow-[0_24px_80px_-24px_rgba(34,211,238,0.25)]"
            >
              {/* 3D WebGL Particle Field Backdrop */}
              <div className="absolute inset-0 opacity-85">
                <CanvasErrorBoundary fallback={<StaticWaveFallback />}>
                  <OceanicNeuralCanvas reducedMotion={Boolean(shouldReduceMotion)} />
                </CanvasErrorBoundary>
              </div>

              {/* Subtle inner radial glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(34,211,238,0.16),transparent_60%),radial-gradient(circle_at_30%_80%,rgba(99,102,241,0.18),transparent_60%)]"
              />

              {/* Framed Portrait + Live 3D Field */}
              <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5 pointer-events-none">
                {/* Top Telemetry Pills */}
                <div className="flex items-center justify-between gap-2 z-20">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#070D19]/80 backdrop-blur-md border border-slate-700/70 font-mono text-[10px] tracking-wider text-slate-200">
                    <Radio className="w-3 h-3 text-cyan-400" />
                    <span>MARINE · DATA · AI</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#070D19]/80 backdrop-blur-md border border-emerald-500/35 font-mono text-[10px] tracking-wider text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>AVAILABLE</span>
                  </div>
                </div>

                {/* Seamless Cutout Studio Portrait Floating in 3D Field */}
                <div className="relative flex-1 flex items-end justify-center overflow-hidden -mx-4 sm:-mx-5 -mb-4 sm:-mb-5">
                  {/* Soft cyan/indigo studio rim halo behind portrait */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-6 w-[280px] h-[280px] rounded-full bg-gradient-to-tr from-cyan-400/25 via-sky-400/15 to-indigo-500/25 blur-2xl"
                  />
                  <img
                    src="/portrait-studio.png"
                    alt="Abubakar Rabiu Salihawa — Marine Engineer, Data Scientist & AI Systems Builder"
                    className="relative z-10 h-[345px] sm:h-[400px] lg:h-[425px] w-auto object-contain object-bottom drop-shadow-[0_12px_32px_rgba(34,211,238,0.22)] select-none"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#08101F] via-[#08101F]/70 to-transparent"
                  />
                </div>

                {/* Bottom Readout Bar */}
                <div className="relative z-30 flex items-center justify-between gap-3 pt-2">
                  <div className="px-3.5 py-2 rounded-xl bg-[#070D19]/88 backdrop-blur-md border border-slate-700/80 font-mono text-[11px] text-slate-200 flex items-center gap-2.5">
                    <span className="text-cyan-300 font-semibold">32 CREDENTIALS</span>
                    <span className="text-slate-600">·</span>
                    <span className="text-indigo-300 font-semibold">15+ SYSTEMS</span>
                  </div>
                  <span className="hidden sm:inline font-mono text-[10px] text-slate-400 tracking-widest uppercase">
                    3D WebGL Field
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
  );
}
