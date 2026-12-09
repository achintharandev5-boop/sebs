'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaQuery } from '@/hooks/useMediaQuery';

function RobotModel() {
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const mouthCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.2, -0.17, 0.62),
        new THREE.Vector3(-0.1, -0.22, 0.67),
        new THREE.Vector3(0, -0.23, 0.68),
        new THREE.Vector3(0.1, -0.22, 0.67),
        new THREE.Vector3(0.2, -0.17, 0.62),
      ]),
    [],
  );
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    };
    const resetPointer = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', resetPointer);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', resetPointer);
    };
  }, []);

  useFrame(() => {
    if (reduceMotion) return;

    if (headRef.current) {
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        pointer.current.y * 0.14,
        0.05,
      );
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        pointer.current.x * 0.2,
        0.05,
      );
    }

    const eyeOffsetX = pointer.current.x * 0.035;
    const eyeOffsetY = pointer.current.y * 0.025;
    if (leftEyeRef.current) {
      leftEyeRef.current.position.x = THREE.MathUtils.lerp(
        leftEyeRef.current.position.x,
        -0.22 + eyeOffsetX,
        0.08,
      );
      leftEyeRef.current.position.y = THREE.MathUtils.lerp(
        leftEyeRef.current.position.y,
        0.13 + eyeOffsetY,
        0.08,
      );
    }
    if (rightEyeRef.current) {
      rightEyeRef.current.position.x = THREE.MathUtils.lerp(
        rightEyeRef.current.position.x,
        0.22 + eyeOffsetX,
        0.08,
      );
      rightEyeRef.current.position.y = THREE.MathUtils.lerp(
        rightEyeRef.current.position.y,
        0.13 + eyeOffsetY,
        0.08,
      );
    }
  });

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        metalness: 0,
        roughness: 0.08,
        transmission: 0.82,
        thickness: 0.4,
        ior: 1.45,
        transparent: true,
        opacity: 0.3,
        envMapIntensity: 0.8,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      }),
    [],
  );
  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#111111',
        metalness: 0.45,
        roughness: 0.24,
      }),
    [],
  );
  const internalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        metalness: 0.2,
        roughness: 0.35,
      }),
    [],
  );
  const blueMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2563FF',
        emissive: '#2563FF',
        emissiveIntensity: 0.8,
        metalness: 0.1,
        roughness: 0.3,
      }),
    [],
  );

  return (
    <group scale={1.08} position={[0, -0.16, 0]}>
      <group ref={headRef} position={[0, 0.55, 0]}>
        <mesh material={glassMaterial}>
          <sphereGeometry args={[0.78, 64, 64]} />
        </mesh>
        <mesh material={bodyMaterial}>
          <sphereGeometry args={[0.63, 48, 48]} />
        </mesh>
        <mesh material={blueMaterial} position={[0, 0.76, 0]}>
          <cylinderGeometry args={[0.025, 0.035, 0.16, 16]} />
        </mesh>
        <mesh material={blueMaterial} position={[0, 0.86, 0]}>
          <sphereGeometry args={[0.055, 20, 20]} />
        </mesh>
        <mesh material={internalMaterial} position={[-0.22, 0.13, 0.56]}>
          <sphereGeometry args={[0.15, 28, 28]} />
        </mesh>
        <mesh material={internalMaterial} position={[0.22, 0.13, 0.56]}>
          <sphereGeometry args={[0.15, 28, 28]} />
        </mesh>
        <mesh ref={leftEyeRef} material={blueMaterial} position={[-0.22, 0.13, 0.59]}>
          <sphereGeometry args={[0.095, 28, 28]} />
        </mesh>
        <mesh ref={rightEyeRef} material={blueMaterial} position={[0.22, 0.13, 0.59]}>
          <sphereGeometry args={[0.095, 28, 28]} />
        </mesh>
        <mesh material={internalMaterial} position={[-0.25, 0.2, 0.665]}>
          <sphereGeometry args={[0.025, 12, 12]} />
        </mesh>
        <mesh material={internalMaterial} position={[0.19, 0.2, 0.665]}>
          <sphereGeometry args={[0.025, 12, 12]} />
        </mesh>
        <mesh material={blueMaterial} position={[-0.69, 0.03, 0]}>
          <torusGeometry args={[0.14, 0.035, 12, 32]} />
        </mesh>
        <mesh material={blueMaterial} position={[0.69, 0.03, 0]} rotation={[0, 0.25, 0]}>
          <torusGeometry args={[0.14, 0.035, 12, 32]} />
        </mesh>
        <mesh material={bodyMaterial} position={[-0.69, 0.03, 0]}>
          <sphereGeometry args={[0.105, 24, 24]} />
        </mesh>
        <mesh material={bodyMaterial} position={[0.69, 0.03, 0]}>
          <sphereGeometry args={[0.105, 24, 24]} />
        </mesh>
        <mesh material={blueMaterial} position={[0, -0.38, 0.42]}>
          <torusGeometry args={[0.38, 0.014, 8, 48]} />
        </mesh>
        <mesh material={blueMaterial}>
          <tubeGeometry args={[mouthCurve, 24, 0.018, 6, false]} />
        </mesh>
      </group>

      <group position={[0, -1.02, 0]}>
        <mesh material={glassMaterial}>
          <capsuleGeometry args={[0.4, 0.62, 8, 24]} />
        </mesh>
        <mesh material={bodyMaterial}>
          <capsuleGeometry args={[0.32, 0.53, 8, 24]} />
        </mesh>
        <mesh material={blueMaterial} position={[0, 0.04, 0.3]}>
          <boxGeometry args={[0.13, 0.25, 0.03]} />
        </mesh>
        <mesh material={internalMaterial} position={[0, 0.04, 0.322]}>
          <boxGeometry args={[0.07, 0.15, 0.012]} />
        </mesh>
        <mesh material={blueMaterial} position={[-0.12, -0.28, 0.18]}>
          <sphereGeometry args={[0.045, 16, 16]} />
        </mesh>
        <mesh material={blueMaterial} position={[0.12, -0.28, 0.18]}>
          <sphereGeometry args={[0.045, 16, 16]} />
        </mesh>
        <group position={[-0.46, 0.04, 0]}>
          <mesh material={bodyMaterial} rotation={[0, 0, 0.3]}>
            <capsuleGeometry args={[0.075, 0.36, 8, 16]} />
          </mesh>
          <mesh material={blueMaterial} position={[0, -0.22, 0.02]}>
            <sphereGeometry args={[0.09, 18, 18]} />
          </mesh>
        </group>
        <group position={[0.46, 0.04, 0]}>
          <mesh material={bodyMaterial} rotation={[0, 0, -0.3]}>
            <capsuleGeometry args={[0.075, 0.36, 8, 16]} />
          </mesh>
          <mesh material={blueMaterial} position={[0, -0.22, 0.02]}>
            <sphereGeometry args={[0.09, 18, 18]} />
          </mesh>
        </group>
      </group>

      <group position={[0, -1.7, 0]}>
        <group position={[-0.2, -0.17, 0]}>
          <mesh material={bodyMaterial}>
            <capsuleGeometry args={[0.105, 0.36, 8, 18]} />
          </mesh>
          <mesh material={blueMaterial} position={[0, -0.22, 0.02]}>
            <sphereGeometry args={[0.06, 16, 16]} />
          </mesh>
          <mesh material={bodyMaterial} position={[0, -0.41, 0.08]}>
            <sphereGeometry args={[0.14, 20, 20]} />
          </mesh>
        </group>
        <group position={[0.2, -0.17, 0]}>
          <mesh material={bodyMaterial}>
            <capsuleGeometry args={[0.105, 0.36, 8, 18]} />
          </mesh>
          <mesh material={blueMaterial} position={[0, -0.22, 0.02]}>
            <sphereGeometry args={[0.06, 16, 16]} />
          </mesh>
          <mesh material={bodyMaterial} position={[0, -0.41, 0.08]}>
            <sphereGeometry args={[0.14, 20, 20]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function RobotScene() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <div className="hero-robot-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        frameloop={reduceMotion ? 'demand' : 'always'}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 5]} intensity={1} color="#FFFFFF" />
        <pointLight position={[-3, 2, 4]} intensity={0.65} color="#2563FF" distance={8} />
        <Environment preset="studio" />
        <RobotModel />
      </Canvas>
    </div>
  );
}
