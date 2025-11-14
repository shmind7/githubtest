import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Electron({ position, speed, color }) {
  const ref = useRef();
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * speed) * 5;
      ref.current.material.opacity = 0.6 + Math.sin(state.clock.elapsedTime * speed * 2) * 0.4;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshBasicMaterial color={color} transparent opacity={0.8} />
      <pointLight color={color} intensity={0.5} distance={2} />
    </mesh>
  );
}

function Wire() {
  const points = useMemo(() => {
    const pts = [];
    for (let i = -5; i <= 5; i += 0.1) {
      pts.push(new THREE.Vector3(i, 0, 0));
    }
    return pts;
  }, []);

  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    return geometry;
  }, [points]);

  return (
    <>
      <line geometry={lineGeometry}>
        <lineBasicMaterial color="#64748b" linewidth={3} />
      </line>
      <mesh position={[-5, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.5, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[5, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.5, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
      </mesh>
    </>
  );
}

function ElectronStream() {
  const electrons = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 12; i++) {
      arr.push({
        position: [-5 + i * 0.8, 0, 0],
        speed: 1 + Math.random() * 0.5,
        color: '#3b82f6'
      });
    }
    return arr;
  }, []);

  return (
    <group>
      <Wire />
      {electrons.map((electron, idx) => (
        <Electron key={idx} {...electron} />
      ))}
    </group>
  );
}

export default function ElectronFlow() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 3, 8], fov: 50 }}>
        <color attach="background" args={['#0f172a']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[0, 5, 5]} intensity={1} />
        <ElectronStream />
      </Canvas>
    </div>
  );
}
