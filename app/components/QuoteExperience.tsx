'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FATHER_QUOTE } from '@/lib/memories';

// Splitting the quote lines into words manually for animation control
const QUOTE_LINES = [
  {
    words: ['Jab', 'tak', 'Papa', 'hote', 'hain,'],
    specialWord: 'Papa',
  },
  {
    words: ['betiyan', 'sach', 'mein', 'rani', 'ki', 'tarah'],
    specialWord: 'rani',
  },
  {
    words: ['mehlo', 'mein', 'raj', 'karti', 'hain.'],
    specialWord: 'mehlo',
  },
];

// Helper to pre-calculate particles for the "Papa" burst
const PAPA_BURST_PARTICLES = Array.from({ length: 45 }, (_, i) => {
  const angle = (i / 45) * Math.PI * 2;
  const speed = 50 + Math.random() * 90;
  return {
    id: i,
    x: Math.cos(angle) * speed,
    y: Math.sin(angle) * speed,
    duration: 0.9 + Math.random() * 0.5,
    delay: Math.random() * 0.08,
  };
});

// Helper for crown sparks
const CROWN_SPARKS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  y: -25 - Math.random() * 25,
  x: (Math.random() - 0.5) * 50,
  delay: i * 0.12,
}));

export default function QuoteExperience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());
  const [activeEffects, setActiveEffects] = useState({ goldBurst: false, crown: false, palace: false });
  const [musicActive, setMusicActive] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Detect if global background music is active in the DOM
  useEffect(() => {
    const checkMusic = () => {
      const audio = document.querySelector('audio');
      if (audio && !audio.paused) {
        setMusicActive(true);
      } else {
        setMusicActive(false);
      }
    };
    const interval = setInterval(checkMusic, 1500);
    return () => {
      clearInterval(interval);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const totalWords = QUOTE_LINES.reduce((acc, line) => acc + line.words.length, 0);
  const isAllVisible = visibleCount >= totalWords;

  // Staggered reveal sequence
  const startSequence = useCallback(() => {
    if (hasStarted) return;
    setHasStarted(true);

    let delay = 600; // Delay for visual transition to settle
    const WORD_INTERVAL = 320; // Perfect reading pace
    const LINE_GAP = 600; // Pause between lines

    QUOTE_LINES.forEach((line, lineIdx) => {
      if (lineIdx > 0) delay += LINE_GAP;
      line.words.forEach((word, wordIdx) => {
        const key = `${lineIdx}-${wordIdx}`;
        
        const t = setTimeout(() => {
          setVisibleKeys((prev) => {
            const next = new Set(Array.from(prev));
            next.add(key);
            return next;
          });
          setVisibleCount((c) => c + 1);

          // Word specific transitions
          if (word.toLowerCase().includes('papa')) {
            setActiveEffects((e) => ({ ...e, goldBurst: true }));
            const t2 = setTimeout(() => setActiveEffects((e) => ({ ...e, goldBurst: false })), 1600);
            timers.current.push(t2);
          }
          if (word.toLowerCase() === 'rani') {
            setActiveEffects((e) => ({ ...e, crown: true }));
            const t2 = setTimeout(() => setActiveEffects((e) => ({ ...e, crown: false })), 3000);
            timers.current.push(t2);
          }
          if (word.toLowerCase() === 'mehlo') {
            setActiveEffects((e) => ({ ...e, palace: true }));
            // Keep palace visible for reading duration
            const t2 = setTimeout(() => setActiveEffects((e) => ({ ...e, palace: false })), 6000);
            timers.current.push(t2);
          }
        }, delay);

        timers.current.push(t);
        delay += WORD_INTERVAL;
      });
    });
  }, [hasStarted]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          startSequence();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted, startSequence]);

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col items-center justify-center overflow-hidden py-24 md:py-36 min-h-screen"
      style={{
        background: '#020202',
      }}
    >
      {/* Dark transition overlay from Memory Universe (depth blending) */}
      <div 
        className="absolute top-0 left-0 right-0 h-40 pointer-events-none z-20"
        style={{
          background: 'linear-gradient(180deg, rgba(15,23,42,0.6) 0%, #020202 100%)',
        }}
      />

      {/* Volumetric Center Spotlight */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={hasStarted ? { 
          opacity: musicActive ? 0.28 : 0.18, 
          scale: musicActive ? 1.1 : 1.0 
        } : { opacity: 0 }}
        transition={{ duration: 4, ease: 'easeOut' }}
        className="absolute pointer-events-none z-0"
        style={{
          width: '70vw',
          height: '70vw',
          borderRadius: 'full',
          background: 'radial-gradient(circle, rgba(245, 199, 106, 0.35) 0%, transparent 70%)',
          filter: 'blur(55px)',
          top: '50%',
          left: '50%',
          x: '-50%',
          y: '-50%',
        }}
      />

      {/* 3D Rotating Light Rays behind the scene on "Papa" burst */}
      <AnimatePresence>
        {activeEffects.goldBurst && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ 
              opacity: musicActive ? 0.24 : 0.15, 
              scale: 1, 
              rotate: 45 
            }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden"
          >
            <svg viewBox="0 0 100 100" className="w-[100vw] h-[100vw] text-gold/10 fill-current animate-spin" style={{ animationDuration: '40s' }}>
              {Array.from({ length: 12 }, (_, i) => {
                const angle = (i * 30 * Math.PI) / 180;
                const pathX = 50 + Math.cos(angle) * 80;
                const pathY = 50 + Math.sin(angle) * 80;
                return (
                  <polygon 
                    key={i} 
                    points={`50,50 ${pathX - 4},${pathY - 4} ${pathX + 4},${pathY + 4}`} 
                    opacity="0.25"
                  />
                );
              })}
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Palace Silhouette behind "Mehlo" */}
      <AnimatePresence>
        {activeEffects.palace && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: musicActive ? 0.08 : 0.05, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 3, ease: 'easeInOut' }}
            className="absolute inset-0 pointer-events-none overflow-hidden flex items-end justify-center z-0"
          >
            <svg viewBox="0 0 1200 400" className="w-full max-w-5xl text-gold/30 fill-current opacity-80">
              <path d="M0 400 L0 310 L100 310 L100 270 L130 230 L160 220 L160 270 L190 270 L190 310 L200 310 L200 400 Z" />
              <path d="M200 400 L200 330 L230 290 L250 240 L270 290 L300 330 L300 400 Z" />
              <path d="M300 400 L300 320 L340 280 L370 250 L400 220 L430 250 L460 280 L480 320 L480 400 Z" />
              <path d="M480 400 L480 310 L510 295 L530 250 L550 210 L570 185 L600 178 L630 185 L650 210 L670 250 L690 295 L720 310 L720 400 Z" />
              <path d="M720 400 L720 320 L760 280 L790 250 L820 220 L850 250 L880 280 L900 320 L900 400 Z" />
              <path d="M900 400 L900 330 L930 290 L950 240 L970 290 L1000 330 L1000 400 Z" />
              <path d="M1000 400 L1000 310 L1040 270 L1070 230 L1040 220 L1040 270 L1200 270 L1200 400 Z" />
              <rect x="0" y="396" width="1200" height="4" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cosmic Floating Dust Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {Array.from({ length: 24 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-gold/40"
            style={{
              left: `${(i * 19.3) % 95 + 2}%`,
              top: `${(i * 23.7) % 95 + 2}%`,
              boxShadow: '0 0 6px rgba(245,199,106,0.5)',
            }}
            animate={{
              y: [0, -70 - (i % 4) * 20],
              x: [0, i % 2 === 0 ? 15 : -15],
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 5 + (i % 5),
              repeat: Infinity,
              delay: (i % 6) * 0.7,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main Quote Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-6 md:space-y-10">
        {QUOTE_LINES.map((line, lineIdx) => (
          <div key={lineIdx} className="overflow-visible flex flex-wrap justify-center gap-x-3 md:gap-x-5 gap-y-2">
            {line.words.map((word, wordIdx) => {
              const key = `${lineIdx}-${wordIdx}`;
              const isVisible = visibleKeys.has(key);
              const isSpecial = word.toLowerCase().includes(line.specialWord.toLowerCase());

              return (
                <span key={wordIdx} className="relative inline-block overflow-visible">
                  
                  {/* Staggered Word Reveal */}
                  <motion.span
                    initial={{ opacity: 0, y: 25 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                    className={`
                      font-serif text-3.5xl sm:text-5xl md:text-6xl lg:text-7.5xl font-light tracking-wide inline-block select-none
                      ${isSpecial ? 'text-gold-gradient font-medium glow-text-gold' : 'text-white/90'}
                    `}
                  >
                    {word}
                  </motion.span>

                  {/* SPECIAL EFFECTS */}
                  
                  {/* 1. "Papa" Particle Burst */}
                  {word.toLowerCase().includes('papa') && (
                    <AnimatePresence>
                      {activeEffects.goldBurst && (
                        <div className="absolute inset-0 pointer-events-none overflow-visible flex items-center justify-center">
                          {PAPA_BURST_PARTICLES.slice(0, musicActive ? 45 : 25).map((p) => (
                            <motion.div
                              key={p.id}
                              initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                              animate={{ x: p.x, y: p.y, scale: [0, 1.2, 0], opacity: [1, 0.8, 0] }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: p.duration, ease: 'easeOut', delay: p.delay }}
                              className="absolute w-2 h-2 rounded-full"
                              style={{
                                background: 'radial-gradient(circle, #FFD98A, #F5C76A)',
                                boxShadow: '0 0 6px rgba(245,199,106,0.8)',
                              }}
                            />
                          ))}
                        </div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* 2. "Rani" Golden Crown Overlay */}
                  {word.toLowerCase() === 'rani' && (
                    <AnimatePresence>
                      {activeEffects.crown && (
                        <motion.div
                          initial={{ opacity: 0, y: 15, scale: 0.4 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -15, scale: 0.6 }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className="absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none overflow-visible z-20"
                        >
                          {/* Crown SVG */}
                          <motion.svg
                            animate={{
                              y: [0, -3, 0],
                              filter: [
                                'drop-shadow(0 0 4px rgba(245,199,106,0.5))',
                                'drop-shadow(0 0 12px rgba(245,199,106,0.8))',
                                'drop-shadow(0 0 4px rgba(245,199,106,0.5))',
                              ],
                            }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            width="50"
                            height="34"
                            viewBox="0 0 60 40"
                            fill="none"
                          >
                            <path
                              d="M5 35 L5 25 L15 10 L22 22 L30 5 L38 22 L45 10 L55 25 L55 35 Z"
                              fill="url(#crownGrad)"
                              stroke="rgba(255,217,138,0.7)"
                              strokeWidth="1"
                            />
                            <circle cx="30" cy="5" r="2.5" fill="#FFD98A" />
                            <circle cx="15" cy="10" r="1.5" fill="#F5C76A" />
                            <circle cx="45" cy="10" r="1.5" fill="#F5C76A" />
                            <defs>
                              <linearGradient id="crownGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#FFD98A" />
                                <stop offset="100%" stopColor="#E8B04A" />
                              </linearGradient>
                            </defs>
                          </motion.svg>

                          {/* Sparkle sparkles */}
                          {CROWN_SPARKS.map((spark) => (
                            <motion.div
                              key={spark.id}
                              initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                              animate={{ opacity: [0, 0.7, 0], scale: [0, 1, 0], x: spark.x, y: spark.y }}
                              transition={{ duration: 1.2, delay: spark.delay, ease: 'easeOut' }}
                              className="absolute top-0 left-1/2 w-1.5 h-1.5 rounded-full bg-gold"
                              style={{ 
                                boxShadow: '0 0 5px rgba(245,199,106,0.8)',
                                marginLeft: '-3px' 
                              }}
                            />
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                </span>
              );
            })}
          </div>
        ))}

        {/* Translation text */}
        <div className="pt-6 md:pt-10 overflow-hidden">
          <motion.p
            animate={isAllVisible ? { opacity: 0.35, y: 0 } : { opacity: 0, y: 15 }}
            initial={{ opacity: 0, y: 15 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-white text-sm md:text-base font-light italic tracking-wide max-w-xl mx-auto leading-relaxed select-none"
          >
            &ldquo;{FATHER_QUOTE.translation}&rdquo;
          </motion.p>
        </div>

        {/* Scroll helper indicator appearing after absorption pause */}
        <div className="pt-8 overflow-hidden">
          <motion.div
            animate={isAllVisible ? { opacity: 0.25, y: 0 } : { opacity: 0, y: 20 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ delay: 2.5, duration: 1.2 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.25em] text-white uppercase font-sans font-light">Scroll down to read my letter</span>
            <motion.div 
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-gold"
            />
          </motion.div>
        </div>

      </div>

      {/* Ambient bottom vignette overlay */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to top, #050505 0%, transparent 100%)',
        }}
      />
    </section>
  );
}
