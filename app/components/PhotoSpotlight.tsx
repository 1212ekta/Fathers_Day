'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { SITE_CONFIG } from '@/lib/memories';
import CinematicFrame from './CinematicFrame';

export default function PhotoSpotlight() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax zoom and motion
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.05, 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-16 px-4"
      style={{
        background: 'radial-gradient(circle at center, #0B0F19 0%, #050505 100%)',
      }}
    >
      {/* Light Rays Background behind the portrait */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="w-[140vmax] h-[140vmax] absolute opacity-15"
          style={{
            background: `conic-gradient(
              from 0deg,
              transparent 0deg,
              rgba(245, 199, 106, 0.15) 30deg,
              transparent 60deg,
              rgba(245, 199, 106, 0.15) 90deg,
              transparent 120deg,
              rgba(245, 199, 106, 0.15) 150deg,
              transparent 180deg,
              rgba(245, 199, 106, 0.15) 210deg,
              transparent 240deg,
              rgba(245, 199, 106, 0.15) 270deg,
              transparent 300deg,
              rgba(245, 199, 106, 0.15) 330deg,
              transparent 360deg
            )`,
            filter: 'blur(30px)',
          }}
        />
        {/* Soft centered backing glow */}
        <div 
          className="absolute w-[50vw] h-[50vw] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(245, 199, 106, 0.18) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
        />
      </div>

      {/* Floating Gold Dust Particles */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {Array.from({ length: 25 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gold/50"
            style={{
              width: `${1.5 + (i % 3) * 1.5}px`,
              height: `${1.5 + (i % 3) * 1.5}px`,
              left: `${(i * 13.7) % 96 + 2}%`,
              top: `${(i * 19.3) % 96 + 2}%`,
              boxShadow: '0 0 8px rgba(245,199,106,0.6)',
            }}
            animate={{
              y: [0, -60 - (i % 5) * 20],
              x: [0, (i % 2 === 0 ? 15 : -15)],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: 6 + (i % 4) * 2,
              repeat: Infinity,
              delay: (i % 6) * 0.9,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Cinematic Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-20"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(5, 5, 5, 0.9) 100%)',
        }}
      />

      {/* Section Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-30 flex flex-col items-center max-w-4xl w-full text-center"
      >
        {/* Title */}
        <motion.p 
          style={{ y: textY }}
          className="text-gold/50 tracking-[0.3em] uppercase text-xs font-light mb-8"
        >
          {SITE_CONFIG.spotlightTitle}
        </motion.p>

        {/* Large Cinematic Frame Portrait */}
        <motion.div
          style={{ scale }}
          className="w-full max-w-lg mb-12 flex justify-center"
        >
          <CinematicFrame glowStrength="lg" enableLightLeaks={true} enableParallax={true}>
            <div className="w-[80vw] h-[100vw] sm:w-[350px] sm:h-[450px] md:w-[420px] md:h-[540px] relative overflow-hidden bg-dark-secondary">
              {!imageLoaded && (
                <div className="absolute inset-0 bg-dark-tertiary animate-pulse" />
              )}
              <motion.img
                src="/assets/hero/Father_Solo.jpg"
                alt="The Man Who Built My World"
                onLoad={() => setImageLoaded(true)}
                initial={{ scale: 1.08 }}
                animate={imageLoaded ? { scale: 1.02 } : { scale: 1.08 }}
                transition={{ duration: 2, ease: 'easeOut' }}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.innerHTML = '<div class="flex items-center justify-center w-full h-full text-gold/40 font-serif text-2xl">Forever Loved</div>';
                }}
              />
              {/* Soft overlay */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 40%, rgba(0,0,0,0.3) 100%)',
                }}
              />
            </div>
          </CinematicFrame>
        </motion.div>

        {/* Minimalist emotional quote block */}
        <motion.div 
          style={{ y: textY }}
          className="max-w-2xl px-6"
        >
          <p className="font-serif italic text-white/70 text-lg md:text-xl lg:text-2xl leading-relaxed font-light">
            &ldquo;{SITE_CONFIG.spotlightQuote}&rdquo;
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-[1px] w-8 bg-gold/30" />
            <span className="text-[10px] text-gold/40 tracking-[0.2em] uppercase font-light">An Eternal Pause</span>
            <div className="h-[1px] w-8 bg-gold/30" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
