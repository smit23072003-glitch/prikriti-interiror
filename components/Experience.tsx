'use client';

import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import Scene from './scene/Scene';
import { setReady } from '@/lib/walkthrough';
import { setQuality } from './scene/materials';

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

export function WebGLFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-charcoal">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_18%_15%,#C9B393_0%,#8E7B63_38%,#2A2825_78%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,15,14,0.55),rgba(16,15,14,0.05)_40%,rgba(16,15,14,0.75))]" />
      <div className="absolute left-1/2 top-1/2 w-[86vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 text-center">
        <p className="text-[11px] uppercase tracking-luxe text-ivory/60">Atelier Nova</p>
        <h2 className="mt-5 font-display text-3xl leading-tight text-ivory sm:text-5xl">
          The walkthrough needs WebGL
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ivory/70">
          Your browser cannot render the live 3D house. Everything else on this page — our philosophy, projects,
          expertise and contact — works exactly as it should, just below.
        </p>
      </div>
    </div>
  );
}

export default function Experience({ active }: { active: boolean }) {
  const [supported, setSupported] = useState(true);
  const [lost, setLost] = useState(false);
  const [low, setLow] = useState(false);

  useEffect(() => {
    setSupported(detectWebGL());
    const small = window.matchMedia('(max-width: 900px)').matches;
    const weak = (navigator.hardwareConcurrency ?? 8) <= 4;
    const l = small || weak;
    setLow(l);
    setQuality(l);
  }, []);

  const onCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      gl.toneMapping = THREE.ACESFilmicToneMapping;
      gl.toneMappingExposure = 1.02;
      const canvas = gl.domElement;
      const onLost = (e: Event) => {
        e.preventDefault();
        setLost(true);
      };
      const onRestored = () => setLost(false);
      canvas.addEventListener('webglcontextlost', onLost as EventListener);
      canvas.addEventListener('webglcontextrestored', onRestored);
      setReady(true);
    },
    [],
  );

  const dpr = useMemo<[number, number]>(() => (low ? [1, 1.4] : [1, 1.85]), [low]);

  if (!supported) return <WebGLFallback />;

  return (
    <>
      <Canvas
        className="h-full w-full"
        dpr={dpr}
        shadows={!low}
        frameloop={active ? 'always' : 'demand'}
        gl={{ antialias: !low, powerPreference: 'high-performance', alpha: false }}
        onCreated={onCreated}
      >
        <Suspense fallback={null}>
          <Scene low={low} />
        </Suspense>
      </Canvas>
      {lost && (
        <div className="absolute inset-0 grid place-items-center bg-charcoal/90 text-center">
          <div className="px-8">
            <p className="text-[11px] uppercase tracking-luxe text-ivory/60">3D paused</p>
            <p className="mt-4 max-w-sm text-sm text-ivory/75">
              The graphics context was lost. Reload the page to resume the walkthrough.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
