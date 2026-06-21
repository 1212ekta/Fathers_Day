'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Grid, List, X, ExternalLink, Copy, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { MEMORY_GALLERY, MemoryItem } from '@/lib/memories';
import CinematicFrame from './CinematicFrame';

export default function LivingMemoryArchive() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isGridView, setIsGridView] = useState<boolean>(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Memories' },
    { id: 'adventure', label: 'Adventure' },
    { id: 'milestone', label: 'Milestones' },
    { id: 'everyday', label: 'Everyday Joy' },
    { id: 'quiet-moment', label: 'Quiet Moments' },
  ];

  // Filtering + Searching logic
  const filteredItems = useMemo(() => {
    return MEMORY_GALLERY.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.story.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems]);

  const handleNext = () => {
    if (selectedIndex === null || filteredItems.length === 0) return;
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : 0));
  };

  const handlePrev = () => {
    if (selectedIndex === null || filteredItems.length === 0) return;
    setSelectedIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0));
  };

  // Mobile Swipe Support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (diff > 50) {
      handleNext(); // swipe left -> next
    } else if (diff < -50) {
      handlePrev(); // swipe right -> prev
    }
    touchStartX.current = null;
  };

  const handleCopyLink = (src: string, id: string) => {
    navigator.clipboard.writeText(window.location.origin + src);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      className="relative py-24 md:py-32 bg-dark-primary overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #050505 0%, #0B0E17 50%, #050505 100%)',
      }}
    >
      {/* Background dust particles */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-2 h-2 bg-gold/50 rounded-full blur-[1px]" />
        <div className="absolute top-40 right-20 w-1.5 h-1.5 bg-gold/30 rounded-full blur-[1px]" />
        <div className="absolute bottom-20 left-1/3 w-2 h-2 bg-gold/40 rounded-full blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        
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
              Living Archive
            </span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white/90 font-light">
              Memory Repository
            </h2>
            <p className="max-w-md mx-auto text-white/40 font-light text-xs md:text-sm">
              Filter, search, and preserve the deep, authentic moments that connect our hearts forever.
            </p>
          </motion.div>
        </div>

        {/* Controls: Search, Category Filters, Grid/List Toggles */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center pb-12 border-b border-white/5">
          
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2 max-w-full">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-[11px] font-sans tracking-wide transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-gold text-dark-primary font-medium shadow-[0_0_15px_rgba(245,199,106,0.35)]'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:text-gold hover:border-gold/30 hover:bg-gold/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search & Layout Toggles */}
          <div className="flex items-center gap-4 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                placeholder="Search memories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-gold/50 focus:bg-white/10 text-white/80 placeholder-white/20 transition-all"
              />
            </div>

            {/* Layout Toggles */}
            <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10">
              <button
                onClick={() => setIsGridView(true)}
                className={`p-2 rounded-full transition-colors ${
                  isGridView ? 'bg-gold/15 text-gold' : 'text-white/40 hover:text-white/70'
                }`}
                title="Grid view"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsGridView(false)}
                className={`p-2 rounded-full transition-colors ${
                  !isGridView ? 'bg-gold/15 text-gold' : 'text-white/40 hover:text-white/70'
                }`}
                title="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Gallery / Archive Grid (Masonry effect using column layout) */}
        <motion.div
          layout
          className={`pt-12 ${
            isGridView
              ? 'columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8'
              : 'space-y-6 max-w-4xl mx-auto'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                onClick={() => setSelectedIndex(index)}
                className={`cursor-pointer group break-inside-avoid ${
                  !isGridView ? 'flex flex-col sm:flex-row items-center gap-6 p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors duration-300' : ''
                }`}
              >
                {isGridView ? (
                  /* MASONRY GRID CARD */
                  <div className="space-y-4">
                    <CinematicFrame glowStrength="sm" enableLightLeaks={true}>
                      <div className="w-full bg-dark-secondary overflow-hidden relative rounded-lg">
                        <img
                          src={item.src}
                          alt={item.title}
                          className="w-full h-auto max-h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    </CinematicFrame>
                    <div className="text-left space-y-1 pl-1">
                      <span className="text-[9px] text-gold/50 tracking-wider uppercase font-light">
                        {item.category.replace('-', ' ')}
                      </span>
                      <h4 className="font-serif text-lg text-white/90 group-hover:text-gold transition-colors duration-300 font-light">
                        {item.title}
                      </h4>
                      <p className="text-xs text-white/40 line-clamp-1 italic font-serif">
                        &ldquo;{item.caption}&rdquo;
                      </p>
                    </div>
                  </div>
                ) : (
                  /* LIST VIEW CARD */
                  <>
                    <div className="w-full sm:w-44 flex-shrink-0">
                      <CinematicFrame glowStrength="sm" enableLightLeaks={false}>
                        <div className="aspect-[4/3] w-full bg-dark-secondary overflow-hidden relative">
                          <img
                            src={item.src}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </CinematicFrame>
                    </div>
                    <div className="flex-grow text-left space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-[9px] text-gold/50 tracking-wider uppercase font-light">
                          {item.category.replace('-', ' ')}
                        </span>
                        <span className="text-[10px] text-white/30">{item.date}</span>
                      </div>
                      <h4 className="font-serif text-xl text-white/90 group-hover:text-gold transition-colors duration-300 font-light">
                        {item.title}
                      </h4>
                      <p className="text-sm text-white/60 font-light line-clamp-2">
                        {item.story}
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="font-serif text-white/30 text-lg italic">No memories found matching your search.</p>
          </div>
        )}
      </div>

      {/* Fullscreen Detailed Lightbox with Swipe and Keyboard Nav */}
      <AnimatePresence>
        {selectedItem !== null && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 flex items-center justify-center p-4 z-[200]"
            onClick={() => setSelectedIndex(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ background: 'rgba(5,5,5,0.96)', backdropFilter: 'blur(16px)' }}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 z-[210] w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-gold border border-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous/Next Navigation Arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-6 z-[210] w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-gold border border-white/10 transition-colors hidden md:flex"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-6 z-[210] w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-gold border border-white/10 transition-colors hidden md:flex"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Content box */}
            <motion.div
              key={selectedItem.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <CinematicFrame glowStrength="lg" enableLightLeaks={true} enableParallax={false}>
                <div className="bg-[#0b0c10] p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-10 items-center">
                  
                  {/* Photo panel */}
                  <div className="w-full md:w-1/2 flex justify-center">
                    <div className="w-full aspect-[3/4] sm:max-w-[320px] md:max-w-[400px] relative rounded-lg overflow-hidden border border-white/5 shadow-2xl">
                      <img
                        src={selectedItem.src}
                        alt={selectedItem.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Text details */}
                  <div className="w-full md:w-1/2 text-left space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gold/40 tracking-[0.25em] uppercase font-light">
                        {selectedItem.category.replace('-', ' ')}
                      </span>
                      <h3 className="font-serif text-2xl md:text-3xl text-white/90 font-light">
                        {selectedItem.title}
                      </h3>
                      <p className="text-white/30 text-xs font-sans tracking-wide">
                        {selectedItem.date}
                      </p>
                    </div>

                    <div className="h-px bg-gradient-to-r from-gold/20 to-transparent" />

                    <p className="font-serif italic text-gold/85 text-base leading-relaxed">
                      &ldquo;{selectedItem.caption}&rdquo;
                    </p>

                    <p className="text-white/60 font-light text-sm leading-relaxed whitespace-pre-line">
                      {selectedItem.story}
                    </p>

                    {/* Options */}
                    <div className="pt-4 flex flex-wrap gap-3">
                      <button 
                        onClick={() => handleCopyLink(selectedItem.src, selectedItem.id)}
                        className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 hover:text-gold hover:border-gold/40 hover:bg-gold/5 flex items-center gap-2 transition-all duration-300"
                      >
                        {copiedId === selectedItem.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-gold" />
                            Link Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Link
                          </>
                        )}
                      </button>

                      <button 
                        onClick={() => {
                          if (navigator.share) {
                            navigator.share({
                              title: selectedItem.title,
                              text: selectedItem.caption,
                              url: window.location.origin + selectedItem.src
                            }).catch(console.error);
                          } else {
                            alert("Sharing details:\nTitle: " + selectedItem.title + "\nLink: " + window.location.origin + selectedItem.src);
                          }
                        }}
                        className="px-4 py-2 rounded-full bg-gold/10 border border-gold/20 text-xs text-gold hover:bg-gold/20 flex items-center gap-2 transition-all duration-300"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Share Memory
                      </button>
                    </div>
                  </div>

                </div>
              </CinematicFrame>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
