import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function StaticWaveFallback() {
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

export default function OceanicNeuralCanvas({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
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
      pointsGeometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
      );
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
      lineGeometry.setAttribute(
        'position',
        pointsGeometry.getAttribute('position')
      );
      lineGeometry.setIndex(lineIndices);

      const lineMaterial = new THREE.LineBasicMaterial({
        color: new THREE.Color('#22D3EE'),
        transparent: true,
        opacity: 0.14,
      });

      const latticeLines = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(latticeLines);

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
        const posAttr = pointsGeometry.getAttribute(
          'position'
        ) as THREE.BufferAttribute;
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
