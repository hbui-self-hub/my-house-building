"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, ContactShadows, RoundedBox, Float } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

function ModernHouse({ wallColor, roofColor }: { wallColor: string; roofColor: string }) {
  return (
    <group position={[0, 0, 0]}>
      {/* Foundation Base */}
      <RoundedBox args={[14, 0.5, 12]} position={[0, 0.25, 0]} radius={0.05} smoothness={4} receiveShadow>
        <meshStandardMaterial color="#e2e8f0" roughness={0.8} />
      </RoundedBox>

      {/* Main Building Structure (Configurable Wall) */}
      <RoundedBox args={[8, 4, 6]} position={[0, 2.5, 0]} radius={0.1} smoothness={4} castShadow receiveShadow>
        {/* Animated standard material could be used, but normal material binds well */}
        <meshStandardMaterial color={wallColor} roughness={0.2} metalness={0.1} />
      </RoundedBox>

      {/* Secondary Structure */}
      <RoundedBox args={[5, 3, 5]} position={[-6.5, 2, 0.5]} radius={0.1} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color={wallColor} roughness={0.4} metalness={0.2} />
      </RoundedBox>

      {/* Large Modern Glass Window (Front) */}
      <mesh position={[0, 2.5, 3.01]}>
        <planeGeometry args={[6, 3]} />
        <meshPhysicalMaterial 
          transmission={0.9} 
          opacity={1} 
          metalness={0.1} 
          roughness={0.1} 
          ior={1.5} 
          thickness={0.5} 
          color="#bae6fd" 
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Window Frame */}
      <mesh position={[0, 2.5, 3.02]}>
        <boxGeometry args={[6.2, 3.2, 0.1]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* Door */}
      <mesh position={[-2, 1.5, 3.03]}>
        <boxGeometry args={[1.2, 2.2, 0.2]} />
        <meshStandardMaterial color="#f0f9ff" roughness={0.1} />
      </mesh>

      {/* Overhanging Roof (Configurable Roof) */}
      <RoundedBox args={[9, 0.4, 3]} position={[0, 4.7, 2]} radius={0.05} smoothness={4} castShadow>
        <meshStandardMaterial color={roofColor} roughness={0.6} />
      </RoundedBox>
      <RoundedBox args={[6, 0.4, 6]} position={[-6.5, 3.7, 0.5]} radius={0.05} smoothness={4} castShadow>
        <meshStandardMaterial color={roofColor} roughness={0.6} />
      </RoundedBox>

      {/* Side wooden accent slats */}
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={i} position={[4.1, 2.5, -1 + i * 0.4]}>
          <boxGeometry args={[0.1, 3.5, 0.1]} />
          <meshStandardMaterial color="#8b5a2b" roughness={0.7} />
        </mesh>
      ))}

      {/* Decorative Tree/Shrub */}
      <group position={[5, 0.5, 4]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 1]} />
          <meshStandardMaterial color="#5c4033" />
        </mesh>
        <mesh position={[0, 1.5, 0]} castShadow>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color="#22c55e" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

export default function HouseCanvas({ 
  wallColor = "#ffffff", 
  roofColor = "#1e293b" 
}: { 
  wallColor?: string; 
  roofColor?: string; 
}) {
  return (
    <Canvas shadows camera={{ position: [12, 8, 16], fov: 35 }}>
      <color attach="background" args={['#0f172a']} />
      
      <Suspense fallback={null}>
        <Environment preset="city" />
        
        <ambientLight intensity={0.4} />
        <directionalLight 
          castShadow 
          position={[10, 20, 15]} 
          intensity={1.5} 
          shadow-mapSize={[2048, 2048]} 
        />
        <pointLight position={[-10, 10, -10]} intensity={0.5} color="#bae6fd" />

        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
          <ModernHouse wallColor={wallColor} roofColor={roofColor} />
        </Float>

        <ContactShadows 
          position={[0, 0, 0]} 
          resolution={1024} 
          scale={30} 
          blur={2.5} 
          opacity={0.6} 
          far={10} 
          color="#000000" 
        />
        
        <OrbitControls 
          makeDefault 
          autoRotate 
          autoRotateSpeed={0.5} 
          enablePan={false} 
          minPolarAngle={Math.PI / 6} 
          maxPolarAngle={Math.PI / 2.1} 
          minDistance={10}
          maxDistance={30}
        />
      </Suspense>
    </Canvas>
  );
}
