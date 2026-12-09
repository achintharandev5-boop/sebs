'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import type { ServiceCategory } from '@/config/homepage-redesign';
import { useMediaQuery } from '@/hooks/useMediaQuery';

type VisualKey = ServiceCategory['visualKey'];

function useServiceMaterials() {
  return useMemo(() => ({
    glass: new THREE.MeshPhysicalMaterial({
      color: '#050B19',
      metalness: 0.18,
      roughness: 0.2,
      transmission: 0.42,
      thickness: 0.18,
      ior: 1.38,
      transparent: true,
      opacity: 0.52,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      depthWrite: false,
      envMapIntensity: 1.2,
    }),
    dark: new THREE.MeshStandardMaterial({
      color: '#111111',
      metalness: 0.72,
      roughness: 0.3,
      envMapIntensity: 1.1,
    }),
    steel: new THREE.MeshStandardMaterial({
      color: '#EEF3FF',
      metalness: 0.68,
      roughness: 0.26,
      envMapIntensity: 1.25,
    }),
    blue: new THREE.MeshStandardMaterial({
      color: '#2563FF',
      emissive: '#2563FF',
      emissiveIntensity: 0.9,
      metalness: 0.28,
      roughness: 0.24,
    }),
    deepBlue: new THREE.MeshStandardMaterial({
      color: '#1744C9',
      emissive: '#1744C9',
      emissiveIntensity: 0.58,
      metalness: 0.42,
      roughness: 0.3,
    }),
  }), []);
}

function Beam({
  from,
  to,
  material,
  radius = 0.018,
}: {
  from: THREE.Vector3;
  to: THREE.Vector3;
  material: THREE.Material;
  radius?: number;
}) {
  const direction = new THREE.Vector3().subVectors(to, from);
  const length = direction.length();
  const midpoint = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.normalize(),
  );

  return (
    <mesh position={midpoint} quaternion={quaternion} material={material}>
      <cylinderGeometry args={[radius, radius, length, 8]} />
    </mesh>
  );
}

