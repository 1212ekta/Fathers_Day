'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LETTER_PARAGRAPHS } from '@/lib/memories';

function CandleFlame() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Flame */}
      <motion.div
        className="relative"
        animate={{ scaleX: [1, 0.85, 1.1, 0.9, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Outer flame */}
        <motion.div
          animate={{
            scaleY: [1, 1.15, 0.9, 1.05, 1],
            scaleX: [1, 0.9, 1.1, 0.85, 1],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full rounded-b-none"
          style={{
            background: 'linear-gradient(180deg, #FFF7E0 0%, #FFD98A 30%, #F5C76A 60%, #E8B04A 100%)',
            filter: 'blur(1px)',
            boxShadow: '0 0 20px rgba(245, 199, 106, 0.8), 0 0 40px rgba(245, 199, 106, 0.4)',
            transformOrigin: 'bottom center',
          }}
        />
        {/* Inner flame */}
        <motion.div
          animate={{
            scaleY: [1, 1.1, 0.95, 1.05, 1],
            opacity: [0.9, 1, 0.85, 1, 0.9],
          }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-7 rounded-full rounded-b-none"
          style={{
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF7E0 40%, #FFD98A 100%)',
            transformOrigin: 'bottom center',
          }}
        />
      </motion.div>

      {/* Wick */}
      <div className="w-0.5 h-2 bg-gray-600" />

      {/* Candle body */}
      <div
        className="w-10 h-24 rounded-sm"
        style={{
          background: 'linear-gradient(135deg, #F5F0E8 0%, #E8E0D0 50%, #D4C9B0 100%)',
          boxShadow: 'inset -4px 0 8px rgba(0,0,0,0.1)',
        }}
      />

      {/* Wax drip */}
      <div
        className="absolute top-14 right-1 w-2 h-4 rounded-b-full opacity-70"
        style={{ background: '#F5F0E8' }}
      />

      {/* Candle glow on surface */}
      <div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(ellipse, rgba(245,199,106,0.8) 0%, transparent 70%)',
          filter: 'blur(4px)',
        }}
      />

      {/* Ambient candlelight glow */}
      <motion.div
        animate={{ opacity: [0.15, 0.25, 0.15], scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(245,199,106,0.3) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />
    </div>
  );
}

function LetterParagraph({ text, delay, isClosing }: { text: string; delay: number; isClosing?: boolean }) {
  return (
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
      className={`
        leading-[1.9] text-[15px] md:text-[16px] mb-5 tracking-wide
        ${isClosing ? 'mt-6 font-medium' : ''}
      `}
      style={{
        fontFamily: '"Dancing Script", cursive',
        color: isClosing ? '#1a0f00' : '#2a1a05',
        fontSize: isClosing ? '17px' : '15px',
      }}
    >
      {text}
    </motion.p>
  );
}

export default function LetterToPapa() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const [isUnfolded, setIsUnfolded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start center'],
  });

  const paperOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsUnfolded(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative section-full overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #080808 0%, #0a0805 30%, #0d0a06 60%, #080808 100%)',
      }}
    >
      {/* Ambient warm light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(232, 176, 74, 0.04) 0%, transparent 70%)',
        }}
      />

      {/* Soft grain texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      {/* Section header */}
      <div className="relative z-10 text-center pt-24 pb-6 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="text-gold/40 tracking-[0.4em] uppercase text-[10px] font-light mb-4">
            From the Heart
          </p>
          <h2 className="font-serif text-4xl md:text-6xl text-white/90 font-light">
            Letter to Papa
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/30" />
            <div className="w-1 h-1 rounded-full bg-gold/50" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/30" />
          </div>
        </motion.div>
      </div>

      {/* Letter container */}
      <div className="relative z-10 flex justify-center items-start px-4 pb-32 pt-8">
        <div className="relative max-w-2xl w-full">
          {/* Candles flanking the letter */}
          <div className="absolute -left-6 md:-left-16 top-16 z-20 hidden md:block">
            <CandleFlame />
          </div>
          <div className="absolute -right-6 md:-right-16 top-24 z-20 hidden md:block">
            <CandleFlame />
          </div>

          {/* Candlelight bloom effect */}
          <motion.div
            animate={{ opacity: [0.06, 0.1, 0.06] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 50% 20%, rgba(245, 199, 106, 0.3) 0%, transparent 60%)',
              filter: 'blur(30px)',
            }}
          />

          {/* Paper */}
          <motion.div
            ref={paperRef}
            style={{
              opacity: paperOpacity,
              boxShadow: `
                0 4px 6px rgba(0,0,0,0.2),
                0 20px 60px rgba(0,0,0,0.6),
                0 0 0 1px rgba(245,199,106,0.1),
                inset 0 1px 0 rgba(255,255,255,0.1)
              `,
            }}
            initial={{ scaleY: 0.3, transformOrigin: 'top center' }}
            animate={isUnfolded ? { scaleY: 1 } : { scaleY: 0.3 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Paper texture */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                  linear-gradient(135deg, #F5EDD5 0%, #EDE0BF 30%, #F0E6CC 60%, #E8D9B0 100%)
                `,
              }}
            />

            {/* Paper aging / grain */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 27px,
                    rgba(180, 140, 80, 0.15) 27px,
                    rgba(180, 140, 80, 0.15) 28px
                  )
                `,
              }}
            />

            {/* Left margin line */}
            <div
              className="absolute top-0 bottom-0 left-16 w-px opacity-20"
              style={{ background: 'rgba(180, 100, 80, 0.6)' }}
            />

            {/* Candlelight shadow effect on paper */}
            <motion.div
              animate={{ opacity: [0.1, 0.15, 0.1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse 70% 40% at 50% 0%, rgba(245,199,106,0.08) 0%, transparent 70%)',
              }}
            />

            {/* Paper fold lines */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `
                  linear-gradient(to bottom,
                    transparent calc(33% - 0.5px),
                    rgba(180,140,80,0.1) calc(33%),
                    transparent calc(33% + 0.5px),
                    transparent calc(66% - 0.5px),
                    rgba(180,140,80,0.1) calc(66%),
                    transparent calc(66% + 0.5px)
                  )
                `,
              }}
            />

            {/* Letter content */}
            <div className="relative px-10 md:px-14 py-12">
              {/* Title */}
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-center mb-8"
                style={{
                  fontFamily: '"Dancing Script", cursive',
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#1a0f00',
                }}
              >
                A Letter to My Father, My Whole World.
              </motion.h3>

              {/* Salutation */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="mb-6"
                style={{
                  fontFamily: '"Dancing Script", cursive',
                  fontSize: '18px',
                  color: '#1a0f00',
                  fontWeight: '600',
                }}
              >
                Papa,
              </motion.p>

              {/* Paragraphs */}
              {LETTER_PARAGRAPHS.map((para, i) => (
                <LetterParagraph
                  key={i}
                  text={para.text}
                  delay={0.1 * i}
                  isClosing={(para as { isClosing?: boolean }).isClosing}
                />
              ))}

              {/* Signature area */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
                className="mt-10 text-right"
              >
                <p
                  style={{
                    fontFamily: '"Dancing Script", cursive',
                    fontSize: '20px',
                    color: '#1a0f00',
                    fontWeight: '600',
                  }}
                >
                  Your Daughter,
                </p>
                <p
                  className="mt-1"
                  style={{
                    fontFamily: '"Dancing Script", cursive',
                    fontSize: '26px',
                    color: '#1a0f00',
                    fontWeight: '700',
                  }}
                >
                  Your Rani
                </p>

                {/* Heart */}
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mt-3 flex justify-end"
                >
                  <svg width="28" height="25" viewBox="0 0 28 25">
                    <path
                      d="M14 23 C14 23 2 15 2 7.5 C2 4 5 1 8.5 1 C10.5 1 12.5 2 14 4 C15.5 2 17.5 1 19.5 1 C23 1 26 4 26 7.5 C26 15 14 23 14 23 Z"
                      fill="rgba(180, 80, 80, 0.6)"
                      stroke="rgba(180, 80, 80, 0.3)"
                      strokeWidth="1"
                    />
                  </svg>
                </motion.div>
              </motion.div>

              {/* Date */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.5 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 1 }}
                className="mt-6 text-left"
                style={{
                  fontFamily: '"Dancing Script", cursive',
                  fontSize: '13px',
                  color: '#4a3520',
                }}
              >
                Written with love, always.
              </motion.p>
            </div>

            {/* Paper torn edge at bottom */}
            <div
              className="absolute bottom-0 left-0 right-0 h-3 opacity-20"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 8'%3E%3Cpath d='M0 0 Q5 8 10 2 Q15 8 20 1 Q25 8 30 3 Q35 8 40 1 Q45 8 50 2 Q55 8 60 1 Q65 8 70 3 Q75 8 80 1 Q85 8 90 2 Q95 8 100 0' fill='none' stroke='rgba(180,140,80,0.8)' stroke-width='1'/%3E%3C/svg%3E")`,
                backgroundSize: '100px 8px',
              }}
            />
          </motion.div>

          {/* Ink drop / wax seal */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.6, type: 'spring', stiffness: 200, damping: 15 }}
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-30"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
              style={{
                background: 'radial-gradient(circle, #8B1A1A 0%, #6B1212 60%, #4A0D0D 100%)',
                boxShadow: '0 4px 20px rgba(139, 26, 26, 0.4), 0 0 0 2px rgba(245,199,106,0.2)',
              }}
            >
              <span
                className="text-gold/80"
                style={{
                  fontFamily: '"Dancing Script", cursive',
                  fontSize: '22px',
                  lineHeight: 1,
                }}
              >
                ♥
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
