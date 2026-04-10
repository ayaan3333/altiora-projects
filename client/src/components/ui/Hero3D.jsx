import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sphere, MeshDistortMaterial, RoundedBox } from '@react-three/drei';

const AbstractStructure = () => {
  const groupRef = useRef();
  
  // Rotate the entire abstract structure slowly
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Floating Sphere (Shine Gold Abstract) */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
        <Sphere args={[1.5, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial 
            color="#FFD700" 
            envMapIntensity={1} 
            clearcoat={1} 
            clearcoatRoughness={0.1} 
            metalness={0.8}
            roughness={0.2}
            distort={0.4} 
            speed={2} 
          />
        </Sphere>
      </Float>

      {/* Orbiting Architecture Nodes (Cobalt Blue) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const radius = 3.5;
        const angle = (i / 8) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(angle * 3) * 1.5;

        return (
          <Float key={i} speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
            <RoundedBox 
              args={[0.8, 0.8, 0.8]} 
              position={[x, y, z]} 
              radius={0.1} 
              smoothness={4}
            >
              <meshStandardMaterial 
                color="#0047AB" 
                metalness={0.6}
                roughness={0.1}
                envMapIntensity={2}
              />
            </RoundedBox>
          </Float>
        );
      })}

      {/* Outer Ring / Framework */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4.5, 0.05, 16, 100]} />
        <meshStandardMaterial color="#0A1F3C" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh rotation={[Math.PI / 2.5, Math.PI / 4, 0]}>
        <torusGeometry args={[5, 0.03, 16, 100]} />
        <meshStandardMaterial color="#1D90F5" opacity={0.6} transparent />
      </mesh>
    </group>
  );
};

const Hero3D = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, 2]} 
        gl={{ antialias: true }}
      >
        {/* Soft, slightly futuristic lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} color="#F4F7F9" />
        <spotLight position={[-5, 5, -5]} angle={0.3} penumbra={1} intensity={2} color="#0047AB" />
        
        <AbstractStructure />
        
        {/* Environment reflections */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default Hero3D;