function CodeModules({ materials }: { materials: ReturnType<typeof useServiceMaterials> }) {
  return (
    <group>
      {[-0.32, 0.2].map((x, index) => (
        <group key={x} position={[x, index ? -0.15 : 0.18, index ? -0.18 : 0.12]} rotation={[0.06, index ? -0.2 : 0.14, index ? -0.06 : 0.04]}>
          <mesh material={materials.dark}>
            <boxGeometry args={[1.48, 0.94, 0.09]} />
          </mesh>
          <mesh material={materials.glass} position={[0, 0, 0.055]}>
            <boxGeometry args={[1.44, 0.9, 0.035]} />
          </mesh>
          <mesh material={materials.steel} position={[-0.54, 0.31, 0.09]}>
            <boxGeometry args={[0.1, 0.1, 0.025]} />
          </mesh>
          {[0, 1, 2, 3].map((row) => (
            <group key={row} position={[-0.39 + (row % 2) * 0.08, 0.13 - row * 0.15, 0.085]}>
              <mesh material={row === 0 ? materials.blue : materials.steel}>
                <boxGeometry args={[0.32 + (row % 2) * 0.12, 0.035, 0.018]} />
              </mesh>
              <mesh material={materials.deepBlue} position={[0.43, 0, 0]}>
                <boxGeometry args={[0.24, 0.035, 0.018]} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      <Beam from={new THREE.Vector3(-0.15, 0.15, 0)} to={new THREE.Vector3(0.15, -0.12, 0)} material={materials.blue} />
      <mesh material={materials.steel} position={[0, 0, -0.3]}>
        <torusGeometry args={[0.18, 0.025, 12, 48]} />
      </mesh>
    </group>
  );
}

function DeviceModels({ materials }: { materials: ReturnType<typeof useServiceMaterials> }) {
  return (
    <group>
      <group position={[-0.18, 0.05, -0.12]} rotation={[0.04, -0.1, -0.04]}>
        <mesh material={materials.dark}>
          <boxGeometry args={[2, 1.25, 0.1]} />
        </mesh>
        <mesh material={materials.steel} position={[0, 0, 0.056]}>
          <boxGeometry args={[1.88, 1.13, 0.018]} />
        </mesh>
        <mesh material={materials.glass} position={[0, 0, 0.07]}>
          <boxGeometry args={[1.84, 1.09, 0.014]} />
        </mesh>
        <mesh material={materials.blue} position={[-0.48, 0.32, 0.085]}>
          <boxGeometry args={[0.62, 0.09, 0.016]} />
        </mesh>
        {[0, 1, 2].map((row) => (
          <mesh key={row} material={row === 0 ? materials.deepBlue : materials.steel} position={[-0.4, 0.06 - row * 0.19, 0.085]}>
            <boxGeometry args={[0.8 - row * 0.13, 0.035, 0.016]} />
          </mesh>
        ))}
        <mesh material={materials.dark} position={[0, -0.72, -0.05]} rotation={[0.08, 0, 0]}>
          <boxGeometry args={[2.35, 0.1, 0.6]} />
        </mesh>
      </group>
      <group position={[0.85, -0.3, 0.52]} rotation={[0, -0.28, 0.06]}>
        <mesh material={materials.steel}>
          <boxGeometry args={[0.55, 1.05, 0.1]} />
        </mesh>
        <mesh material={materials.dark} position={[0, 0, 0.056]}>
          <boxGeometry args={[0.49, 0.96, 0.018]} />
        </mesh>
        <mesh material={materials.blue} position={[0, 0.22, 0.07]}>
          <boxGeometry args={[0.38, 0.21, 0.018]} />
        </mesh>
        {[0, 1, 2].map((row) => (
          <mesh key={row} material={materials.steel} position={[0, 0.02 - row * 0.13, 0.07]}>
            <boxGeometry args={[0.3 - row * 0.04, 0.025, 0.012]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Processor({ materials }: { materials: ReturnType<typeof useServiceMaterials> }) {
  return (
    <group>
      <mesh material={materials.dark}>
        <boxGeometry args={[1.35, 1.35, 0.28]} />
      </mesh>
      <mesh material={materials.steel} position={[0, 0, 0.15]}>
        <boxGeometry args={[1.16, 1.16, 0.08]} />
      </mesh>
      <mesh material={materials.glass} position={[0, 0, 0.205]}>
        <boxGeometry args={[1.05, 1.05, 0.05]} />
      </mesh>
      <mesh material={materials.blue} position={[0, 0, 0.245]}>
        <octahedronGeometry args={[0.34, 1]} />
      </mesh>
      <mesh material={materials.steel} position={[0, 0, 0.37]} rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[0.54, 0.018, 10, 64]} />
      </mesh>
      <mesh material={materials.deepBlue} position={[0, 0, 0.39]} rotation={[Math.PI / 2, 0.2, 0.1]}>
        <torusGeometry args={[0.72, 0.014, 10, 64]} />
      </mesh>
      {Array.from({ length: 20 }, (_, index) => {
        const side = Math.floor(index / 5);
        const step = (index % 5) - 2;
        const offset = step * 0.19;
        const coords: [number, number, number] =
          side === 0 ? [-0.76, offset, 0] :
          side === 1 ? [0.76, offset, 0] :
          side === 2 ? [offset, -0.76, 0] : [offset, 0.76, 0];
        const rotation: [number, number, number] =
          side < 2 ? [0, 0, Math.PI / 2] : [0, 0, 0];
        return (
          <mesh key={index} material={materials.steel} position={coords} rotation={rotation}>
            <cylinderGeometry args={[0.025, 0.025, 0.18, 8]} />
          </mesh>
        );
      })}
    </group>
  );
}

function CloudInfrastructure({ materials }: { materials: ReturnType<typeof useServiceMaterials> }) {
  const nodes = [
    new THREE.Vector3(-0.82, -0.2, 0.15),
    new THREE.Vector3(-0.28, 0.5, 0),
    new THREE.Vector3(0.42, 0.48, -0.12),
    new THREE.Vector3(0.88, -0.15, 0.08),
    new THREE.Vector3(0.05, -0.55, 0.2),
  ];

  return (
    <group>
      <group>
        {[[-0.45, 0.05, 0], [0, 0.32, 0], [0.42, 0.04, 0]].map((position, index) => (
          <mesh key={index} material={materials.glass} position={position as [number, number, number]} scale={index === 1 ? 1 : 0.8}>
            <sphereGeometry args={[0.46, 32, 24]} />
          </mesh>
        ))}
        <mesh material={materials.dark} position={[0, -0.18, 0]}>
          <boxGeometry args={[1.35, 0.42, 0.7]} />
        </mesh>
        <mesh material={materials.blue} position={[0, -0.1, 0.37]}>
          <boxGeometry args={[0.7, 0.045, 0.025]} />
        </mesh>
      </group>
      {nodes.slice(0, -1).map((node, index) => (
        <Beam key={index} from={node} to={nodes[index + 1]} material={index % 2 ? materials.steel : materials.blue} radius={0.012} />
      ))}
      {nodes.map((node, index) => (
        <mesh key={index} material={index % 2 ? materials.steel : materials.blue} position={node}>
          <sphereGeometry args={[0.075, 18, 18]} />
        </mesh>
      ))}
      <mesh material={materials.deepBlue} rotation={[Math.PI / 2.8, 0.3, 0]}>
        <torusGeometry args={[1.28, 0.014, 8, 80]} />
      </mesh>
    </group>
  );
}

function ServerRack({ materials }: { materials: ReturnType<typeof useServiceMaterials> }) {
  return (
    <group>
      {[-0.72, 0, 0.72].map((x, rackIndex) => (
        <group key={rackIndex} position={[x, 0, rackIndex === 1 ? 0.12 : -0.16]} rotation={[0, rackIndex === 1 ? 0 : -0.08, 0]}>
          <mesh material={materials.steel}>
            <boxGeometry args={[0.62, 1.7, 0.58]} />
          </mesh>
          <mesh material={materials.dark} position={[0, 0, 0.3]}>
            <boxGeometry args={[0.54, 1.62, 0.04]} />
          </mesh>
          {[-0.58, -0.2, 0.18, 0.56].map((y, slot) => (
            <group key={slot} position={[0, y, 0.33]}>
              <mesh material={materials.dark}>
                <boxGeometry args={[0.48, 0.28, 0.06]} />
              </mesh>
              <mesh material={slot % 2 ? materials.deepBlue : materials.blue} position={[-0.16, 0, 0.04]}>
                <boxGeometry args={[0.06, 0.06, 0.02]} />
              </mesh>
              {[0, 1, 2].map((light) => (
                <mesh key={light} material={light === 0 ? materials.steel : materials.deepBlue} position={[0.02 + light * 0.07, 0, 0.04]}>
                  <sphereGeometry args={[0.018, 8, 8]} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}
      <Beam from={new THREE.Vector3(-1.04, 0.94, 0)} to={new THREE.Vector3(1.04, 0.94, 0)} material={materials.blue} radius={0.024} />
      <Beam from={new THREE.Vector3(-1.04, -0.94, 0)} to={new THREE.Vector3(1.04, -0.94, 0)} material={materials.steel} radius={0.02} />
    </group>
  );
}

function Shield({ materials }: { materials: ReturnType<typeof useServiceMaterials> }) {
  const shieldGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.95);
    shape.lineTo(0.75, 0.62);
    shape.lineTo(0.68, -0.18);
    shape.quadraticCurveTo(0.55, -0.68, 0, -1);
    shape.quadraticCurveTo(-0.55, -0.68, -0.68, -0.18);
    shape.lineTo(-0.75, 0.62);
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.09, bevelEnabled: true, bevelSegments: 3, bevelSize: 0.05, bevelThickness: 0.04 });
    geometry.center();
    return geometry;
  }, []);

  useEffect(() => () => shieldGeometry.dispose(), [shieldGeometry]);

  return (
    <group>
      <mesh geometry={shieldGeometry} material={materials.glass} scale={1.18} />
      <mesh geometry={shieldGeometry} material={materials.blue} scale={1.04} position={[0, 0, -0.04]}>
        <meshBasicMaterial attach="material" color="#2563FF" wireframe transparent opacity={0.62} />
      </mesh>
      <mesh material={materials.steel} position={[0, 0.08, 0.12]}>
        <octahedronGeometry args={[0.32, 1]} />
      </mesh>
      <mesh material={materials.blue} position={[0, 0.08, 0.16]}>
        <torusGeometry args={[0.34, 0.026, 10, 48]} />
      </mesh>
      <Beam from={new THREE.Vector3(0, -0.35, 0.2)} to={new THREE.Vector3(0, 0.02, 0.2)} material={materials.blue} radius={0.035} />
    </group>
  );
}

function SupportMechanism({ materials }: { materials: ReturnType<typeof useServiceMaterials> }) {
  return (
    <group>
      <mesh material={materials.dark} rotation={[Math.PI / 2.5, 0.3, 0]}>
        <torusGeometry args={[0.72, 0.12, 18, 64]} />
      </mesh>
      <mesh material={materials.steel} rotation={[0.6, Math.PI / 2.7, 0.2]}>
        <torusGeometry args={[0.54, 0.055, 14, 56]} />
      </mesh>
      <mesh material={materials.blue} rotation={[0.2, 0.2, Math.PI / 2]}>
        <torusGeometry args={[0.34, 0.028, 10, 48]} />
      </mesh>
      <mesh material={materials.steel}>
        <cylinderGeometry args={[0.28, 0.36, 0.48, 12]} />
      </mesh>
      {Array.from({ length: 8 }, (_, index) => {
        const angle = (index / 8) * Math.PI * 2;
        const position: [number, number, number] = [Math.cos(angle) * 0.8, Math.sin(angle) * 0.8, 0.08];
        return (
          <group key={index} position={position} rotation={[0, 0, angle]}>
            <mesh material={materials.steel} position={[0, 0.1, 0]}>
              <boxGeometry args={[0.22, 0.3, 0.12]} />
            </mesh>
            <mesh material={materials.blue} position={[0, 0.26, 0]}>
              <sphereGeometry args={[0.055, 12, 12]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function StrategyNetwork({ materials }: { materials: ReturnType<typeof useServiceMaterials> }) {
  const nodes = [
    new THREE.Vector3(0, 0.1, 0.12),
    new THREE.Vector3(-0.88, 0.5, -0.1),
    new THREE.Vector3(0.88, 0.5, -0.1),
    new THREE.Vector3(-0.72, -0.58, 0.18),
    new THREE.Vector3(0.72, -0.58, 0.18),
    new THREE.Vector3(0, 0.9, -0.32),
    new THREE.Vector3(0, -0.92, -0.28),
  ];
  const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 6], [1, 2], [3, 4]];

  return (
    <group>
      {edges.map(([a, b], index) => (
        <Beam key={index} from={nodes[a]} to={nodes[b]} material={index % 3 === 0 ? materials.blue : materials.steel} radius={0.012} />
      ))}
      {nodes.map((node, index) => (
        <group key={index} position={node}>
          <mesh material={index === 0 ? materials.blue : materials.glass}>
            <icosahedronGeometry args={[index === 0 ? 0.2 : 0.13, 1]} />
          </mesh>
          <mesh material={materials.steel}>
            <sphereGeometry args={[index === 0 ? 0.11 : 0.07, 16, 16]} />
          </mesh>
          <pointLight color="#2563FF" intensity={index === 0 ? 0.55 : 0.18} distance={0.8} />
        </group>
      ))}
      <mesh material={materials.deepBlue} rotation={[0.8, 0.1, 0.2]}>
        <torusGeometry args={[1.18, 0.013, 8, 64]} />
      </mesh>
    </group>
  );
}

function ServiceArtifact({
  visualKey,
  reduceMotion,
}: {
  visualKey: VisualKey;
  reduceMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const materials = useServiceMaterials();
  const elapsedRef = useRef(0);

  useEffect(() => {
    return () => Object.values(materials).forEach((material) => material.dispose());
  }, [materials]);

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.scale.setScalar(0.92);
      groupRef.current.rotation.y += 0.22;
    }
  }, [visualKey]);

  useFrame((_, delta) => {
    if (reduceMotion || !groupRef.current) return;
    elapsedRef.current += Math.min(delta, 0.05);
    const time = elapsedRef.current;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, Math.sin(time * 0.26) * 0.16, 0.025);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, Math.cos(time * 0.22) * 0.06, 0.025);
    groupRef.current.position.y = Math.sin(time * 0.7) * 0.045;
    groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.04);
  });

  return (
    <group ref={groupRef} scale={0.92}>
      {visualKey === 'software' && <CodeModules materials={materials} />}
      {visualKey === 'digital' && <DeviceModels materials={materials} />}
      {visualKey === 'ai' && <Processor materials={materials} />}
      {visualKey === 'cloud' && <CloudInfrastructure materials={materials} />}
      {visualKey === 'networking' && <ServerRack materials={materials} />}
      {visualKey === 'cybersecurity' && <Shield materials={materials} />}
      {visualKey === 'managed' && <SupportMechanism materials={materials} />}
      {visualKey === 'consulting' && <StrategyNetwork materials={materials} />}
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
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.01, rootMargin: '140px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="services-v4__canvas"
      data-scene-visible={isVisible}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 4.4], fov: 36 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.6]}
        frameloop={reduceMotion || !isVisible ? 'demand' : 'always'}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          if (!gl) onError?.();
        }}
      >
        <ambientLight intensity={0.65} color="#EEF3FF" />
        <directionalLight position={[0, 3, 5]} intensity={1.6} color="#EEF3FF" />
        <directionalLight position={[-4, 1, -2]} intensity={1.2} color="#2563FF" />
        <pointLight position={[3, -2, 3]} intensity={0.9} color="#1744C9" distance={8} />
        <Environment resolution={192}>
          <Lightformer form="rect" intensity={2.2} color="#EEF3FF" position={[0, 3, 4]} scale={[5, 2, 1]} />
          <Lightformer form="ring" intensity={1.8} color="#2563FF" position={[-3, 1, -2]} scale={3} />
          <Lightformer form="rect" intensity={1.3} color="#EEF3FF" position={[3, 1, -1]} scale={[2, 4, 1]} />
        </Environment>
        <ServiceArtifact visualKey={visualKey} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
