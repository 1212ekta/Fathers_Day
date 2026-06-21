'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { TIMELINE_EVENTS } from '@/lib/memories';
import CinematicFrame from './CinematicFrame';

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  const lineScaleY = useTransform(smoothProgress, [0, 0.95], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="relative py-24 md:py-36 bg-dark-secondary overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #080808 0%, #050505 50%, #0c0905 100%)',
      }}
    >
      {/* Background ambient lighting */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[70vw] h-[30vw] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(245, 199, 106, 0.03) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Section Header */}
      <div className="relative z-10 text-center pb-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
        >
          <p className="text-gold/40 tracking-[0.4em] uppercase text-[10px] font-light mb-4">
            A Journey Through Time
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white/90 font-light">
            Our Timeline
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-gold/50" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold/30" />
          </div>
        </motion.div>
      </div>

      {/* Timeline core */}
      <div className="relative max-w-5xl mx-auto px-6 z-10">
        
        {/* Central timeline line */}
        <div className="absolute left-[29px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2">
          {/* Animated golden thread progress filling */}
          <motion.div
            style={{
              scaleY: lineScaleY,
              transformOrigin: 'top center',
            }}
            className="absolute inset-0 bg-gradient-to-b from-gold/30 via-gold to-gold-dark"
          />
        </div>

        {/* Timeline Events map */}
        <div className="space-y-16 md:space-y-24">
          {TIMELINE_EVENTS.map((event, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div 
                key={event.id}
                className={`relative flex flex-col md:flex-row items-start ${
                  isLeft ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline node node point */}
                <div className="absolute left-[29px] md:left-1/2 top-4 w-4 h-4 rounded-full border-[3px] border-dark-primary bg-gold -translate-x-1/2 z-20 shadow-[0_0_10px_rgba(245,199,106,0.8)]" />

                {/* Left/Right content box */}
                <div className="w-full md:w-[45%] pl-14 md:pl-0">
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? 40 : -40, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-120px' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="space-y-4 text-left"
                  >
                    {/* Year badge */}
                    <div className="inline-block px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-sans tracking-widest font-light">
                      {event.year}
                    </div>

                    <h3 className="font-serif text-2xl text-white/95 font-medium tracking-wide">
                      {event.title}
                    </h3>

                    {/* Image block in timeline */}
                    <div className="my-4 max-w-[340px]">
                      <CinematicFrame glowStrength="sm" enableLightLeaks={true}>
                        <div className="w-full aspect-[4/3] bg-dark-secondary relative overflow-hidden group">
                          <img 
                            src={event.imageSrc} 
                            alt={event.title}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                            }}
                          />
                        </div>
                      </CinematicFrame>
                    </div>

                    <p className="text-white/60 font-light text-sm leading-relaxed max-w-md">
                      {event.description}
                    </p>
                  </motion.div>
                </div>

                {/* Empty block to balance the timeline structure */}
                <div className="hidden md:block md:w-[10%]" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
