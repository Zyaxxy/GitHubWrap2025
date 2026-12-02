import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareWarning, Sparkles, Terminal } from 'lucide-react';
import { SlideProps } from '../../types';
import { Sticker } from '../ui/Sticker';
import CountUp from '../CountUp';

export const CommitVibeSlide: React.FC<SlideProps> = ({ data }) => {
  const { sins, shortestCommit, avgLength, vibeCoderScore, vibeLabel, roast } = data.commitVibe;
  const maxSin = Math.max(...sins.map(s => s.count), 1);

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden bg-mixtape-black text-white p-6">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.22),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(0,240,255,0.18),transparent_45%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[32px_32px] pointer-events-none" />

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', bounce: 0.35 }}
        className="relative z-10 w-full max-w-2xl"
      >
        {/* Header Tag */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="inline-flex items-center gap-2 bg-accent-violet text-white font-mono text-xs md:text-sm font-bold uppercase tracking-widest px-4 py-1.5 border-2 border-white shadow-[4px_4px_0px_0px_#00F0FF] -rotate-1">
            <MessageSquareWarning size={16} />
            2026 Commit Confessional
          </span>
        </div>

        <Sticker className="bg-mixtape-surface border-4 border-white shadow-[10px_10px_0px_0px_#00F0FF] p-6 md:p-8">
          {/* Top Metric Row: Vibe Coder Index + Shortest Commit */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 pb-6 border-b-2 border-dashed border-white/20">
            <div className="bg-black/70 border-2 border-accent-lime p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-mono uppercase text-accent-lime mb-1">
                <span>Vibe-Coder Index</span>
                <Sparkles size={14} />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl md:text-6xl font-black text-white tracking-tighter">
                  <CountUp from={0} to={vibeCoderScore} duration={1.4} />
                </span>
                <span className="text-2xl font-mono font-bold text-accent-lime">%</span>
              </div>
              <span className="mt-2 inline-block bg-accent-lime text-black font-mono text-xs font-bold px-2 py-0.5 uppercase w-fit">
                {vibeLabel}
              </span>
            </div>

            <div className="bg-black/70 border-2 border-accent-magenta p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-mono uppercase text-accent-magenta mb-1">
                <span>Laziest Commit</span>
                <Terminal size={14} />
              </div>
              <div className="font-mono text-lg md:text-xl font-bold text-white bg-white/5 border border-white/15 px-3 py-2 my-1 truncate">
                &gt; &quot;{shortestCommit}&quot;
              </div>
              <span className="text-xs font-mono text-gray-400">
                Avg message length: <span className="text-white font-bold">{avgLength} chars</span>
              </span>
            </div>
          </div>

          {/* Commit Sins Breakdown */}
          <div className="space-y-3 mb-6">
            <div className="font-mono text-xs uppercase tracking-widest text-gray-400">
              Top Commit Message Sins
            </div>
            {sins.slice(0, 4).map((sin, index) => {
              const widthPct = Math.max(8, Math.round((sin.count / maxSin) * 100));
              return (
                <div key={sin.label} className="w-full">
                  <div className="flex justify-between font-mono text-xs md:text-sm mb-1">
                    <span className="uppercase font-bold text-white">{sin.label}</span>
                    <span className="text-gray-300">{sin.count}x</span>
                  </div>
                  <div className="h-4 w-full bg-white/10 border border-white/20 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${widthPct}%` }}
                      transition={{ duration: 0.9, delay: index * 0.1, ease: 'easeOut' }}
                      className="h-full"
                      style={{ backgroundColor: sin.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Roast Quote */}
          <div className="bg-black border-l-4 border-accent-cyan p-4">
            <p className="font-mono text-sm md:text-base text-gray-200 italic leading-relaxed">
              &quot;{roast}&quot;
            </p>
          </div>
        </Sticker>
      </motion.div>
    </div>
  );
};
