import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';

export const RhythmSlide: React.FC<SlideProps> = ({ data }) => {
  const bars = useMemo(() => {
    const hourly = data.hourlyActivity && data.hourlyActivity.length === 24
      ? data.hourlyActivity
      : new Array(24).fill(0);

    const morning = hourly.slice(5, 12).reduce((a, b) => a + b, 0);
    const day = hourly.slice(12, 18).reduce((a, b) => a + b, 0);
    const evening = hourly.slice(18, 23).reduce((a, b) => a + b, 0);
    const night = hourly[23] + hourly.slice(0, 5).reduce((a, b) => a + b, 0);

    const total = morning + day + evening + night;
    const peakHour = parseInt(data.peakTime.split(':')[0], 10) || 14;

    if (total === 0) {
      return [
        { label: '6AM', sub: 'Morning', height: peakHour >= 5 && peakHour < 12 ? 92 : 28, color: '#00F0FF', count: 0 },
        { label: '12PM', sub: 'Day', height: peakHour >= 12 && peakHour < 18 ? 96 : 42, color: '#8B5CF6', count: 0 },
        { label: '6PM', sub: 'Evening', height: peakHour >= 18 && peakHour < 23 ? 94 : 52, color: '#A3FF12', count: 0 },
        { label: '12AM', sub: 'Night', height: peakHour >= 23 || peakHour < 5 ? 98 : 35, color: '#FF2E93', count: 0 },
      ];
    }

    const maxBucket = Math.max(morning, day, evening, night, 1);
    return [
      { label: '6AM', sub: 'Morning', height: Math.max(16, Math.round((morning / maxBucket) * 100)), color: '#00F0FF', count: morning },
      { label: '12PM', sub: 'Day', height: Math.max(16, Math.round((day / maxBucket) * 100)), color: '#8B5CF6', count: day },
      { label: '6PM', sub: 'Evening', height: Math.max(16, Math.round((evening / maxBucket) * 100)), color: '#A3FF12', count: evening },
      { label: '12AM', sub: 'Night', height: Math.max(16, Math.round((night / maxBucket) * 100)), color: '#FF2E93', count: night },
    ];
  }, [data.hourlyActivity, data.peakTime]);

  return (
    <div className="flex flex-col items-center justify-center h-full relative z-10 p-4 bg-mixtape-black overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.05)_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none" />

      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-10 relative z-10"
      >
        <h2 className="text-6xl md:text-8xl font-black mb-2 uppercase tracking-tighter text-transparent bg-clip-text bg-linear-to-r from-accent-cyan via-white to-accent-lime">
          Rhythm
        </h2>
        <p className="font-mono text-xl md:text-2xl text-white">
          Your peak flow is at <span className="border-b-4 border-accent-magenta text-accent-magenta font-bold">{data.peakTime}</span>
        </p>
        <div className="mt-3 text-sm font-mono text-accent-cyan bg-accent-cyan/10 inline-block px-4 py-1 rounded-full border border-accent-cyan/40">
          Dx: {data.peakTimeCategory}
        </div>
      </motion.div>

      {/* Equalizer Visualization backed by real hourly data */}
      <div className="flex items-end justify-center gap-4 md:gap-6 h-64 w-full max-w-3xl px-6 relative z-10">
        {bars.map((bar, index) => (
          <div key={bar.label} className="flex flex-col items-center gap-3 flex-1 h-full justify-end group">
            <span className="font-mono text-xs text-gray-400">
              {bar.count > 0 ? `${bar.count} evts` : `${bar.height}%`}
            </span>
            <motion.div
              initial={{ height: "0%" }}
              animate={{ height: [`${bar.height}%`, `${Math.max(12, bar.height * 0.86)}%`, `${bar.height}%`] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                repeatType: "reverse",
                delay: index * 0.12,
                ease: "easeInOut"
              }}
              className="w-full rounded-sm relative shadow-[0_0_24px_rgba(255,255,255,0.22)] hover:brightness-125 transition-all cursor-pointer border-2 border-white/20"
              style={{ backgroundColor: bar.color }}
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
            </motion.div>

            <div className="text-center">
              <span className="block font-mono font-bold text-base md:text-xl tracking-widest">{bar.label}</span>
              <span className="block font-mono text-[10px] uppercase text-gray-500">{bar.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative Bottom Text */}
      <div className="absolute bottom-20 text-center font-mono text-xs text-gray-500 uppercase tracking-widest">
        Audio Frequency Analysis // {data.year}
      </div>
    </div>
  );
};
