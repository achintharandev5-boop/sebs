'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaQuery } from '@/hooks/useMediaQuery';

function SculptureMesh({
  reduceMotion,
  scrollProgress,
}: {
  reduceMotion: boolean;
  scrollProgress: React.MutableRefObject<number>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const elapsedRef = useRef(0);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const materials = useMemo(() => {
    const glassShell = new THREE.MeshPhysicalMaterial({
      color: '#081229',
      metalness: 0.08,
      roughness: 0.08,
      transmission: 0.56,
      thickness: 0.6,
      ior: 1.5,
      transparent: true,
      opacity: 0.5,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 0.9,
      depthWrite: false,
    });

    const darkMetal = new THREE.MeshStandardMaterial({
      color: '#111827',
      metalness: 0.85,
      roughness: 0.22,
    });

    const electricCore = new THREE.MeshStandardMaterial({
      color: '#2563FF',
      emissive: '#2563FF',
      emissiveIntensity: 2.0,
      metalness: 0.1,
      roughness: 0.15,
      toneMapped: false,
    });

    const deepRing = new THREE.MeshStandardMaterial({
      color: '#1744C9',
      emissive: '#1744C9',
      emissiveIntensity: 1.2,
      metalness: 0.4,
      roughness: 0.25,
    });

    return { glassShell, darkMetal, electricCore, deepRing };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((mat) => mat.dispose());
    };
  }, [materials]);

  useFrame((_, delta) => {
    if (reduceMotion) return;
    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;

    if (rootRef.current) {
      const targetY = t * 0.22 + pointer.current.x * 0.28 + scrollProgress.current * 0.65;
      const targetX = -pointer.current.y * 0.16 + scrollProgress.current * 0.22;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, 0.06);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.06);
      rootRef.current.position.y = Math.sin(t * 0.9) * 0.06;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.18;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.15;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = -t * 0.28;
      innerRingRef.current.rotation.z = -Math.PI / 4 + Math.cos(t * 0.5) * 0.12;
    }

    if (coreRef.current) {
      const mat = coreRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.7 + Math.sin(t * 2) * 0.4;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Central dark metallic & electric core */}
      <mesh ref={coreRef} material={materials.electricCore}>
        <octahedronGeometry args={[0.36, 0]} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={2.2} distance={3.5} color="#2563FF" />

      {/* Dark metallic structural cage */}
      <mesh material={materials.darkMetal} rotation={[0.4, 0.2, 0]}>
        <icosahedronGeometry args={[0.72, 0]} />
      </mesh>

      {/* Interconnected orbital glass & metallic rings */}
      <mesh ref={outerRingRef} material={materials.darkMetal} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.28, 0.032, 16, 64]} />
      </mesh>
      <mesh ref={innerRingRef} material={materials.deepRing} rotation={[-Math.PI / 4, 0.5, 0]}>
        <torusGeometry args={[0.98, 0.018, 12, 56]} />
      </mesh>

      {/* Outer faceted smoked-glass prism shell */}
      <mesh material={materials.glassShell} rotation={[0.2, 0.5, 0.1]} renderOrder={2}>
        <icosahedronGeometry args={[1.05, 1]} />
      </mesh>
    </group>
  );
}

export function AboutSculpture({ onError }: { onError?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const [isVisible, setIsVisible] = useState(false);

  const isMobile = useMediaQuery('(max-width: 810px)');
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.05, rootMargin: '120px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      scrollProgress.current = THREE.MathUtils.clamp(progress, 0, 1);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div ref={containerRef} className="about-v4__canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 4.1], fov: 40 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        frameloop={reduceMotion || !isVisible ? 'demand' : 'always'}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          if (!gl) onError?.();
        }}
      >
        <ambientLight intensity={0.32} color="#EEF3FF" />
        <directionalLight position={[3, 4, 4]} intensity={0.75} color="#EEF3FF" />
        <pointLight position={[-3, 1.5, 3]} intensity={1.8} color="#2563FF" distance={9} />
        <pointLight position={[2.5, -2, 2]} intensity={1.1} color="#1744C9" distance={8} />

        <Environment resolution={128}>
          <Lightformer form="ring" intensity={2.1} color="#2563FF" position={[-2.5, 2, 2]} scale={3} />
          <Lightformer form="rect" intensity={1.1} color="#EEF3FF" position={[3, 2, -1]} scale={[3, 3, 1]} />
        </Environment>

        <SculptureMesh reduceMotion={reduceMotion} scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
