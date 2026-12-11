import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, ContactShadows, Environment, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { Maximize, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

interface Vehicle3DModelProps {
  color?: string;
  bodyType?: 'suv' | 'sedan' | 'coupe' | 'pickup';
}

function ProceduralCar({ color = '#C9A96E', bodyType = 'suv' }: Vehicle3DModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      // Very subtle idle breathing rotation if not actively orbiting
      groupRef.current.rotation.y += delta * 0.03;
    }
  });

  const isSedan = bodyType === 'sedan';
  const isPickup = bodyType === 'pickup';

  return (
    <group ref={groupRef} dispose={null} position={[0, 0, 0]}>
      {/* Main Chassis Body */}
      <mesh position={[0, isSedan ? 0.6 : 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[isSedan ? 1.9 : 2.1, isSedan ? 0.6 : 0.8, isSedan ? 4.6 : 4.8]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.85} />
      </mesh>

      {/* Cabin / Greenhouse */}
      <mesh position={[0, isSedan ? 1.15 : 1.35, isSedan ? -0.1 : -0.2]} castShadow>
        <boxGeometry args={[1.65, 0.65, 2.4]} />
        <meshStandardMaterial color="#111318" roughness={0.1} metalness={0.9} transparent opacity={0.85} />
      </mesh>

      {/* Front Hood Slope */}
      <mesh position={[0, isSedan ? 0.85 : 1.05, 1.6]} rotation={[0.3, 0, 0]} castShadow>
        <boxGeometry args={[1.9, 0.45, 1.2]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.85} />
      </mesh>

      {/* Rear Trunk / Bed */}
      <mesh position={[0, isSedan ? 0.85 : 1.05, -1.75]} rotation={[-0.2, 0, 0]} castShadow>
        <boxGeometry args={[1.9, 0.45, isPickup ? 1.5 : 1.1]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.85} />
      </mesh>

      {/* Wheels */}
      {/* Front Left */}
      <group position={[-1.05, 0.4, 1.4]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.32, 32]} />
          <meshStandardMaterial color="#1a1d23" roughness={0.8} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.22, 0.22, 0.34, 16]} />
          <meshStandardMaterial color="#C9A96E" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>

      {/* Front Right */}
      <group position={[1.05, 0.4, 1.4]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.32, 32]} />
          <meshStandardMaterial color="#1a1d23" roughness={0.8} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.22, 0.22, 0.34, 16]} />
          <meshStandardMaterial color="#C9A96E" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>

      {/* Rear Left */}
      <group position={[-1.05, 0.4, -1.4]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.32, 32]} />
          <meshStandardMaterial color="#1a1d23" roughness={0.8} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.22, 0.22, 0.34, 16]} />
          <meshStandardMaterial color="#C9A96E" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>

      {/* Rear Right */}
      <group position={[1.05, 0.4, -1.4]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.32, 32]} />
          <meshStandardMaterial color="#1a1d23" roughness={0.8} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.22, 0.22, 0.34, 16]} />
          <meshStandardMaterial color="#C9A96E" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>

      {/* Headlights LED strip */}
      <mesh position={[-0.7, 0.8, 2.22]}>
        <boxGeometry args={[0.35, 0.08, 0.05]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0.7, 0.8, 2.22]}>
        <boxGeometry args={[0.35, 0.08, 0.05]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

interface Vehicle3DViewerProps {
  vehicleName: string;
  category: string;
  colorName?: string;
}

export const Vehicle3DViewer: React.FC<Vehicle3DViewerProps> = ({
  vehicleName,
  category,
  colorName = 'Champagne / Obsidian',
}) => {
  const controlsRef = useRef<any>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const viewerContainerRef = useRef<HTMLDivElement>(null);

  const bodyType: 'suv' | 'sedan' | 'coupe' | 'pickup' = category.toLowerCase().includes('sedan')
    ? 'sedan'
    : category.toLowerCase().includes('pickup')
    ? 'pickup'
    : 'suv';

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  const handleZoomIn = () => {
    if (controlsRef.current) {
      controlsRef.current.dollyIn(1.25);
      controlsRef.current.update();
    }
  };

  const handleZoomOut = () => {
    if (controlsRef.current) {
      controlsRef.current.dollyOut(1.25);
      controlsRef.current.update();
    }
  };

  const toggleFullscreen = () => {
    if (!viewerContainerRef.current) return;
    if (!document.fullscreenElement) {
      viewerContainerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={viewerContainerRef}
      className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-gradient-to-b from-[#14171D] via-[#0D0F13] to-[#08090B] shadow-2xl group"
    >
      <div className="absolute top-4 left-4 z-20 pointer-events-none">
        <p className="text-xs tracking-wider uppercase text-[#C9A96E] font-medium">
          Interactive 3D Showroom View
        </p>
        <h3 className="font-display text-lg font-semibold text-[#F5F4F0]">{vehicleName}</h3>
        <p className="text-[11px] text-[#A1A1AA]">Finish: {colorName}</p>
      </div>

      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setAutoRotate((prev) => !prev)}
          className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer backdrop-blur-md ${
            autoRotate
              ? 'border-[#C9A96E] bg-[#C9A96E]/20 text-[#C9A96E]'
              : 'border-white/15 bg-black/60 text-[#D4D4D8] hover:text-white'
          }`}
        >
          {autoRotate ? 'Auto-Rotate: On' : 'Auto-Rotate: Off'}
        </button>

        <button
          type="button"
          onClick={handleResetCamera}
          title="Reset Camera"
          className="p-2 rounded-md border border-white/15 bg-black/60 text-[#D4D4D8] hover:text-white hover:border-[#C9A96E] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleZoomIn}
          title="Zoom In"
          className="p-2 rounded-md border border-white/15 bg-black/60 text-[#D4D4D8] hover:text-white hover:border-[#C9A96E] transition-colors cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleZoomOut}
          title="Zoom Out"
          className="p-2 rounded-md border border-white/15 bg-black/60 text-[#D4D4D8] hover:text-white hover:border-[#C9A96E] transition-colors cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          title="Fullscreen"
          className="p-2 rounded-md border border-white/15 bg-black/60 text-[#D4D4D8] hover:text-white hover:border-[#C9A96E] transition-colors cursor-pointer"
        >
          <Maximize className="w-4 h-4" />
        </button>
      </div>

      <div className="absolute bottom-4 left-4 z-20 pointer-events-none text-[11px] text-[#A1A1AA] bg-black/60 px-3 py-1 rounded-md backdrop-blur-md border border-white/10">
        Drag to rotate · Pinch or scroll to zoom · Double-click to reset
      </div>

      <Canvas shadows gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={[5, 3.2, 5]} fov={45} />
        <ambientLight intensity={0.7} />
        <directionalLight
          position={[10, 15, 10]}
          intensity={1.8}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-10, 5, -10]} intensity={0.8} color="#C9A96E" />
        <pointLight position={[0, -2, 5]} intensity={0.5} color="#B91C1C" />

        <Center>
          <ProceduralCar bodyType={bodyType} color="#D4AF37" />
        </Center>

        <ContactShadows
          position={[0, -0.01, 0]}
          opacity={0.75}
          scale={12}
          blur={2.2}
          far={4}
        />

        <Environment preset="city" />

        <OrbitControls
          ref={controlsRef}
          enablePan={true}
          enableZoom={true}
          autoRotate={autoRotate}
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 2 - 0.02}
          minDistance={3}
          maxDistance={12}
        />
      </Canvas>
    </div>
  );
};
