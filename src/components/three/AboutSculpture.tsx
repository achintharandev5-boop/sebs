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
  const glassRingsRef = useRef<THREE.Group>(null);
  const structureRef = useRef<THREE.Group>(null);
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
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#EEF3FF',
      metalness: 0.22,
      roughness: 0.2,
      transmission: 0.34,
      thickness: 0.2,
      ior: 1.42,
      transparent: true,
      opacity: 0.48,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.4,
      depthWrite: false,
    });

    const steel = new THREE.MeshStandardMaterial({
      color: '#EEF3FF',
      metalness: 0.76,
      roughness: 0.24,
      envMapIntensity: 1.35,
    });

    const darkMetal = new THREE.MeshStandardMaterial({
      color: '#111111',
      metalness: 0.72,
      roughness: 0.28,
    });

    const blue = new THREE.MeshStandardMaterial({
      color: '#2563FF',
      emissive: '#2563FF',
      emissiveIntensity: 1.25,
      metalness: 0.35,
      roughness: 0.24,
      toneMapped: false,
    });

    const deepBlue = new THREE.MeshStandardMaterial({
      color: '#1744C9',
      emissive: '#1744C9',
      emissiveIntensity: 0.7,
      metalness: 0.5,
      roughness: 0.28,
    });

    return { glass, steel, darkMetal, blue, deepBlue };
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
      const targetY = t * 0.12 + pointer.current.x * 0.22 + scrollProgress.current * 0.35;
      const targetX = -pointer.current.y * 0.14 + scrollProgress.current * 0.12;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, 0.045);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.045);
      rootRef.current.position.y = Math.sin(t * 0.9) * 0.06;
    }

    if (glassRingsRef.current) {
      glassRingsRef.current.rotation.z = Math.sin(t * 0.28) * 0.08;
      glassRingsRef.current.rotation.y = Math.sin(t * 0.22) * 0.1;
    }

    if (structureRef.current) {
      structureRef.current.rotation.y = -t * 0.08;
    }

    if (coreRef.current) {
      const mat = coreRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.9 + Math.sin(t * 1.7) * 0.18;
    }
  });

  return (
    <group ref={rootRef} scale={0.88}>
      <group ref={glassRingsRef}>
        <mesh material={materials.glass} rotation={[Math.PI / 2.45, 0.2, 0]}>
          <torusGeometry args={[0.94, 0.075, 24, 144]} />
        </mesh>
        <mesh material={materials.glass} rotation={[0.12, Math.PI / 2.4, 0.5]}>
          <torusGeometry args={[0.83, 0.065, 24, 144]} />
        </mesh>
        <mesh material={materials.glass} rotation={[0.88, 0.4, Math.PI / 2.2]}>
          <torusGeometry args={[0.74, 0.055, 24, 144]} />
        </mesh>
        <mesh material={materials.blue} rotation={[Math.PI / 2.45, 0.2, 0]}>
          <torusGeometry args={[0.94, 0.012, 10, 144, Math.PI * 1.3]} />
        </mesh>
        <mesh material={materials.deepBlue} rotation={[0.12, Math.PI / 2.4, 0.5]}>
          <torusGeometry args={[0.83, 0.01, 10, 144, Math.PI * 1.2]} />
        </mesh>
      </group>

      <group ref={structureRef}>
        <mesh material={materials.steel} rotation={[0.32, 0.7, 0]}>
          <icosahedronGeometry args={[0.49, 1]} />
          <meshBasicMaterial attach="material" color="#111111" wireframe transparent opacity={0.94} />
        </mesh>
        <mesh material={materials.steel} rotation={[0.32, 0.7, 0]} scale={0.84}>
          <icosahedronGeometry args={[0.49, 1]} />
          <meshBasicMaterial attach="material" color="#EEF3FF" wireframe transparent opacity={0.5} />
        </mesh>
        {Array.from({ length: 8 }, (_, index) => {
          const angle = (index / 8) * Math.PI * 2;
          const position: [number, number, number] = [
            Math.cos(angle) * 0.68,
            Math.sin(angle) * 0.68,
            (index % 2 === 0 ? 1 : -1) * 0.32,
          ];
          return (
            <group key={index} position={position} rotation={[angle * 0.25, 0, angle]}>
              <mesh material={materials.steel}>
                <cylinderGeometry args={[0.025, 0.04, 0.34, 12]} />
              </mesh>
              <mesh material={materials.blue} position={[0, 0.19, 0]}>
                <sphereGeometry args={[0.038, 16, 16]} />
              </mesh>
            </group>
          );
        })}
      </group>

      <mesh ref={coreRef} material={materials.blue} rotation={[0.2, 0.3, 0]}>
        <octahedronGeometry args={[0.22, 1]} />
      </mesh>
      <mesh material={materials.steel} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.012, 10, 64]} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={1.5} distance={3.5} color="#2563FF" />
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
    <div
      ref={containerRef}
      className="about-v4__canvas"
      data-scene-visible={isVisible}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 4.25], fov: 39 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        frameloop={reduceMotion || !isVisible ? 'demand' : 'always'}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          if (!gl) onError?.();
        }}
      >
        <ambientLight intensity={0.62} color="#EEF3FF" />
        <directionalLight position={[0, 3, 5]} intensity={1.8} color="#EEF3FF" />
        <directionalLight position={[-4, 1, -2]} intensity={1.3} color="#2563FF" />
        <pointLight position={[3, -2, 2]} intensity={1.1} color="#1744C9" distance={8} />

        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.8} color="#EEF3FF" position={[0, 3, 4]} scale={[5, 2, 1]} />
          <Lightformer form="ring" intensity={2.5} color="#2563FF" position={[-3, 1, -2]} scale={3} />
          <Lightformer form="rect" intensity={1.6} color="#EEF3FF" position={[3, 1, -1]} scale={[2, 4, 1]} />
        </Environment>

        <SculptureMesh reduceMotion={reduceMotion} scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
