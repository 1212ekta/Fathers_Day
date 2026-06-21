'use client';

import * as THREE from 'three';
import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';

// Starry sky particles component
function StarField() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 350;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Random coordinates in space
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const positionAttribute = pointsRef.current.geometry.attributes.position;

    // Twinkling effect inside frame loop
    const sizes = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      // Subtle float drift
      let y = positionAttribute.getY(i);
      y -= 0.002;
      if (y < -6) y = 6;
      positionAttribute.setY(i, y);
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
        size={0.06}
        color="#FFFFFF"
        transparent
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Shooting Star Component
function ShootingStar({ delay = 0, speed = 0.18 }) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!ref.current) return;
    
    // Animation cycle
    ref.current.position.x += speed;
    ref.current.position.y -= speed * 0.8;
    
    if (ref.current.position.x > 10) {
      // Reset position
      ref.current.position.x = -10 - Math.random() * 5;
      ref.current.position.y = 5 + Math.random() * 3;
    }
  });

  return (
    <mesh ref={ref} position={[-10, 5, -6]} rotation={[0, 0, -Math.PI / 6]}>
      <planeGeometry args={[1.6, 0.015]} />
      <meshBasicMaterial color="#FFD98A" transparent opacity={0.7} />
    </mesh>
  );
}

// Nebula Backdrop
function NebulaCloud() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.getElapsedTime() * 0.03;
    }
  });

  return (
    <group>
      <mesh ref={ref} position={[-2, 1, -5]}>
        <planeGeometry args={[14, 10]} />
        <meshBasicMaterial
          color="#F5C76A"
          transparent
          opacity={0.055}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[3, -2, -6]}>
        <planeGeometry args={[10, 8]} />
        <meshBasicMaterial
          color="#E8B04A"
          transparent
          opacity={0.035}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// Moon Glow
function MoonGlow() {
  return (
    <group position={[4.5, 2.5, -4]}>
      {/* Outer Halo */}
      <mesh>
        <planeGeometry args={[2.5, 2.5]} />
        <meshBasicMaterial
          color="#F5C76A"
          transparent
          opacity={0.08}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Moon Orb */}
      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color="#FFF9E6" />
      </mesh>
    </group>
  );
}

export default function ParticleSkyExperience() {
  return (
    <section
      className="relative min-h-[60vh] md:min-h-[70vh] w-full flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #050505 0%, #020306 50%, #050505 100%)',
      }}
    >
      {/* WebGL Three.js Canvas Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.6} />
            <StarField />
            <NebulaCloud />
            <MoonGlow />
            <ShootingStar delay={0} speed={0.16} />
            <ShootingStar delay={3} speed={0.22} />
          </Suspense>
        </Canvas>
      </div>

      {/* Guide details overlay */}
      <div className="relative z-10 text-center space-y-6 max-w-lg px-6 pointer-events-none select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="space-y-4"
        >
          {/* Central gold flare node */}
          <div 
            className="w-2 h-2 rounded-full bg-gold mx-auto animate-ping" 
            style={{ boxShadow: '0 0 10px rgba(245,199,106,0.8)' }} 
          />
          
          <p className="font-serif text-gold/45 text-xs md:text-sm tracking-[0.3em] uppercase">
            Ascending Further
          </p>
          <h3 className="font-serif text-2xl md:text-3xl text-white/60 font-light italic leading-relaxed">
            Connecting our worlds through stardust...
          </h3>
          
          {/* Elegant gold guiding thread */}
          <div className="w-[1px] h-24 bg-gradient-to-b from-gold/30 via-gold/10 to-transparent mx-auto mt-6" />
        </motion.div>
      </div>
    </section>
  );
}
