import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function LightningBolt({ start, end, color = '#00d4ff', intensity = 1 }) {
  const ref = useRef();
  
  const points = useMemo(() => {
    const pts = [];
    const segments = 20;
    const displacement = 0.5;
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = start[0] + (end[0] - start[0]) * t + (Math.random() - 0.5) * displacement * (1 - Math.abs(t - 0.5) * 2);
      const y = start[1] + (end[1] - start[1]) * t + (Math.random() - 0.5) * displacement * (1 - Math.abs(t - 0.5) * 2);
      const z = start[2] + (end[2] - start[2]) * t + (Math.random() - 0.5) * displacement * (1 - Math.abs(t - 0.5) * 2);
      pts.push(new THREE.Vector3(x, y, z));
    }
    
    return pts;
  }, [start, end]);

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const tubeGeometry = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.05, 8, false), [curve]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.material.opacity = 0.7 + Math.sin(state.clock.elapsedTime * 10) * 0.3;
    }
  });

  return (
    <mesh ref={ref} geometry={tubeGeometry}>
      <meshBasicMaterial color={color} transparent opacity={0.8} />
      <pointLight position={end} color={color} intensity={intensity * 2} distance={5} />
    </mesh>
  );
}

function AnimatedLightning({ animate = true }) {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current && animate) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  const bolts = useMemo(() => [
    { start: [0, 5, 0], end: [0, -2, 0], color: '#00d4ff', intensity: 2 },
    { start: [0, -2, 0], end: [-1.5, -4, 0.5], color: '#0099ff', intensity: 1.5 },
    { start: [0, -2, 0], end: [1.2, -4, -0.3], color: '#0099ff', intensity: 1.5 },
    { start: [-1.5, -4, 0.5], end: [-2, -5.5, 1], color: '#0066ff', intensity: 1 },
    { start: [1.2, -4, -0.3], end: [2.5, -5.5, -0.5], color: '#0066ff', intensity: 1 },
  ], []);

  return (
    <group ref={groupRef}>
      {bolts.map((bolt, idx) => (
        <LightningBolt key={idx} {...bolt} />
      ))}
      <pointLight position={[0, 5, 0]} color="#ffffff" intensity={3} distance={10} />
    </group>
  );
}

function Clouds() {
  return (
    <group position={[0, 5, 0]}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 16, 16]} />
        <meshStandardMaterial color="#334155" opacity={0.7} transparent />
      </mesh>
      <mesh position={[-1, 0.2, 0.5]}>
        <sphereGeometry args={[1.2, 16, 16]} />
        <meshStandardMaterial color="#334155" opacity={0.7} transparent />
      </mesh>
      <mesh position={[1, 0.1, -0.3]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#334155" opacity={0.7} transparent />
      </mesh>
    </group>
  );
}

export default function Lightning3D({ showClouds = true, animate = true, enableControls = false }) {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 12], fov: 50 }}>
        <color attach="background" args={['#0f172a']} />
        <ambientLight intensity={0.3} />
        {showClouds && <Clouds />}
        <AnimatedLightning animate={animate} />
        {enableControls && <OrbitControls />}
      </Canvas>
    </div>
  );
}
