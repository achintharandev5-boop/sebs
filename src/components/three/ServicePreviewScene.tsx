'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import type { ServiceCategory } from '@/config/homepage-redesign';
import { useMediaQuery } from '@/hooks/useMediaQuery';

type VisualKey = ServiceCategory['visualKey'];

function ServiceArtifact({
  visualKey,
  reduceMotion,
}: {
  visualKey: VisualKey;
  reduceMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);

  const materials = useMemo(() => {
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#071127',
      metalness: 0.08,
      roughness: 0.08,
      transmission: 0.55,
      thickness: 0.45,
      ior: 1.48,
      transparent: true,
      opacity: 0.48,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      depthWrite: false,
    });
    const darkMetal = new THREE.MeshStandardMaterial({
      color: '#111827',
      metalness: 0.85,
      roughness: 0.22,
    });
    const blueGlow = new THREE.MeshStandardMaterial({
      color: '#2563FF',
      emissive: '#2563FF',
      emissiveIntensity: 2.0,
      metalness: 0.1,
      roughness: 0.15,
      toneMapped: false,
    });
    const deepBlue = new THREE.MeshStandardMaterial({
      color: '#1744C9',
      emissive: '#1744C9',
      emissiveIntensity: 1.25,
      metalness: 0.35,
      roughness: 0.25,
    });
    const crisp = new THREE.MeshStandardMaterial({
      color: '#EEF3FF',
      emissive: '#2563FF',
      emissiveIntensity: 0.45,
      metalness: 0.2,
      roughness: 0.3,
    });

    return { glass, darkMetal, blueGlow, deepBlue, crisp };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((_, delta) => {
    if (reduceMotion) return;
    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.55) * 0.28 + t * 0.22;
      groupRef.current.rotation.x = Math.cos(t * 0.4) * 0.08;
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.05;
    }
    if (pulseRef.current) {
      const mat = pulseRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.65 + Math.sin(t * 2.4) * 0.45;
    }
  });

  return (
    <group ref={groupRef}>
      {visualKey === 'software' && (
        <group>
          {/* Floating glass code modules */}
          <mesh material={materials.glass} position={[-0.25, 0.25, 0.2]} rotation={[0.1, 0.2, 0]} renderOrder={2}>
            <boxGeometry args={[1.1, 0.65, 0.08]} />
          </mesh>
          <mesh material={materials.glass} position={[0.25, -0.2, -0.18]} rotation={[-0.08, -0.15, 0]} renderOrder={2}>
            <boxGeometry args={[1.0, 0.6, 0.08]} />
          </mesh>
          <mesh ref={pulseRef} material={materials.blueGlow} position={[-0.35, 0.32, 0.26]}>
            <boxGeometry args={[0.42, 0.06, 0.02]} />
          </mesh>
          <mesh material={materials.crisp} position={[-0.2, 0.16, 0.26]}>
            <boxGeometry args={[0.68, 0.045, 0.02]} />
          </mesh>
          <mesh material={materials.deepBlue} position={[0.25, -0.2, -0.12]}>
            <boxGeometry args={[0.56, 0.06, 0.02]} />
          </mesh>
          <mesh material={materials.darkMetal} position={[0, 0, -0.02]}>
            <boxGeometry args={[0.18, 0.9, 0.18]} />
          </mesh>
        </group>
      )}

      {visualKey === 'digital' && (
        <group>
          {/* Interconnected desktop & mobile glass frames */}
          <mesh material={materials.darkMetal} position={[-0.12, 0.06, -0.1]}>
            <boxGeometry args={[1.35, 0.88, 0.05]} />
          </mesh>
          <mesh material={materials.glass} position={[-0.12, 0.06, -0.04]} renderOrder={2}>
            <boxGeometry args={[1.24, 0.78, 0.03]} />
          </mesh>
          <mesh ref={pulseRef} material={materials.blueGlow} position={[-0.32, 0.16, 0]}>
            <boxGeometry args={[0.45, 0.12, 0.02]} />
          </mesh>
          <mesh material={materials.darkMetal} position={[0.55, -0.18, 0.28]} rotation={[0, -0.25, 0]}>
            <boxGeometry args={[0.44, 0.84, 0.06]} />
          </mesh>
          <mesh material={materials.deepBlue} position={[0.55, -0.18, 0.32]} rotation={[0, -0.25, 0]}>
            <boxGeometry args={[0.34, 0.64, 0.02]} />
          </mesh>
        </group>
      )}

      {visualKey === 'ai' && (
        <group>
          {/* Illuminated AI processor */}
          <mesh material={materials.darkMetal}>
            <boxGeometry args={[0.92, 0.92, 0.22]} />
          </mesh>
          <mesh material={materials.glass} position={[0, 0, 0.06]} renderOrder={2}>
            <boxGeometry args={[1.12, 1.12, 0.34]} />
          </mesh>
          <mesh ref={pulseRef} material={materials.blueGlow} position={[0, 0, 0.12]}>
            <octahedronGeometry args={[0.28, 0]} />
          </mesh>
          <mesh material={materials.deepBlue} rotation={[0, 0, Math.PI / 4]}>
            <torusGeometry args={[0.68, 0.02, 12, 40]} />
          </mesh>
        </group>
      )}

      {visualKey === 'cloud' && (
        <group>
          {/* Orbital cloud infrastructure */}
          <mesh ref={pulseRef} material={materials.blueGlow}>
            <icosahedronGeometry args={[0.3, 1]} />
          </mesh>
          <mesh material={materials.glass} renderOrder={2}>
            <sphereGeometry args={[0.62, 32, 32]} />
          </mesh>
          <mesh material={materials.darkMetal} rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[0.98, 0.024, 12, 48]} />
          </mesh>
          <mesh material={materials.deepBlue} rotation={[-Math.PI / 3, -0.2, 0]}>
            <torusGeometry args={[1.12, 0.016, 12, 48]} />
          </mesh>
          <mesh material={materials.blueGlow} position={[0.85, 0.38, 0.2]}>
            <sphereGeometry args={[0.09, 16, 16]} />
          </mesh>
          <mesh material={materials.blueGlow} position={[-0.85, -0.35, -0.2]}>
            <sphereGeometry args={[0.09, 16, 16]} />
          </mesh>
        </group>
      )}

      {visualKey === 'networking' && (
        <group>
          {/* Stacked server blades & network nodes */}
          {[-0.36, 0, 0.36].map((yPos, idx) => (
            <group key={yPos} position={[0, yPos, 0]}>
              <mesh material={materials.darkMetal}>
                <boxGeometry args={[1.15, 0.2, 0.65]} />
              </mesh>
              <mesh
                ref={idx === 1 ? pulseRef : undefined}
                material={idx === 1 ? materials.blueGlow : materials.deepBlue}
                position={[-0.38, 0, 0.34]}
              >
                <boxGeometry args={[0.2, 0.04, 0.02]} />
              </mesh>
            </group>
          ))}
          <mesh material={materials.glass} renderOrder={2}>
            <boxGeometry args={[1.28, 1.15, 0.78]} />
          </mesh>
        </group>
      )}

      {visualKey === 'cybersecurity' && (
        <group>
          {/* Protective glass shield */}
          <mesh material={materials.darkMetal} rotation={[0, 0, Math.PI / 4]}>
            <octahedronGeometry args={[0.68, 0]} />
          </mesh>
          <mesh ref={pulseRef} material={materials.blueGlow}>
            <sphereGeometry args={[0.24, 24, 24]} />
          </mesh>
          <mesh material={materials.deepBlue}>
            <torusGeometry args={[0.85, 0.022, 12, 48]} />
          </mesh>
          <mesh material={materials.glass} scale={[0.92, 1.18, 0.52]} renderOrder={2}>
            <octahedronGeometry args={[0.98, 1]} />
          </mesh>
        </group>
      )}

      {visualKey === 'managed' && (
        <group>
          {/* Interlocking diagnostic rings */}
          <mesh material={materials.darkMetal} rotation={[0.4, 0.3, 0]}>
            <torusGeometry args={[0.72, 0.09, 16, 40]} />
          </mesh>
          <mesh material={materials.deepBlue} rotation={[-0.5, 0.6, 0]}>
            <torusGeometry args={[0.52, 0.045, 14, 36]} />
          </mesh>
          <mesh ref={pulseRef} material={materials.blueGlow}>
            <sphereGeometry args={[0.22, 24, 24]} />
          </mesh>
          <mesh material={materials.glass} renderOrder={2}>
            <sphereGeometry args={[0.92, 32, 32]} />
          </mesh>
        </group>
      )}

      {visualKey === 'consulting' && (
        <group>
          {/* Strategic constellation network */}
          <mesh ref={pulseRef} material={materials.blueGlow}>
            <sphereGeometry args={[0.18, 24, 24]} />
          </mesh>
          {[
            [0.72, 0.42, 0.15],
            [-0.72, 0.32, -0.2],
            [0.52, -0.58, -0.15],
            [-0.58, -0.45, 0.3],
          ].map((pos) => (
            <mesh key={pos.join(',')} material={materials.deepBlue} position={pos as [number, number, number]}>
              <sphereGeometry args={[0.11, 18, 18]} />
            </mesh>
          ))}
          <mesh material={materials.darkMetal} rotation={[0.5, 0.5, 0]}>
            <icosahedronGeometry args={[0.88, 0]} />
          </mesh>
          <mesh material={materials.glass} renderOrder={2}>
            <sphereGeometry args={[1.05, 32, 32]} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function ServicePreviewScene({
  visualKey,
  onError,
}: {
  visualKey: VisualKey;
  onError?: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const isMobile = useMediaQuery('(max-width: 900px)');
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

  return (
    <div ref={containerRef} className="services-v4__canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 3.6], fov: 40 }}
        dpr={isMobile ? [1, 1.4] : [1, 1.75]}
        frameloop={reduceMotion || !isVisible ? 'demand' : 'always'}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          if (!gl) onError?.();
        }}
      >
        <ambientLight intensity={0.35} color="#EEF3FF" />
        <directionalLight position={[3, 4, 4]} intensity={0.75} color="#EEF3FF" />
        <pointLight position={[-3, 2, 3]} intensity={1.8} color="#2563FF" distance={9} />
        <pointLight position={[2.5, -2, 2]} intensity={1.1} color="#1744C9" distance={8} />

        <Environment resolution={128}>
          <Lightformer form="ring" intensity={2} color="#2563FF" position={[-2.5, 2, 2]} scale={3} />
          <Lightformer form="rect" intensity={1} color="#EEF3FF" position={[3, 2, -1]} scale={[3, 3, 1]} />
        </Environment>

        <ServiceArtifact visualKey={visualKey} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}

export function ServiceStaticVisual({
  visualKey,
  label,
}: {
  visualKey: VisualKey;
  label: string;
}) {
  return (
    <div className="services-v4__static-visual" data-testid={`service-static-${visualKey}`}>
      <svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id={`svcGlow-${visualKey}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563FF" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#050B19" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="120" cy="80" r="68" fill={`url(#svcGlow-${visualKey})`} />
        {visualKey === 'software' && (
          <>
            <rect x="52" y="34" width="96" height="58" rx="10" fill="#050B19" stroke="#2563FF" strokeOpacity="0.6" />
            <rect x="92" y="68" width="96" height="58" rx="10" fill="#111111" stroke="#1744C9" />
            <rect x="66" y="48" width="46" height="6" rx="3" fill="#2563FF" />
            <rect x="66" y="62" width="66" height="5" rx="2.5" fill="#EEF3FF" fillOpacity="0.55" />
          </>
        )}
        {visualKey === 'digital' && (
          <>
            <rect x="44" y="36" width="112" height="74" rx="10" fill="#050B19" stroke="#1744C9" />
            <rect x="136" y="54" width="48" height="76" rx="10" fill="#111111" stroke="#2563FF" />
            <rect x="58" y="52" width="54" height="10" rx="4" fill="#2563FF" />
          </>
        )}
        {visualKey === 'ai' && (
          <>
            <rect x="76" y="36" width="88" height="88" rx="16" fill="#050B19" stroke="#2563FF" strokeOpacity="0.65" />
            <polygon points="120,52 146,80 120,108 94,80" fill="#2563FF" fillOpacity="0.85" />
            <circle cx="120" cy="80" r="10" fill="#EEF3FF" />
          </>
        )}
        {visualKey === 'cloud' && (
          <>
            <circle cx="120" cy="80" r="46" stroke="#1744C9" strokeWidth="1.5" strokeDasharray="5 5" />
            <circle cx="120" cy="80" r="22" fill="#2563FF" fillOpacity="0.85" />
            <circle cx="76" cy="64" r="8" fill="#EEF3FF" />
            <circle cx="164" cy="96" r="8" fill="#2563FF" />
          </>
        )}
        {visualKey === 'networking' && (
          <>
            <rect x="64" y="36" width="112" height="22" rx="6" fill="#050B19" stroke="#1744C9" />
            <rect x="64" y="68" width="112" height="22" rx="6" fill="#050B19" stroke="#2563FF" />
            <rect x="64" y="100" width="112" height="22" rx="6" fill="#050B19" stroke="#1744C9" />
            <rect x="76" y="76" width="24" height="6" rx="3" fill="#2563FF" />
          </>
        )}
        {visualKey === 'cybersecurity' && (
          <>
            <path d="M120 28L166 48V82C166 108 146 126 120 134C94 126 74 108 74 82V48L120 28Z" fill="#050B19" stroke="#2563FF" strokeWidth="2" />
            <circle cx="120" cy="80" r="16" fill="#2563FF" fillOpacity="0.85" />
          </>
        )}
        {visualKey === 'managed' && (
          <>
            <circle cx="120" cy="80" r="42" stroke="#1744C9" strokeWidth="6" />
            <circle cx="120" cy="80" r="24" stroke="#2563FF" strokeWidth="3" strokeDasharray="8 6" />
            <circle cx="120" cy="80" r="10" fill="#EEF3FF" />
          </>
        )}
        {visualKey === 'consulting' && (
          <>
            <line x1="76" y1="54" x2="120" y2="80" stroke="#2563FF" strokeWidth="1.5" />
            <line x1="164" y1="54" x2="120" y2="80" stroke="#2563FF" strokeWidth="1.5" />
            <line x1="84" y1="112" x2="120" y2="80" stroke="#1744C9" strokeWidth="1.5" />
            <line x1="158" y1="112" x2="120" y2="80" stroke="#1744C9" strokeWidth="1.5" />
            <circle cx="120" cy="80" r="13" fill="#2563FF" />
            <circle cx="76" cy="54" r="7" fill="#EEF3FF" />
            <circle cx="164" cy="54" r="7" fill="#EEF3FF" />
            <circle cx="84" cy="112" r="7" fill="#1744C9" />
            <circle cx="158" cy="112" r="7" fill="#1744C9" />
          </>
        )}
      </svg>
      <span>{label}</span>
    </div>
  );
}
