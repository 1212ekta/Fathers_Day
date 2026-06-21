'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CinematicFrameProps {
  children: ReactNode;
  className?: string;
  glowStrength?: 'sm' | 'md' | 'lg';
  enableParallax?: boolean;
  enableLightLeaks?: boolean;
  aspectRatio?: string;
}

export default function CinematicFrame({
  children,
  className = '',
  glowStrength = 'md',
  enableParallax = true,
  enableLightLeaks = true,
}: CinematicFrameProps) {
  // Shadow glows matching options
  const glowStyles = {
    sm: 'shadow-[0_0_15px_rgba(245,199,106,0.25)] hover:shadow-[0_0_25px_rgba(245,199,106,0.35)]',
    md: 'shadow-[0_0_25px_rgba(245,199,106,0.3)] hover:shadow-[0_0_40px_rgba(245,199,106,0.5)]',
    lg: 'shadow-[0_0_40px_rgba(245,199,106,0.35)] hover:shadow-[0_0_70px_rgba(245,199,106,0.6)]',
  };

  return (
    <motion.div
      whileHover={enableParallax ? { y: -6, scale: 1.01 } : {}}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className={`relative rounded-2xl p-[3px] bg-gradient-to-br from-gold/50 via-gold/10 to-gold-dark/60 transition-all duration-500 overflow-hidden ${glowStyles[glowStrength]} ${className}`}
      style={{
        boxShadow: glowStrength === 'lg' 
          ? '0 10px 40px -10px rgba(0,0,0,0.7), 0 0 30px rgba(245,199,106,0.2)' 
          : '0 8px 30px -10px rgba(0,0,0,0.6), 0 0 20px rgba(245,199,106,0.15)',
      }}
    >
      {/* Matte inner frame border */}
      <div className="relative rounded-xl p-[2px] bg-dark-primary overflow-hidden">
        {/* Soft Inner gold outline */}
        <div className="relative rounded-[10px] bg-dark-secondary overflow-hidden">
          
          {/* Main Visual Container */}
          <div className="relative overflow-hidden group">
            {children}

            {/* Cinematic light leaks overlay */}
            {enableLightLeaks && (
              <motion.div
                animate={{
                  opacity: [0.2, 0.45, 0.2],
                  x: ['-20%', '20%', '-20%'],
                  y: ['-10%', '10%', '-10%'],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 pointer-events-none mix-blend-screen opacity-30"
                style={{
                  background: 'radial-gradient(circle at 30% 20%, rgba(255, 217, 138, 0.35) 0%, rgba(245, 199, 106, 0.1) 40%, transparent 70%)',
                }}
              />
            )}

            {/* Vintage edge vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, transparent 60%, rgba(0, 0, 0, 0.55) 100%)',
              }}
            />

            {/* Sleek reflection glaze */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-20 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-y-full group-hover:translate-y-[-100%] transition-transform duration-1000 ease-out"
            />
          </div>
        </div>
      </div>

      {/* Ambient shadow ring around frame */}
      <div className="absolute -inset-px rounded-2xl border border-gold/20 pointer-events-none" />
    </motion.div>
  );
}
