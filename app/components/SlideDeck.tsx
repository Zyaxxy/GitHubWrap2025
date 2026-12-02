import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { GitHubStats, SlideId, SlideProps } from '../types';

import { NoiseOverlay } from './ui/NoiseOverlay';
import { IntroSlide } from './slides/IntroSlide';
import { RhythmSlide } from './slides/RhythmSlide';
import { LanguageSlide } from './slides/LanguageSlide';
import { DaysCodedSlide } from './slides/DaysCodedSlide';
import { CommitVibeSlide } from './slides/CommitVibeSlide';
import { RepoHoarderSlide } from './slides/RepoHoarderSlide';
import { TrashSlide } from './slides/TrashSlide';
import { SummarySlide } from './slides/SummarySlide';
import { FridaySlide } from './slides/FridaySlide';
import { DangerSlide } from './slides/DangerSlide';

const SLIDES: { id: SlideId; label: string; component: React.FC<SlideProps> }[] = [
  { id: 'intro', label: 'The Roast', component: IntroSlide },
  { id: 'rhythm', label: 'Rhythm', component: RhythmSlide },
  { id: 'languages', label: 'Languages', component: LanguageSlide },
  { id: 'days-coded', label: 'Active Days', component: DaysCodedSlide },
  { id: 'commit-vibes', label: 'Commit Therapy', component: CommitVibeSlide },
  { id: 'hoarder', label: 'Repo Audit', component: RepoHoarderSlide },
  { id: 'friday', label: 'Friday Deploys', component: FridaySlide },
  { id: 'danger', label: 'Force Pushes', component: DangerSlide },
  { id: 'trash', label: 'Code Waste', component: TrashSlide },
  { id: 'summary', label: '2026 Card', component: SummarySlide },
];

const SLIDE_DURATION_MS = 6500;

export const SlideDeck: React.FC<{ data: GitHubStats; onReset?: () => void }> = ({ data, onReset }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => (prev < SLIDES.length - 1 ? prev + 1 : prev));
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex(prev => (prev > 0 ? prev - 1 : prev));
  }, []);

  // Auto-advance (respects pause state and stops on Summary)
  useEffect(() => {
    if (isPaused || currentIndex === SLIDES.length - 1) return;

    const timer = setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
    }, SLIDE_DURATION_MS);

    return () => clearTimeout(timer);
  }, [currentIndex, isPaused]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === 'p') {
        setIsPaused(prev => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (deltaX < -50) handleNext();
    else if (deltaX > 50) handlePrev();
  };

  const CurrentSlide = SLIDES[currentIndex].component;
  const currentLabel = SLIDES[currentIndex].label;

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-mixtape-black text-white font-sans selection:bg-accent-lime selection:text-black"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <NoiseOverlay />

      {/* Scanline Effect */}
      <div className="scanline"></div>

      {/* Clickable Progress Bar */}
      <div className="absolute top-4 left-4 right-4 flex gap-1.5 z-50">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Jump to ${slide.label}`}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex(idx);
            }}
            className="h-1.5 flex-1 bg-white/20 rounded-full overflow-hidden cursor-pointer hover:bg-white/35 transition-colors"
          >
            <motion.div
              key={`${idx}-${currentIndex}-${isPaused ? 'paused' : 'playing'}`}
              className="h-full bg-accent-lime"
              initial={{ width: idx < currentIndex ? "100%" : "0%" }}
              animate={{
                width:
                  idx < currentIndex
                    ? "100%"
                    : idx === currentIndex
                      ? (isPaused || idx === SLIDES.length - 1 ? "100%" : "100%")
                      : "0%",
              }}
              transition={
                idx === currentIndex && !isPaused && idx !== SLIDES.length - 1
                  ? { duration: SLIDE_DURATION_MS / 1000, ease: "linear" }
                  : { duration: 0.15 }
              }
            />
          </button>
        ))}
      </div>

      {/* Top Action Bar (Reset & Pause) */}
      <div className="absolute top-9 left-4 right-4 flex justify-between items-center z-50 pointer-events-none">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onReset) onReset();
            else window.location.reload();
          }}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/70 border border-white/25 text-xs font-mono uppercase text-gray-200 hover:border-accent-cyan hover:text-accent-cyan transition-colors cursor-pointer backdrop-blur-sm"
        >
          <RotateCcw size={13} />
          @{data.username}
        </button>

        {currentIndex < SLIDES.length - 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsPaused(prev => !prev);
            }}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/70 border border-white/25 text-xs font-mono uppercase text-gray-200 hover:border-accent-lime hover:text-accent-lime transition-colors cursor-pointer backdrop-blur-sm"
          >
            {isPaused ? <Play size={13} /> : <Pause size={13} />}
            {isPaused ? 'Resume' : 'Pause'}
          </button>
        )}
      </div>

      {/* Slide Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          className="w-full h-full"
          initial={{ opacity: 0, scale: 1.04, filter: 'blur(8px)', rotate: 0.8 }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', rotate: 0 }}
          exit={{ opacity: 0, scale: 0.96, filter: 'blur(8px)', rotate: -0.8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleNext}
        >
          <CurrentSlide data={data} isActive={true} onReset={onReset} />
        </motion.div>
      </AnimatePresence>

      {/* Bottom Controls */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-between items-center px-6 md:px-12 z-50 font-mono uppercase pointer-events-none">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          disabled={currentIndex === 0}
          className="pointer-events-auto text-base md:text-2xl font-bold text-gray-400 hover:text-accent-cyan transition-colors p-3 disabled:opacity-25 cursor-pointer"
        >
          ← Back
        </button>

        <div className="flex flex-col items-center">
          <span className="text-[11px] md:text-xs text-accent-lime tracking-widest font-bold">
            {currentLabel}
          </span>
          <span className="text-xs text-gray-500">
            {currentIndex + 1} / {SLIDES.length}
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          disabled={currentIndex === SLIDES.length - 1}
          className="pointer-events-auto text-base md:text-2xl font-bold text-gray-400 hover:text-accent-lime transition-colors p-3 disabled:opacity-25 cursor-pointer"
        >
          Next →
        </button>
      </div>
    </div>
  );
};
