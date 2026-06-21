'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/memories';
import CinematicFrame from './CinematicFrame';

interface HeroSectionProps {
  fatherImageSrc?: string;
}

export default function HeroSection({ fatherImageSrc = '/assets/hero/Father_Solo.jpg' }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Parallax transforms
  const imageY = useTransform(smoothProgress, [0, 1], [0, 150]);
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.1]);
  const textOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="section-full flex items-center justify-center relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-dark" />

      {/* Radial glow behind image */}
      <div className="absolute inset-0 bg-gradient-glow" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
              opacity: 0,
            }}
            animate={{
              y: [null, '-100px'],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'linear',
            }}
            className="absolute w-1 h-1 rounded-full bg-gold/40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 20}%`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6">
        {/* Portrait container */}
        <motion.div
          style={{
            y: imageY,
            scale: imageScale,
          }}
          className="relative mx-auto mb-12"
        >
          <CinematicFrame glowStrength="lg" enableLightLeaks={true} enableParallax={false}>
            {/* Mouse parallax wrapper */}
            <motion.div
              animate={{
                x: mousePosition.x * 0.5,
                y: mousePosition.y * 0.5,
              }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
              className="relative"
            >
              {!imageError ? (
                <div className="w-72 h-96 md:w-80 md:h-[420px] lg:w-96 lg:h-[500px] relative overflow-hidden">
                  {/* Loading skeleton */}
                  {!imageLoaded && (
                    <div className="absolute inset-0 bg-dark-tertiary animate-pulse" />
                  )}
                  <motion.img
                    src={fatherImageSrc}
                    alt="Father"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageError(true)}
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{
                      scale: imageLoaded ? 1 : 1.1,
                      opacity: imageLoaded ? 1 : 0
                    }}
                    transition={{ duration: 0.8 }}
                    className="w-full h-full object-cover"
                  />
                  {/* Soft vignette overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'radial-gradient(ellipse at center, transparent 40%, rgba(5, 5, 5, 0.3) 100%)',
                    }}
                  />
                </div>
              ) : (
                <div className="w-72 h-96 md:w-80 md:h-[420px] lg:w-96 lg:h-[500px] flex items-center justify-center bg-dark-tertiary">
                  <p className="font-serif text-gold/60 text-xl">Forever Loved</p>
                </div>
              )}
            </motion.div>
          </CinematicFrame>

          {/* Floating particles around frame */}
          <div className="absolute -inset-8 pointer-events-none">
            {[...Array(12)].map((_, i) => {
              const angle = (i / 12) * Math.PI * 2;
              const radius = 180;
              return (
                <motion.div
                  key={i}
                  animate={{
                    opacity: [0.3, 0.8, 0.3],
                    scale: [1, 1.5, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: 'easeInOut',
                  }}
                  className="absolute w-1.5 h-1.5 rounded-full bg-gold"
                  style={{
                    left: `calc(50% + ${Math.cos(angle) * radius}px)`,
                    top: `calc(50% + ${Math.sin(angle) * radius}px)`,
                    boxShadow: '0 0 8px rgba(245, 199, 106, 0.8)',
                  }}
                />
              );
            })}
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="space-y-6"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="heading-xl text-gold-gradient"
          >
            {SITE_CONFIG.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="body-lg text-white/80 max-w-2xl mx-auto font-light italic"
          >
            &ldquo;{SITE_CONFIG.quote}&rdquo;
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-white/40 tracking-widest uppercase">Scroll</span>
            <ChevronDown className="w-5 h-5 text-gold/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
