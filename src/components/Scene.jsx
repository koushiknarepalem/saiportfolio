import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox, MeshDistortMaterial } from '@react-three/drei';

const Stone = ({ position, color, scale = 1, speed = 1 }) => {
  const mesh = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed;
    if (mesh.current) {
      mesh.current.rotation.x = Math.sin(t / 2) / 4;
      mesh.current.rotation.y = Math.cos(t / 3) / 4;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1}>
      <mesh position={position} ref={mesh} scale={scale}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial 
          color={color} 
          speed={speed} 
          distort={0.4} 
          radius={1} 
          metalness={0.8}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.05}
        />
      </mesh>
    </Float>
  );
};

const Scene = ({ isMinimal = false }) => {
  return (
    <>
      <Stone position={[-8, 4, -5]} color="#111" scale={2} speed={0.5} />
      <Stone position={[10, -5, -8]} color="#111" scale={3} speed={0.3} />
      <Stone position={[5, 6, -10]} color="#1a1a1a" scale={1.5} speed={0.8} />
      
      {!isMinimal && (
        <>
          <Stone position={[-5, -6, -5]} color="#222" scale={2.5} speed={0.4} />
          <Stone position={[0, 0, -15]} color="#050505" scale={5} speed={0.2} />
        </>
      )}

      <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aff" />
    </>
  );
};

export default Scene;
