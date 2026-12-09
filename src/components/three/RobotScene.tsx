'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface RobotSceneProps {
  onError?: () => void;
}

interface DragState {
  active: boolean;
  startX: number;
  startY: number;
  targetRotY: number;
  targetRotX: number;
}

function RobotModel({
  reduceMotion,
  dragState,
}: {
  reduceMotion: boolean;
  dragState: React.MutableRefObject<DragState>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const leftGlintRef = useRef<THREE.Mesh>(null);
  const rightGlintRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);

  const pointer = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);
  const elapsedRef = useRef(0);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (dragState.current.active) {
        const dx = event.clientX - dragState.current.startX;
        const dy = event.clientY - dragState.current.startY;
        dragState.current.targetRotY = THREE.MathUtils.clamp(dx * 0.0085, -1.1, 1.1);
        dragState.current.targetRotX = THREE.MathUtils.clamp(dy * 0.0045, -0.45, 0.45);
        return;
      }
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    };

    const handlePointerUp = () => {
      if (dragState.current.active) {
        dragState.current.active = false;
        dragState.current.targetRotY = 0;
        dragState.current.targetRotX = 0;
      }
    };

    const handleScroll = () => {
      const heroHeight = Math.max(window.innerHeight, 600);
      scrollProgress.current = THREE.MathUtils.clamp(window.scrollY / heroHeight, 0, 1);
    };

    const resetPointer = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    handleScroll();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('blur', resetPointer);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('blur', resetPointer);
    };
  }, [dragState]);

  const materials = useMemo(() => {
    const smokedGlass = new THREE.MeshPhysicalMaterial({
      color: '#070e1f',
      metalness: 0.05,
      roughness: 0.08,
      transmission: 0.52,
      thickness: 0.45,
      ior: 1.48,
      transparent: true,
      opacity: 0.44,
      envMapIntensity: 0.75,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      depthWrite: false,
    });

    const darkChassis = new THREE.MeshStandardMaterial({
      color: '#050B19',
      metalness: 0.55,
      roughness: 0.38,
    });

    const metallicDetail = new THREE.MeshStandardMaterial({
      color: '#141d33',
      metalness: 0.82,
      roughness: 0.22,
    });

    const visorPlate = new THREE.MeshStandardMaterial({
      color: '#02050c',
      metalness: 0.4,
      roughness: 0.15,
    });

    const blueEmissive = new THREE.MeshStandardMaterial({
      color: '#2563FF',
      emissive: '#2563FF',
      emissiveIntensity: 2.3,
      metalness: 0.1,
      roughness: 0.15,
      toneMapped: false,
    });

    const deepBlueEmissive = new THREE.MeshStandardMaterial({
      color: '#1744C9',
      emissive: '#1744C9',
      emissiveIntensity: 1.5,
      metalness: 0.15,
      roughness: 0.2,
    });

    const coreMaterial = new THREE.MeshStandardMaterial({
      color: '#2563FF',
      emissive: '#2563FF',
      emissiveIntensity: 2.1,
      metalness: 0,
      roughness: 0.1,
      transparent: true,
      opacity: 0.92,
      toneMapped: false,
    });

    const glintMaterial = new THREE.MeshBasicMaterial({
      color: '#EEF3FF',
    });

    return {
      smokedGlass,
      darkChassis,
      metallicDetail,
      visorPlate,
      blueEmissive,
      deepBlueEmissive,
      coreMaterial,
      glintMaterial,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((material) => material.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    if (reduceMotion) return;

    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;

    // Scroll-controlled camera motion
    const targetCamZ = 4.6 + scrollProgress.current * 0.55;
    const targetCamY = 0.05 - scrollProgress.current * 0.25;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.06);

    if (groupRef.current) {
      // Gentle floating idle movement
      groupRef.current.position.y = Math.sin(t * 1.15) * 0.055 - 0.05;

      if (dragState.current.active) {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          dragState.current.targetRotY,
          0.14,
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          dragState.current.targetRotX,
          0.14,
        );
      } else {
        // Smooth return from drag + pointer-driven subtle lean
        const targetY = pointer.current.x * 0.22 - scrollProgress.current * 0.22;
        const targetX = -pointer.current.y * 0.09 + scrollProgress.current * 0.08;
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetY,
          0.05,
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          targetX,
          0.05,
        );
      }
    }

    if (headRef.current) {
      const headRotX = -pointer.current.y * 0.14;
      const headRotY = pointer.current.x * 0.2;
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        headRotX,
        0.08,
      );
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        headRotY,
        0.08,
      );
    }

    // Friendly periodic blink every ~4.5 seconds
    const blinkCycle = t % 4.6;
    const blinkScaleY =
      blinkCycle > 4.44 ? Math.max(0.14, Math.abs(Math.cos((blinkCycle - 4.44) * 20))) : 1;

    const eyeOffsetX = pointer.current.x * 0.042;
    const eyeOffsetY = pointer.current.y * 0.032;

    if (leftEyeRef.current) {
      leftEyeRef.current.position.x = THREE.MathUtils.lerp(
        leftEyeRef.current.position.x,
        -0.175 + eyeOffsetX,
        0.14,
      );
      leftEyeRef.current.position.y = THREE.MathUtils.lerp(
        leftEyeRef.current.position.y,
        0.04 + eyeOffsetY,
        0.14,
      );
      leftEyeRef.current.scale.y = blinkScaleY;
    }

    if (rightEyeRef.current) {
      rightEyeRef.current.position.x = THREE.MathUtils.lerp(
        rightEyeRef.current.position.x,
        0.175 + eyeOffsetX,
        0.14,
      );
      rightEyeRef.current.position.y = THREE.MathUtils.lerp(
        rightEyeRef.current.position.y,
        0.04 + eyeOffsetY,
        0.14,
      );
      rightEyeRef.current.scale.y = blinkScaleY;
    }

    if (leftGlintRef.current && leftEyeRef.current) {
      leftGlintRef.current.position.x = leftEyeRef.current.position.x + 0.022;
      leftGlintRef.current.position.y = leftEyeRef.current.position.y + 0.024 * blinkScaleY;
      leftGlintRef.current.scale.y = blinkScaleY;
    }

    if (rightGlintRef.current && rightEyeRef.current) {
      rightGlintRef.current.position.x = rightEyeRef.current.position.x + 0.022;
      rightGlintRef.current.position.y = rightEyeRef.current.position.y + 0.024 * blinkScaleY;
      rightGlintRef.current.scale.y = blinkScaleY;
    }

    // Pulsing internal energy core
    const pulse = 1.8 + Math.sin(t * 2.2) * 0.45;
    if (coreRef.current) {
      const mat = coreRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = pulse;
    }
    if (coreLightRef.current) {
      coreLightRef.current.intensity = 1.4 + Math.sin(t * 2.2) * 0.35;
    }
  });

  return (
    <group ref={groupRef} scale={0.96} position={[0, -0.05, 0]}>
      {/* Head Assembly */}
      <group ref={headRef} position={[0, 0.56, 0]}>
        {/* Recessed dark mechanical cranium */}
        <mesh material={materials.darkChassis} scale={[1.04, 0.94, 0.94]}>
          <sphereGeometry args={[0.5, 40, 40]} />
        </mesh>

        {/* Internal structural ribs visible inside smoked glass */}
        <mesh material={materials.metallicDetail} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.51, 0.018, 12, 40]} />
        </mesh>
        <mesh material={materials.metallicDetail} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.14, 0]}>
          <torusGeometry args={[0.48, 0.014, 12, 40]} />
        </mesh>

        {/* Curved front visor housing */}
        <mesh material={materials.visorPlate} position={[0, 0.03, 0.38]} scale={[1.18, 0.72, 0.45]}>
          <sphereGeometry args={[0.32, 32, 24]} />
        </mesh>

        {/* Glowing electric blue digital eyes — positioned clearly in front of inner cranium */}
        <mesh
          ref={leftEyeRef}
          material={materials.blueEmissive}
          position={[-0.175, 0.04, 0.54]}
          rotation={[0, -0.18, 0]}
        >
          <capsuleGeometry args={[0.052, 0.042, 12, 20]} />
        </mesh>
        <mesh
          ref={rightEyeRef}
          material={materials.blueEmissive}
          position={[0.175, 0.04, 0.54]}
          rotation={[0, 0.18, 0]}
        >
          <capsuleGeometry args={[0.052, 0.042, 12, 20]} />
        </mesh>

        {/* Soft light-blue eye highlights */}
        <mesh ref={leftGlintRef} material={materials.glintMaterial} position={[-0.153, 0.064, 0.595]}>
          <sphereGeometry args={[0.015, 12, 12]} />
        </mesh>
        <mesh ref={rightGlintRef} material={materials.glintMaterial} position={[0.197, 0.064, 0.595]}>
          <sphereGeometry args={[0.015, 12, 12]} />
        </mesh>

        {/* Internal eye glow light */}
        <pointLight position={[0, 0.04, 0.62]} intensity={0.9} distance={1.8} color="#2563FF" />

        {/* Subtle lower mechanical circuit strip */}
        <mesh material={materials.metallicDetail} position={[0, -0.25, 0.43]}>
          <boxGeometry args={[0.24, 0.045, 0.04]} />
        </mesh>
        <mesh material={materials.deepBlueEmissive} position={[-0.06, -0.25, 0.455]}>
          <boxGeometry args={[0.04, 0.014, 0.01]} />
        </mesh>
        <mesh material={materials.deepBlueEmissive} position={[0.06, -0.25, 0.455]}>
          <boxGeometry args={[0.04, 0.014, 0.01]} />
        </mesh>

        {/* Side acoustic telemetry ear rings */}
        <group position={[-0.64, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh material={materials.metallicDetail}>
            <torusGeometry args={[0.11, 0.025, 12, 28]} />
          </mesh>
          <mesh material={materials.blueEmissive}>
            <torusGeometry args={[0.075, 0.008, 8, 24]} />
          </mesh>
        </group>
        <group position={[0.64, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh material={materials.metallicDetail}>
            <torusGeometry args={[0.11, 0.025, 12, 28]} />
          </mesh>
          <mesh material={materials.blueEmissive}>
            <torusGeometry args={[0.075, 0.008, 8, 24]} />
          </mesh>
        </group>

        {/* Crown sensor */}
        <mesh material={materials.metallicDetail} position={[0, 0.69, 0]}>
          <cylinderGeometry args={[0.016, 0.028, 0.11, 16]} />
        </mesh>
        <mesh material={materials.blueEmissive} position={[0, 0.76, 0]}>
          <sphereGeometry args={[0.032, 16, 16]} />
        </mesh>

        {/* Outer transparent smoked-glass head shell */}
        <mesh material={materials.smokedGlass} scale={[1.06, 0.96, 0.98]} renderOrder={2}>
          <sphereGeometry args={[0.71, 64, 64]} />
        </mesh>
      </group>

      {/* Articulated neck collar */}
      <group position={[0, -0.14, 0]}>
        <mesh material={materials.metallicDetail}>
          <cylinderGeometry args={[0.095, 0.12, 0.14, 24]} />
        </mesh>
        <mesh material={materials.deepBlueEmissive} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <torusGeometry args={[0.115, 0.01, 8, 28]} />
        </mesh>
      </group>

      {/* Torso Assembly */}
      <group position={[0, -0.68, 0]}>
        {/* Recessed internal chassis */}
        <mesh material={materials.darkChassis}>
          <capsuleGeometry args={[0.23, 0.36, 12, 28]} />
        </mesh>

        {/* Mechanical spine rings */}
        <mesh material={materials.metallicDetail} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.16, 0]}>
          <torusGeometry args={[0.245, 0.014, 10, 32]} />
        </mesh>
        <mesh material={materials.metallicDetail} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.14, 0]}>
          <torusGeometry args={[0.235, 0.014, 10, 32]} />
        </mesh>

        {/* Glowing electric blue internal energy core — clearly visible inside smoked glass */}
        <mesh ref={coreRef} material={materials.coreMaterial} position={[0, 0.04, 0.24]}>
          <sphereGeometry args={[0.105, 28, 28]} />
        </mesh>
        <pointLight ref={coreLightRef} position={[0, 0.04, 0.32]} intensity={1.5} distance={2.2} color="#2563FF" />

        {/* Core containment rings */}
        <mesh material={materials.metallicDetail} position={[0, 0.04, 0.24]}>
          <torusGeometry args={[0.145, 0.016, 12, 32]} />
        </mesh>
        <mesh material={materials.blueEmissive} position={[0, 0.04, 0.25]} rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[0.125, 0.006, 8, 28]} />
        </mesh>

        {/* Outer smoked-glass torso shell */}
        <mesh material={materials.smokedGlass} renderOrder={2}>
          <capsuleGeometry args={[0.38, 0.44, 16, 36]} />
        </mesh>
      </group>

      {/* Floating articulated arms */}
      <group position={[-0.48, -0.6, 0]}>
        <mesh material={materials.darkChassis} rotation={[0, 0, 0.28]}>
          <capsuleGeometry args={[0.06, 0.32, 10, 20]} />
        </mesh>
        <mesh material={materials.metallicDetail} position={[-0.04, 0.14, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
        </mesh>
        <mesh material={materials.blueEmissive} position={[0.06, -0.2, 0.02]}>
          <sphereGeometry args={[0.048, 16, 16]} />
        </mesh>
      </group>
      <group position={[0.48, -0.6, 0]}>
        <mesh material={materials.darkChassis} rotation={[0, 0, -0.28]}>
          <capsuleGeometry args={[0.06, 0.32, 10, 20]} />
        </mesh>
        <mesh material={materials.metallicDetail} position={[0.04, 0.14, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
        </mesh>
        <mesh material={materials.blueEmissive} position={[-0.06, -0.2, 0.02]}>
          <sphereGeometry args={[0.048, 16, 16]} />
        </mesh>
      </group>

      {/* Hover propulsion ring base */}
      <group position={[0, -1.25, 0]}>
        <mesh material={materials.metallicDetail}>
          <cylinderGeometry args={[0.22, 0.28, 0.055, 28]} />
        </mesh>
        <mesh material={materials.blueEmissive} position={[0, 0.035, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.21, 0.01, 10, 36]} />
        </mesh>
      </group>
    </group>
  );
}

function SceneSetup({ onError }: { onError?: () => void }) {
  const { gl } = useThree();

  useEffect(() => {
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onError?.();
    };
    gl.domElement.addEventListener('webglcontextlost', handleContextLost);
    return () => {
      gl.domElement.removeEventListener('webglcontextlost', handleContextLost);
    };
  }, [gl, onError]);

  return null;
}

export function RobotScene({ onError }: RobotSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<DragState>({
    active: false,
    startX: 0,
    startY: 0,
    targetRotY: 0,
    targetRotX: 0,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const isMobile = useMediaQuery('(max-width: 810px)');
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const handleError = useCallback(() => {
    onError?.();
  }, [onError]);

  // Suspend rendering when hero is scrolled offscreen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const resetDragging = () => setIsDragging(false);
    window.addEventListener('pointerup', resetDragging, { passive: true });
    window.addEventListener('pointercancel', resetDragging, { passive: true });
    return () => {
      window.removeEventListener('pointerup', resetDragging);
      window.removeEventListener('pointercancel', resetDragging);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`hero-robot-canvas ${isDragging ? 'hero-robot-canvas--dragging' : ''}`}
      aria-hidden="true"
      onPointerDown={(event) => {
        if (reduceMotion) return;
        dragState.current.active = true;
        dragState.current.startX = event.clientX;
        dragState.current.startY = event.clientY;
        setIsDragging(true);
      }}
    >
      <Canvas
        camera={{ position: [0, 0.05, 4.6], fov: 40 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        frameloop={reduceMotion || !isVisible ? 'demand' : 'always'}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          if (!gl) {
            handleError();
          }
        }}
      >
        <ambientLight intensity={0.28} color="#EEF3FF" />
        <directionalLight position={[3, 4, 4]} intensity={0.65} color="#EEF3FF" />
        <pointLight position={[-3.5, 1.8, 3]} intensity={1.8} color="#2563FF" distance={10} />
        <pointLight position={[2.8, -1.2, 2.5]} intensity={1.1} color="#1744C9" distance={8} />
        <pointLight position={[2.2, 2.2, -1.5]} intensity={1.6} color="#2563FF" distance={8} />
        <spotLight position={[0, 4.5, 1.5]} intensity={0.85} angle={0.55} penumbra={0.9} color="#EEF3FF" />

        {/* Procedural studio environment in approved palette — zero external network requests */}
        <Environment resolution={128}>
          <Lightformer
            form="ring"
            intensity={2.2}
            color="#2563FF"
            position={[-3, 2, 2]}
            scale={3.5}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#1744C9"
            position={[3.5, -1, 1]}
            scale={[3, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            color="#EEF3FF"
            position={[0, 4.5, -1]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[4, 2, 1]}
          />
        </Environment>

        <RobotModel reduceMotion={reduceMotion} dragState={dragState} />
        <SceneSetup onError={handleError} />
      </Canvas>
    </div>
  );
}
