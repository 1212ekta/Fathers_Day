'use client';

import { motion } from 'framer-motion';
import { MESSAGES_TO_PAPA } from '@/lib/memories';

export default function MessagesToPapa() {
  return (
    <section
      className="relative py-24 md:py-32 overflow-hidden min-h-screen flex items-center justify-center"
      style={{
        background: 'linear-gradient(180deg, #0a0805 0%, #050505 50%, #030408 100%)',
      }}
    >
      {/* 1. Deep Twinkling Star Sky Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {Array.from({ length: 40 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${0.8 + (i % 2) * 0.4}px`,
              height: `${0.8 + (i % 2) * 0.4}px`,
              left: `${(i * 17.3) % 100}%`,
              top: `${(i * 11.9) % 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.7, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + (i % 3),
              repeat: Infinity,
              delay: (i % 6) * 0.4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* 2. Floating candles visual details */}
      <div className="absolute top-20 left-10 md:left-20 pointer-events-none z-0 opacity-20 hidden md:block">
        <div className="flex flex-col items-center">
          <motion.div
            animate={{ scaleX: [1, 0.85, 1.1, 0.9, 1], scaleY: [1, 1.15, 0.9, 1.05, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-2.5 h-5 rounded-full rounded-b-none"
            style={{
              background: 'linear-gradient(180deg, #FFF7E0 0%, #FFD98A 50%, #E8B04A 100%)',
              boxShadow: '0 0 15px rgba(245, 199, 106, 0.8)',
            }}
          />
          <div className="w-[1px] h-1 bg-gray-500" />
          <div className="w-4 h-12 bg-white/20 rounded-sm" />
        </div>
      </div>

      <div className="absolute bottom-20 right-10 md:right-20 pointer-events-none z-0 opacity-20 hidden md:block">
        <div className="flex flex-col items-center">
          <motion.div
            animate={{ scaleX: [1, 0.9, 1.1, 0.85, 1], scaleY: [1, 1.1, 0.95, 1.05, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-2 h-4 rounded-full rounded-b-none"
            style={{
              background: 'linear-gradient(180deg, #FFF7E0 0%, #FFD98A 50%, #E8B04A 100%)',
              boxShadow: '0 0 15px rgba(245, 199, 106, 0.8)',
            }}
          />
          <div className="w-[1px] h-1 bg-gray-500" />
          <div className="w-3.5 h-10 bg-white/20 rounded-sm" />
        </div>
      </div>

      {/* 3. Soft Candlelit center glow */}
      <div 
        className="absolute w-[65vw] h-[65vw] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(245, 199, 106, 0.035) 0%, transparent 70%)',
          filter: 'blur(55px)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* 4. Messages stack */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-16">
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-4"
        >
          <span className="text-[10px] text-gold/40 tracking-[0.4em] uppercase font-light">
            Unspoken Words
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-white/90 font-light">
            Things I Still Want To Tell You
          </h2>
          <div className="w-12 h-px bg-gold/25 mx-auto mt-4" />
        </motion.div>

        {/* Vintage letter-style cards stack */}
        <div className="space-y-8 max-w-2xl mx-auto">
          {MESSAGES_TO_PAPA.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: idx * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ scale: 1.02 }}
              className="relative p-[1.5px] rounded-xl bg-gradient-to-br from-gold/15 to-transparent shadow-lg"
            >
              {/* Paper styled envelope card */}
              <div 
                className="rounded-[11px] px-6 py-8 md:px-10 md:py-10 bg-[#0f0c08] border border-white/5 text-left relative overflow-hidden"
                style={{
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 10px 30px rgba(0,0,0,0.6)',
                }}
              >
                {/* Vintage stamp silhouette overlay */}
                <div className="absolute top-4 right-4 w-10 h-10 border border-gold/10 rounded flex items-center justify-center text-[10px] text-gold/20 font-serif rotate-12 pointer-events-none select-none">
                  POST
                </div>

                <p 
                  className="leading-relaxed text-gold-light font-light text-base md:text-lg select-none italic"
                  style={{
                    fontFamily: '"Dancing Script", cursive',
                    fontSize: '20px',
                    textShadow: '0 0 8px rgba(255, 217, 138, 0.15)',
                  }}
                >
                  &ldquo;{msg}&rdquo;
                </p>

                {/* Bottom line detailing letter style */}
                <div className="mt-4 flex justify-between items-center text-[9px] text-white/20 tracking-wider font-sans uppercase">
                  <span>To: Papa</span>
                  <span>From: Rani</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
