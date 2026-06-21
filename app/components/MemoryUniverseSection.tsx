'use client';

import * as THREE from 'three';
import { useRef, useState, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Image, Html } from '@react-three/drei';
import { X, ZoomIn, Info } from 'lucide-react';
import { MEMORY_GALLERY, MemoryItem } from '@/lib/memories';
import { AnimatePresence, motion } from 'framer-motion';

// Positioning and configuration for the 9 memory cards in 3D space
const CARDS_LAYOUT = [
  { x: -3.6, y: 1.8,  z: -2.0, delay: 0.0 },
  { x: 0.0,  y: 2.2,  z: -1.2, delay: 0.4 },
  { x: 3.6,  y: 1.6,  z: -2.2, delay: 0.2 },
  { x: -4.0, y: -0.2, z: -0.8, delay: 0.6 },
  { x: 0.0,  y: 0.1,  z: 0.0,  delay: 0.0 }, // Central prominent card
  { x: 4.0,  y: -0.2, z: -0.8, delay: 0.8 },
  { x: -3.2, y: -2.0, z: -1.8, delay: 0.3 },
  { x: 0.0,  y: -1.9, z: -1.5, delay: 0.7 },
  { x: 3.2, y: -2.0, z: -2.0, delay: 0.5 },
];

function FloatingCard({
  x,
  y,
  z,
  src,
  title,
  delay,
  onClick,
  onHover,
}: {
  x: number;
  y: number;
  z: number;
  src: string;
  title: string;
  delay: number;
  onClick: () => void;
  onHover: (hovered: boolean) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Smooth floating drift
    groupRef.current.position.y = y + Math.sin(time * 0.7 + delay) * 0.18;
    groupRef.current.position.x = x + Math.cos(time * 0.4 + delay) * 0.06;

    // Slow rotational weave
    groupRef.current.rotation.y = Math.sin(time * 0.2 + delay) * 0.06;
    groupRef.current.rotation.z = Math.cos(time * 0.15 + delay) * 0.03;

    // Interpolate scale on hover
    const targetScale = hovered ? 1.15 : 1.0;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
  });

  return (
    <group
      ref={groupRef}
      position={[x, y, z]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        onHover(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* 1. Golden Backlight Glow Effect (Volumetric feel) */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[1.7, 2.2]} />
        <meshBasicMaterial
          color="#F5C76A"
          transparent
          opacity={hovered ? 0.4 : 0.12}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 2. Premium Metallic Gold Frame Border */}
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[1.56, 2.06]} />
        <meshStandardMaterial
          color="#F5C76A"
          metalness={0.9}
          roughness={0.15}
          emissive="#E8B04A"
          emissiveIntensity={hovered ? 0.35 : 0.05}
        />
      </mesh>

      {/* 3. Inner Frosted Card Board */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[1.5, 2.0]} />
        <meshStandardMaterial
          color="#080808"
          metalness={0.5}
          roughness={0.5}
        />
      </mesh>

      {/* 4. Optimized Drei Texture Image */}
      <Image
        url={src}
        transparent
        scale={[1.4, 1.9]}
        position={[0, 0, 0]}
      />

      {/* 5. Tooltip text inside space */}
      {hovered && (
        <Html distanceFactor={4} position={[0, -1.2, 0.2]} center>
          <div className="bg-black/85 border border-gold/40 text-gold text-[10px] tracking-widest px-3 py-1 rounded-full whitespace-nowrap uppercase font-sans pointer-events-none shadow-lg">
            {title}
          </div>
        </Html>
      )}
    </group>
  );
}

// Particle System representing floating cosmic dust
function CosmicDust() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 180;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const positionAttribute = pointsRef.current.geometry.attributes.position;

    for (let i = 0; i < count; i++) {
      let y = positionAttribute.getY(i);
      y -= 0.004; // slowly sink downwards
      if (y < -6) y = 6; // wrap around
      positionAttribute.setY(i, y);

      let x = positionAttribute.getX(i);
      x += Math.sin(time * 0.15 + i) * 0.002; // sway
      positionAttribute.setX(i, x);
    }
    positionAttribute.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        color="#F5C76A"
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Mouse Parallax Controller wrapper
function ParallaxScene({ children }: { children: React.ReactNode }) {
  const sceneRef = useRef<THREE.Group>(null);
  const { width } = useThree((state) => state.viewport);
  
  // Calculate responsive scale factor so cards don't bleed on mobile viewport
  const scale = width < 7 ? width / 9.5 : 1.0;

  useFrame((state) => {
    if (!sceneRef.current) return;
    
    // Smooth camera target parallax using mouse position
    const targetX = state.pointer.x * 1.6;
    const targetY = state.pointer.y * 1.2;

    sceneRef.current.position.x += (targetX - sceneRef.current.position.x) * 0.05;
    sceneRef.current.position.y += (targetY - sceneRef.current.position.y) * 0.05;

    sceneRef.current.rotation.y += (state.pointer.x * 0.12 - sceneRef.current.rotation.y) * 0.05;
    sceneRef.current.rotation.x += (-state.pointer.y * 0.08 - sceneRef.current.rotation.x) * 0.05;
  });

  return (
    <group ref={sceneRef} scale={[scale, scale, scale]}>
      {children}
    </group>
  );
}

