'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { THINGS_PAPA_TAUGHT } from '@/lib/memories';
import { Award, BookOpen, Compass, Shield, Heart, Activity, RotateCw } from 'lucide-react';

const icons = [Award, Shield, Heart, Compass, BookOpen, Activity];

function FlipCard({ 
  title, 
  memory, 
  idx 
}: { 
  title: string; 
  memory: string; 
  idx: number;
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const IconComponent = icons[idx % icons.length];

  return (
    <div
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      className="w-full h-64 cursor-pointer select-none"
      style={{ perspective: '1000px' }}
    >
      <div
        className="relative w-full h-full duration-700 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        
        {/* FRONT SIDE */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl p-[2px] bg-gradient-to-br from-gold/20 via-transparent to-gold/5"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="w-full h-full rounded-[10px] p-6 bg-[#0c0c0d] flex flex-col justify-between items-start border border-white/5 relative overflow-hidden group">
            {/* Ambient gold glow */}
            <div className="absolute inset-0 bg-gradient-radial-gold opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none" />

            <div className="space-y-4 w-full">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold group-hover:scale-110 transition-transform duration-300">
                <IconComponent className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl text-white/95 font-light group-hover:text-gold transition-colors duration-300">
                {title}
              </h3>
            </div>

            <div className="w-full flex justify-between items-center text-[10px] text-white/20 tracking-widest uppercase font-sans">
              <span>Lesson {idx + 1}</span>
              <RotateCw className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl p-[2px] bg-gradient-to-br from-gold/35 to-gold-dark/10"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="w-full h-full rounded-[10px] p-6 md:p-8 bg-[#0b0c10] flex flex-col justify-between items-start border border-gold/25 relative overflow-hidden shadow-[0_0_30px_rgba(245,199,106,0.15)]">
            <div className="space-y-3">
              <span className="text-[9px] text-gold/50 tracking-[0.2em] uppercase font-sans font-light">
                Papa Taught Me
              </span>
              <p className="font-serif text-base text-white/90 font-light leading-relaxed italic">
                &ldquo;{memory}&rdquo;
              </p>
            </div>

            <span className="text-[10px] text-gold/30 tracking-widest font-sans uppercase">
              Wisdom
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function ThingsPapaTaught() {
  return (
    <section
      className="relative py-24 md:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #080808 0%, #050505 50%, #0a0805 100%)',
      }}
    >
      {/* Background lights */}
      <div 
        className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(245, 199, 106, 0.03) 0%, transparent 75%)',
          filter: 'blur(55px)',
        }}
      />
      <div 
        className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(245, 199, 106, 0.02) 0%, transparent 75%)',
          filter: 'blur(45px)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center pb-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-[10px] text-gold/40 tracking-[0.4em] uppercase font-light">
              Lessons For Life
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-white/90 font-light">
              Things Papa Taught Me
            </h2>
            <p className="mt-2 text-white/30 text-xs md:text-sm font-light">
              Hover or tap any card to reveal the wisdom he left behind.
            </p>
            <div className="w-12 h-px bg-gold/30 mx-auto mt-4" />
          </motion.div>
        </div>

        {/* 3D Flip Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {THINGS_PAPA_TAUGHT.map((lesson, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: 'easeOut' }}
            >
              <FlipCard
                title={lesson.title}
                memory={lesson.memory}
                idx={idx}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
