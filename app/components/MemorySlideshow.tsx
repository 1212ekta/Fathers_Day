'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import { MEMORY_GALLERY } from '@/lib/memories';
import CinematicFrame from './CinematicFrame';

export default function MemorySlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const slideshowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % MEMORY_GALLERY.length);
    }, 6000); // 6 seconds per slide
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % MEMORY_GALLERY.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + MEMORY_GALLERY.length) % MEMORY_GALLERY.length);
  };

  // Fullscreen toggle handler
  const handleToggleFullscreen = () => {
    if (!slideshowRef.current) return;
    if (!document.fullscreenElement) {
      slideshowRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => console.log('Fullscreen error:', err));
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  // Synchronize escape key fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const currentMemory = MEMORY_GALLERY[currentIndex];

  const panAnimations = [
    { scale: [1.05, 1.15], x: [-8, 8], y: [-4, 4] },
    { scale: [1.15, 1.05], x: [8, -8], y: [4, -4] },
    { scale: [1.08, 1.18], x: [-4, 4], y: [8, -8] },
    { scale: [1.18, 1.08], x: [4, -4], y: [-8, 8] },
  ];
  const currentPan = panAnimations[currentIndex % panAnimations.length];

  return (
    <section
      className="relative py-24 md:py-32 w-full flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #050505 0%, #0c0906 50%, #050505 100%)',
      }}
    >
      {/* Cinematic animated background light leaks */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
        <motion.div
          animate={{
            x: ['-20%', '20%', '-20%'],
            y: ['-10%', '10%', '-10%'],
            opacity: [0.15, 0.45, 0.15],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 40% 30%, rgba(245, 199, 106, 0.35) 0%, transparent 60%)',
            filter: 'blur(55px)',
          }}
        />
        <motion.div
          animate={{
            x: ['20%', '-20%', '20%'],
            y: ['10%', '-10%', '10%'],
            opacity: [0.1, 0.35, 0.1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 75% 75%, rgba(232, 176, 74, 0.3) 0%, transparent 65%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center px-6">
        
        {/* Header */}
        <div className="text-center pb-12">
          <p className="text-gold/40 tracking-[0.4em] uppercase text-[10px] font-light mb-3">
            Cinematic Stream
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white/95 font-light">
            Memory Slideshow
          </h2>
          <div className="w-12 h-px bg-gold/25 mx-auto mt-4" />
        </div>

        {/* Cinematic Presentation Frame Wrapper */}
        <div 
          ref={slideshowRef}
          className={`relative w-full max-w-2xl aspect-[4/3] mb-8 bg-black flex items-center justify-center rounded-2xl overflow-hidden ${
            isFullscreen ? 'max-w-none w-screen h-screen aspect-auto rounded-none' : ''
          }`}
        >
          {isFullscreen ? (
            /* Immersive full screen mode directly */
            <div className="w-full h-full relative overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full"
                >
                  <motion.img
                    src={currentMemory.src}
                    alt={currentMemory.title}
                    animate={{
                      scale: currentPan.scale,
                      x: currentPan.x,
                      y: currentPan.y,
                    }}
                    transition={{ duration: 7, ease: 'linear' }}
                    className="w-full h-full object-contain md:object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 pointer-events-none" />
                  
                  {/* Absolute Caption Overlay */}
                  <div className="absolute bottom-10 left-10 right-10 text-left space-y-2">
                    <span className="text-[10px] text-gold/60 tracking-wider uppercase font-light">
                      {currentMemory.category.replace('-', ' ')}
                    </span>
                    <h3 className="font-serif text-2xl text-white/95 font-light">
                      {currentMemory.title}
                    </h3>
                    <p className="text-white/70 font-light text-sm italic max-w-xl leading-relaxed">
                      &ldquo;{currentMemory.caption}&rdquo;
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
              
              {/* Fullscreen Overlay controls */}
              <div className="absolute top-6 right-6 flex items-center gap-4 z-50">
                <button
                  onClick={handleToggleFullscreen}
                  className="p-3 rounded-full bg-black/60 border border-white/10 text-white/60 hover:text-gold transition-colors"
                >
                  <Minimize2 className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation arrows inside fullscreen */}
              <button
                onClick={handlePrev}
                className="absolute left-6 z-50 w-12 h-12 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white/60 hover:text-gold transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-6 z-50 w-12 h-12 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white/60 hover:text-gold transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          ) : (
            /* Normal scale cinematic frame wrap */
            <CinematicFrame glowStrength="lg" enableLightLeaks={true} enableParallax={false}>
              <div className="relative w-[85vw] aspect-[4/3] sm:w-[500px] md:w-[640px] bg-black overflow-hidden flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <motion.img
                      src={currentMemory.src}
                      alt={currentMemory.title}
                      animate={{
                        scale: currentPan.scale,
                        x: currentPan.x,
                        y: currentPan.y,
                      }}
                      transition={{ duration: 7, ease: 'linear' }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/60 pointer-events-none" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-left space-y-2">
                      <span className="text-[9px] text-gold/50 tracking-wider uppercase font-light">
                        {currentMemory.category.replace('-', ' ')}
                      </span>
                      <h3 className="font-serif text-xl md:text-2xl text-white/95 font-light">
                        {currentMemory.title}
                      </h3>
                      <p className="text-white/70 font-light text-xs md:text-sm italic max-w-lg leading-relaxed">
                        &ldquo;{currentMemory.caption}&rdquo;
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </CinematicFrame>
          )}
        </div>

        {/* Controls Panel */}
        <div className="flex items-center gap-6 z-20">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold/30 hover:bg-gold/5 transition-all"
            title="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 rounded-full bg-gold text-dark-primary flex items-center justify-center shadow-[0_0_15px_rgba(245,199,106,0.35)] hover:scale-105 transition-all"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-dark-primary text-dark-primary" />
            ) : (
              <Play className="w-5 h-5 fill-dark-primary text-dark-primary pl-0.5" />
            )}
          </button>

          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold/30 hover:bg-gold/5 transition-all"
            title="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Relive Memories / Fullscreen Trigger */}
          <button
            onClick={handleToggleFullscreen}
            className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 hover:text-gold hover:border-gold/30 flex items-center gap-2 transition-all font-sans uppercase tracking-widest"
            title="Relive memories in fullscreen theater mode"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Relive Memories
          </button>
        </div>

        {/* Indicators */}
        <div className="flex items-center gap-1.5 mt-6 z-20">
          {MEMORY_GALLERY.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-6 bg-gold' : 'w-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
