import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function Battery({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.8, 0.1, 0.4]} />
        <meshStandardMaterial color="#ef4444" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <boxGeometry args={[0.8, 0.1, 0.4]} />
        <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.6, 0.5, 0.3]} />
        <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Bulb({ position, isOn }) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial 
          color={isOn ? '#fbbf24' : '#64748b'} 
          emissive={isOn ? '#fbbf24' : '#000000'}
          emissiveIntensity={isOn ? 1 : 0}
          transparent
          opacity={0.8}
        />
      </mesh>
      {isOn && <pointLight color="#fbbf24" intensity={2} distance={5} />}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.3, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Wire({ start, end, color = '#64748b' }) {
  const midPoint = [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2,
    (start[2] + end[2]) / 2
  ];
  
  const length = Math.sqrt(
    Math.pow(end[0] - start[0], 2) +
    Math.pow(end[1] - start[1], 2) +
    Math.pow(end[2] - start[2], 2)
  );

  const angle = Math.atan2(end[1] - start[1], end[0] - start[0]);

  return (
    <mesh position={midPoint} rotation={[0, 0, angle]}>
      <cylinderGeometry args={[0.05, 0.05, length, 8]} rotation={[0, 0, Math.PI / 2]} />
      <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} />
    </mesh>
  );
}

function Switch({ position, isOn, onClick }) {
  return (
    <group position={position} onClick={onClick}>
      <mesh>
        <boxGeometry args={[0.6, 0.3, 0.2]} />
        <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.2, 0]} rotation={[0, 0, isOn ? 0 : -0.5]}>
        <boxGeometry args={[0.4, 0.1, 0.15]} />
        <meshStandardMaterial color={isOn ? '#10b981' : '#ef4444'} metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Circuit3D({ isOn }) {
  return (
    <group>
      <Battery position={[-3, 0, 0]} />
      <Bulb position={[3, 0, 0]} isOn={isOn} />
      <Switch position={[0, 2, 0]} isOn={isOn} />
      
      <Wire start={[-2.5, 0, 0]} end={[-0.3, 2, 0]} color={isOn ? '#3b82f6' : '#64748b'} />
      <Wire start={[0.3, 2, 0]} end={[2.5, 0, 0]} color={isOn ? '#3b82f6' : '#64748b'} />
      <Wire start={[-2.5, -0.5, 0]} end={[2.5, -0.5, 0]} color={isOn ? '#3b82f6' : '#64748b'} />
    </group>
  );
}

export default function CircuitBuilder() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }} style={{ pointerEvents: 'none' }}>
        <color attach="background" args={['#0f172a']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, 5]} intensity={0.5} />
        <Circuit3D isOn={isOn} />
        <OrbitControls enableZoom={false} />
      </Canvas>
      <button
        onClick={() => setIsOn(!isOn)}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg shadow-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 z-50"
        style={{ pointerEvents: 'auto' }}
      >
        {isOn ? 'Turn OFF' : 'Turn ON'}
      </button>
    </div>
  );
}
