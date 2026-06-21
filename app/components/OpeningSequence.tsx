'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '@/lib/memories';
import CinematicFrame from './CinematicFrame';

interface OpeningSequenceProps {
  onComplete: () => void;
  fatherImageSrc?: string;
}

const phases = ['initial', 'star', 'quote', 'explode', 'form', 'transition', 'complete'] as const;
type Phase = (typeof phases)[number];

export default function OpeningSequence({
  onComplete,
  fatherImageSrc = '/assets/hero/Father_Solo.jpg',
}: OpeningSequenceProps) {
  const [phase, setPhase] = useState<Phase>('initial');
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; delay: number; duration: number }[]>([]);

  const generateParticles = useCallback(() => {
    const newParticles = Array.from({ length: 150 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 1.5 + Math.random() * 1,
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    // Phase 1: Star appears
    const starTimer = setTimeout(() => setPhase('star'), 500);

    // Phase 2: Quote fades in
    const quoteTimer = setTimeout(() => setPhase('quote'), 2000);

    // Phase 3: Star explodes
    const explodeTimer = setTimeout(() => {
      generateParticles();
      setPhase('explode');
    }, 6000);

    // Phase 4: Form father's image
    const formTimer = setTimeout(() => setPhase('form'), 8500);

    // Phase 5: Transition to hero
    const transitionTimer = setTimeout(() => setPhase('transition'), 12000);

    // Complete sequence
    const completeTimer = setTimeout(() => {
      setPhase('complete');
      onComplete();
    }, 14000);

    return () => {
      clearTimeout(starTimer);
      clearTimeout(quoteTimer);
      clearTimeout(explodeTimer);
      clearTimeout(formTimer);
      clearTimeout(transitionTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete, generateParticles]);

  return (
    <AnimatePresence>
      {phase !== 'complete' && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-dark-primary overflow-hidden"
        >
          {/* Black background overlay */}
          <div className="absolute inset-0 bg-dark-primary" />

          {/* Single Star */}
          <AnimatePresence>
            {(phase === 'star' || phase === 'quote') && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 30, opacity: 0 }}
                transition={{
                  scale: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
                  opacity: { duration: 0.3 }
                }}
                className="absolute z-10"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.9, 1],
                  }}
                  transition={{
                    duration: 2,
                    ease: 'easeInOut',
                    repeat: Infinity,
                  }}
                  className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-gold"
                  style={{
                    boxShadow: '0 0 30px rgba(245, 199, 106, 1), 0 0 60px rgba(245, 199, 106, 0.6), 0 0 100px rgba(245, 199, 106, 0.3)',
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quote */}
          <AnimatePresence>
            {phase === 'quote' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute z-20 text-center px-8"
              >
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                  className="font-serif text-xl md:text-2xl lg:text-3xl text-white/90 text-center max-w-2xl leading-relaxed"
                  style={{
                    textShadow: '0 0 20px rgba(255, 255, 255, 0.3)',
                  }}
                >
                  &ldquo;A daughter never stops needing her father.&rdquo;
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Particle Explosion */}
          <AnimatePresence>
            {phase === 'explode' && (
              <div className="absolute inset-0 z-30">
                {particles.map((particle) => (
                  <motion.div
                    key={particle.id}
                    initial={{
                      x: '50%',
                      y: '50%',
                      scale: 0,
                      opacity: 0,
                    }}
                    animate={{
                      x: `${particle.x}%`,
                      y: `${50 + (particle.y - 50) * 0.5}%`,
                      scale: [0, 1, 0.5],
                      opacity: [0, 1, 0.3],
                    }}
                    transition={{
                      duration: particle.duration,
                      delay: particle.delay,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                    className="absolute w-1 h-1 rounded-full bg-gold"
                    style={{
                      boxShadow: '0 0 5px rgba(245, 199, 106, 0.8)',
                    }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Father Image Formation */}
          <AnimatePresence>
            {(phase === 'form' || phase === 'transition') && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2, ease: [0.25, 0.1, 0.25, 1] }}
                className="relative z-40"
              >
                 <CinematicFrame glowStrength="lg" enableLightLeaks={true}>
                   {/* Image container */}
                   <motion.div
                     animate={{ scale: [1.05, 1] }}
                     transition={{ duration: 4, ease: 'easeOut' }}
                     className="relative"
                   >
                     <div
                       className="w-64 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[500px] bg-dark-secondary flex items-center justify-center overflow-hidden"
                     >
                       <img
                         src={fatherImageSrc}
                         alt="Father"
                         className="w-full h-full object-cover"
                         onError={(e) => {
                           const target = e.target as HTMLImageElement;
                           target.style.display = 'none';
                           target.parentElement!.innerHTML = '<div class="flex items-center justify-center w-full h-full text-gold/50 font-serif text-lg">Forever Loved</div>';
                         }}
                       />
                     </div>
                   </motion.div>
                 </CinematicFrame>

                {/* Floating particles around image */}
                <div className="absolute -inset-10 pointer-events-none">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        y: [0, -20, 0],
                        x: [0, Math.random() > 0.5 ? 10 : -10, 0],
                        opacity: [0.3, 0.8, 0.3],
                      }}
                      transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                        ease: 'easeInOut',
                      }}
                      className="absolute w-1 h-1 rounded-full bg-gold"
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        boxShadow: '0 0 5px rgba(245, 199, 106, 0.6)',
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Transition gradient at bottom */}
          <AnimatePresence>
            {phase === 'transition' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-dark-primary to-transparent z-50"
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
