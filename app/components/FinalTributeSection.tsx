'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { FINAL_TRIBUTE } from '@/lib/memories';
import CinematicFrame from './CinematicFrame';

type TributeState = 'initial' | 'rising' | 'star' | 'final' | 'peaceful';

export default function FinalTributeSection() {
  const [stage, setStage] = useState<TributeState>('initial');
  const [imageLoaded, setImageLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSendLove = () => {
    setStage('rising');
    // Timeline of the lantern progression
    setTimeout(() => {
      setStage('star');
    }, 4500); // lantern floats up for 4.5 seconds before merging

    setTimeout(() => {
      setStage('final');
    }, 7000); // final message appears after 7 seconds

    setTimeout(() => {
      setStage('peaceful');
    }, 12000); // transition to peaceful night sky at the very end
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden py-20 px-4"
      style={{
        background: 'linear-gradient(180deg, #050505 0%, #030408 50%, #000000 100%)',
      }}
    >
      {/* 1. Deep Parallax Starry Sky */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Constellation of stars */}
        {Array.from({ length: 70 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${0.6 + (i % 3) * 0.4}px`,
              height: `${0.6 + (i % 3) * 0.4}px`,
              left: `${(i * 13.9) % 100}%`,
              top: `${(i * 11.3) % 90}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
              delay: (i % 10) * 0.3,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Specialized bright guiding star that will appear later */}
        <AnimatePresence>
          {(stage === 'star' || stage === 'final' || stage === 'peaceful') && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                boxShadow: '0 0 30px rgba(255,225,150,1), 0 0 60px rgba(255,210,120,0.6)'
              }}
              transition={{ duration: 2, ease: 'easeOut' }}
              className="absolute top-[18%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-4 h-4 rounded-full bg-white"
            >
              {/* Outer halo */}
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-[-12px] rounded-full border border-gold/40"
              />
              {/* Star flare cross */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30px] h-[1px] bg-gold/50" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[30px] bg-gold/50" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. Candlelight Ambient glow */}
      <div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[80vw] h-[30vw] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(245, 199, 106, 0.04) 0%, transparent 65%)',
          filter: 'blur(50px)',
        }}
      />

      {/* 3. Main Tribute Interface */}
      <AnimatePresence mode="wait">
        {stage === 'initial' && (
          <motion.div
            key="initial-tribute"
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="relative z-10 flex flex-col items-center max-w-3xl w-full text-center space-y-12"
          >
            {/* Header Quote */}
            <div className="space-y-4 max-w-lg">
              <span className="text-[10px] text-gold/40 tracking-[0.4em] uppercase font-light">
                Eternal Tribute
              </span>
              <h3 className="font-serif italic text-white/80 text-xl leading-relaxed">
                &ldquo;{FINAL_TRIBUTE.closing}&rdquo;
              </h3>
            </div>

            {/* Premium framed portrait */}
            <div className="w-[240px] h-[310px] md:w-[280px] md:h-[360px] flex justify-center">
              <CinematicFrame glowStrength="lg" enableLightLeaks={true} enableParallax={true}>
                <div className="w-full h-full relative overflow-hidden bg-dark-secondary">
                  {!imageLoaded && (
                    <div className="absolute inset-0 bg-dark-tertiary animate-pulse" />
                  )}
                  <img
                    src="/assets/hero/Father_Solo.jpg"
                    alt="Papa Portrait"
                    onLoad={() => setImageLoaded(true)}
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </CinematicFrame>
            </div>

            {/* Virtual Candle Flame */}
            <div className="flex flex-col items-center">
              {/* Flame */}
              <motion.div
                animate={{ scaleX: [1, 0.9, 1.1, 0.95, 1], scaleY: [1, 1.1, 0.9, 1.05, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-4 h-7 rounded-full rounded-b-none"
                style={{
                  background: 'linear-gradient(180deg, #FFF7E0 0%, #FFD98A 40%, #E8B04A 100%)',
                  boxShadow: '0 0 15px rgba(245, 199, 106, 0.8), 0 0 30px rgba(245, 199, 106, 0.4)',
                  transformOrigin: 'bottom center',
                }}
              />
              {/* Wick */}
              <div className="w-[1.5px] h-1.5 bg-gray-500" />
              {/* Candle Body */}
              <div className="w-6 h-10 bg-gradient-to-b from-white/90 to-white/40 rounded-sm shadow-inner" />
            </div>

            {/* Tribute Text Lines */}
            <div className="space-y-2">
              {FINAL_TRIBUTE.quote.map((line, idx) => (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 * idx, duration: 1 }}
                  key={idx}
                  className="font-serif text-lg md:text-xl text-white/80 font-light tracking-wide"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            {/* Interaction Trigger: Send Love */}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(245,199,106,0.3)' }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSendLove}
              className="px-8 py-3.5 rounded-full bg-gold text-dark-primary font-sans font-medium tracking-widest text-xs uppercase flex items-center gap-3 transition-all duration-300"
            >
              <Heart className="w-4 h-4 fill-dark-primary text-dark-primary" />
              Send Love to Papa
            </motion.button>
          </motion.div>
        )}

        {/* 4. Rising Lantern Sequence */}
        {stage === 'rising' && (
          <motion.div
            key="rising-sequence"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-32"
          >
            {/* The rising lantern */}
            <motion.div
              initial={{ y: 200, scale: 1.2, x: 0 }}
              animate={{ 
                y: -600, // rise up off page
                scale: 0.05, // shrink into a star
                x: [0, -30, 20, -10, 0] // sway drift
              }}
              transition={{ 
                duration: 4.5, 
                ease: [0.25, 0.4, 0.4, 1] 
              }}
              className="relative flex flex-col items-center"
            >
              {/* Glowing Lantern Body */}
              <div 
                className="w-14 h-20 rounded-[28px_28px_20px_20px] shadow-lg flex items-center justify-center"
                style={{
                  background: 'radial-gradient(circle at center, #FFF4D0 0%, #FFD075 50%, #D48C2B 100%)',
                  boxShadow: '0 0 40px rgba(245, 199, 106, 0.8), 0 0 80px rgba(245, 199, 106, 0.4)',
                }}
              >
                {/* Fire inside lantern */}
                <motion.div
                  animate={{ scale: [0.9, 1.1, 0.9] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="w-3 h-5 bg-white rounded-full blur-[0.5px]"
                />
              </div>
              {/* Subtle lantern handle */}
              <div className="w-6 h-1 border-b border-gold/40 mt-0.5" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 4, times: [0, 0.3, 0.95] }}
              className="font-serif italic text-gold/60 text-lg md:text-xl text-center px-6 max-w-md absolute bottom-44"
            >
              Releasing your love... Watching it rise into the eternal heavens.
            </motion.p>
          </motion.div>
        )}

        {/* 5. Final Message Fading In */}
        {(stage === 'final' || stage === 'peaceful') && (
          <motion.div
            key="final-message-screen"
            initial={{ opacity: 0 }}
            animate={stage === 'peaceful' ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: stage === 'peaceful' ? 3 : 2 }}
            className="relative z-30 flex flex-col items-center max-w-xl text-center space-y-6 px-6"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5 }}
              className="space-y-4"
            >
              <h3 className="font-serif text-3xl md:text-4xl text-gold-gradient font-light leading-relaxed">
                You are forever my guiding star.
              </h3>
              <p className="font-serif italic text-white/50 text-base md:text-lg">
                I will carry your light in everything I do.
              </p>
              <p className="text-white/20 text-xs tracking-widest font-sans uppercase pt-6">
                Loved, Remembered, and Honored Always.
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* 6. Peaceful Starry Night ending state */}
        {stage === 'peaceful' && (
          <motion.div
            key="peaceful-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 3 }}
            className="absolute bottom-16 text-center z-20 pointer-events-none"
          >
            <motion.p
              animate={{ opacity: [0.15, 0.3, 0.15] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="text-white/25 text-xs font-sans tracking-[0.35em] uppercase font-light"
            >
              Scroll back up to relive memories
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