export default function MemoryUniverseSection() {
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);
  const [hoveringAny, setHoveringAny] = useState(false);

  // Lock scroll when overlay is active
  useEffect(() => {
    if (selectedMemory) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedMemory]);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        height: '100vh',
        background: 'radial-gradient(circle at center, #0F172A 0%, #050505 100%)',
      }}
    >
      {/* 2D Background star twinkles */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {Array.from({ length: 40 }, (_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              width: `${0.8 + (i % 2) * 0.5}px`,
              height: `${0.8 + (i % 2) * 0.5}px`,
              left: `${(i * 19.7) % 100}%`,
              top: `${(i * 13.3) % 100}%`,
              animationDuration: `${3 + (i % 3) * 1.5}s`,
              opacity: 0.25,
            }}
          />
        ))}
      </div>

      {/* Floating radial shadows overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'radial-gradient(circle at center, transparent 40%, rgba(5,5,5,0.7) 100%)',
        }}
      />

      {/* Section Header */}
      <div className="absolute top-12 left-0 right-0 z-20 text-center pointer-events-none px-6">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-gold/40 tracking-[0.4em] uppercase text-[10px] font-light mb-2">
            Interactive 3D Space
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white/90 font-light">
            Memory Universe
          </h2>
          <p className="mt-2 text-white/40 text-xs md:text-sm font-light max-w-md mx-auto">
            Drag mouse to tilt cosmos. Click any memory card to read its full story.
          </p>
        </motion.div>
      </div>

      {/* Three.js R3F Canvas */}
      <div className="w-full h-full relative z-10">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          style={{ cursor: hoveringAny ? 'pointer' : 'grab' }}
        >
          <Suspense fallback={null}>
            {/* Ambient lighting */}
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#FFD98A" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#E8B04A" />

            <ParallaxScene>
              {/* Cosmic dust particle system */}
              <CosmicDust />

              {/* Render the 9 memory cards */}
              {MEMORY_GALLERY.map((item, index) => {
                const layout = CARDS_LAYOUT[index % CARDS_LAYOUT.length];
                return (
                  <FloatingCard
                    key={item.id}
                    x={layout.x}
                    y={layout.y}
                    z={layout.z}
                    delay={layout.delay}
                    src={item.src}
                    title={item.title}
                    onHover={setHoveringAny}
                    onClick={() => setSelectedMemory(item)}
                  />
                );
              })}
            </ParallaxScene>
          </Suspense>
        </Canvas>
      </div>

      {/* 2D Overlay: Lightbox Detail Story Mode */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 flex items-center justify-center p-4 z-[200]"
            onClick={() => setSelectedMemory(null)}
            style={{ background: 'rgba(5,5,5,0.95)', backdropFilter: 'blur(16px)' }}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedMemory(null)}
              className="absolute top-6 right-6 z-[210] w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-gold border border-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              {/* 3D-styled double border panel */}
              <div 
                className="rounded-2xl p-[3px] bg-gradient-to-br from-gold/50 via-gold/10 to-gold-dark/60 overflow-hidden shadow-2xl"
                style={{
                  boxShadow: '0 0 50px rgba(245,199,106,0.25), 0 30px 80px rgba(0,0,0,0.8)',
                }}
              >
                <div className="rounded-xl p-[2px] bg-dark-primary">
                  <div className="rounded-[10px] bg-[#0b0c10] p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-10 items-center">
                    
                    {/* Portrait panel */}
                    <div className="w-full md:w-1/2 flex justify-center">
                      <div className="w-full aspect-[3/4] sm:max-w-[280px] md:max-w-[320px] relative rounded-lg overflow-hidden border border-white/5 shadow-2xl">
                        <img
                          src={selectedMemory.src}
                          alt={selectedMemory.title}
                          className="w-full h-full object-cover"
                        />
                        {/* Film edge leak */}
                        <div 
                          className="absolute inset-0 pointer-events-none mix-blend-screen opacity-20"
                          style={{
                            background: 'radial-gradient(circle at 10% 10%, rgba(255,217,138,0.5) 0%, transparent 60%)',
                          }}
                        />
                      </div>
                    </div>

                    {/* Text content details panel */}
                    <div className="w-full md:w-1/2 text-left space-y-4">
                      <div className="space-y-1">
                        <span className="text-[9px] text-gold/40 tracking-[0.25em] uppercase font-light">
                          {selectedMemory.category.replace('-', ' ')}
                        </span>
                        <h3 className="font-serif text-2xl md:text-3xl text-white/90 font-light">
                          {selectedMemory.title}
                        </h3>
                        <p className="text-white/30 text-xs font-sans tracking-wide">
                          {selectedMemory.date}
                        </p>
                      </div>

                      <div className="h-px bg-gradient-to-r from-gold/20 to-transparent" />

                      <p className="font-serif italic text-gold/85 text-base leading-relaxed">
                        &ldquo;{selectedMemory.caption}&rdquo;
                      </p>

                      <p className="text-white/60 font-light text-sm leading-relaxed whitespace-pre-line">
                        {selectedMemory.story}
                      </p>

                      {/* Options */}
                      <div className="pt-2 flex flex-wrap gap-3">
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(window.location.origin + selectedMemory.src);
                            alert("Copied photo path to clipboard!");
                          }}
                          className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest text-white/70 hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-300"
                        >
                          Copy link
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
