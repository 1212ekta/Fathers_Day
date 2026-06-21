'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';

// Core components
const LoadingScreen = dynamic(() => import('@/app/components/LoadingScreen'), { ssr: false });
const OpeningSequence = dynamic(() => import('@/app/components/OpeningSequence'), { ssr: false });
const HeroSection = dynamic(() => import('@/app/components/HeroSection'), { ssr: false });
const MusicPlayer = dynamic(() => import('@/app/components/MusicPlayer'), { ssr: false });

// Memory Universe (Three.js WebGL)
const MemoryUniverseSection = dynamic(() => import('@/app/components/MemoryUniverseSection'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-dark-tertiary" />,
});

// Quote experience
const QuoteExperience = dynamic(() => import('@/app/components/QuoteExperience'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-[#020202]" />,
});

// Letter component
const LetterToPapa = dynamic(() => import('@/app/components/LetterToPapa'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-dark-secondary" />,
});

// Things Papa Taught Me
const ThingsPapaTaught = dynamic(() => import('@/app/components/ThingsPapaTaught'), {
  ssr: false,
  loading: () => <div className="min-h-[50vh] bg-dark-secondary" />,
});

// Messages To Papa
const MessagesToPapa = dynamic(() => import('@/app/components/MessagesToPapa'), {
  ssr: false,
  loading: () => <div className="min-h-[50vh] bg-dark-primary" />,
});

// Living Memory Archive
const LivingMemoryArchive = dynamic(() => import('@/app/components/LivingMemoryArchive'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-dark-primary" />,
});

// Memory Slideshow (Ken Burns)
const MemorySlideshow = dynamic(() => import('@/app/components/MemorySlideshow'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-black" />,
});

// Particle Sky Experience
const ParticleSkyExperience = dynamic(() => import('@/app/components/ParticleSkyExperience'), {
  ssr: false,
  loading: () => <div className="min-h-[50vh] bg-black" />,
});

// Final starry night lanterns tribute (includes Send Love interaction)
const FinalTributeSection = dynamic(() => import('@/app/components/FinalTributeSection'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-black" />,
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showOpening, setShowOpening] = useState(false);
  const [showMain, setShowMain] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
    setTimeout(() => setShowOpening(true), 100);
  }, []);

  const handleOpeningComplete = useCallback(() => {
    setShowOpening(false);
    setTimeout(() => setShowMain(true), 500);
  }, []);

  useEffect(() => {
    const img = new Image();
    img.src = '/assets/hero/Father_Solo.jpg';
  }, []);

  return (
    <main className="relative bg-dark-primary overflow-x-hidden">
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onLoadComplete={handleLoadComplete} />}

      {/* Opening Sequence */}
      {showOpening && !isLoading && (
        <OpeningSequence
          onComplete={handleOpeningComplete}
          fatherImageSrc="/assets/hero/Father_Solo.jpg"
        />
      )}

      {/* Main content revealed after opening */}
      {showMain && !showOpening && (
        <>
          {/* Hero */}
          <HeroSection fatherImageSrc="/assets/hero/Father_Solo.jpg" />

          {/* 3D Memory Universe (WebGL) */}
          <MemoryUniverseSection />

          {/* Father-Daughter Quote Experience */}
          <QuoteExperience />

          {/* Letter To Papa */}
          <LetterToPapa />

          {/* Things Papa Taught Me */}
          <ThingsPapaTaught />

          {/* Messages To Papa */}
          <MessagesToPapa />

          {/* Living Memory Archive */}
          <LivingMemoryArchive />

          {/* Memory Slideshow */}
          <MemorySlideshow />

          {/* Particle Sky Experience */}
          <ParticleSkyExperience />

          {/* Final Tribute & Send Love To Heaven */}
          <FinalTributeSection />
        </>
      )}

      {/* Music Player */}
      {showMain && !showOpening && (
        <MusicPlayer src="/assets/music/background.mp3" />
      )}
    </main>
  );
}
