import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Ghost, HardDrive, Star } from 'lucide-react';
import { SlideProps } from '../../types';
import { Sticker } from '../ui/Sticker';
import CountUp from '../CountUp';

export const RepoHoarderSlide: React.FC<SlideProps> = ({ data }) => {
  const heaviestMb = (data.heaviestRepoSizeKb / 1024).toFixed(1);
  const graveyardRatio = data.totalRepos > 0
    ? Math.round((data.abandonedRepos / data.totalRepos) * 100)
    : 0;

  const getHoarderRoast = () => {
    if (data.totalStars >= 100) {
      return `Okay, ${data.totalStars} stars is actually respectable. Still doesn't excuse those ${data.abandonedRepos} ghost repos.`;
    }
    if (data.abandonedRepos >= 15) {
      return `${data.abandonedRepos} repos collecting digital dust while you run 'npx create-next-app' on another weekend idea.`;
    }
    if (data.heaviestRepoSizeKb > 50000) {
      return `${data.heaviestRepo} weighs ${heaviestMb} MB. Did you commit node_modules again?`;
    }
    if (data.totalRepos <= 3) {
      return "Minimalist or commitment-phobic? Your repo list fits on a sticky note.";
    }
    return "You start projects with startup energy and abandon them with intern energy.";
  };

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden bg-mixtape-black text-white p-6">
      {/* Glow Backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,46,147,0.22),transparent_45%),radial-gradient(circle_at_25%_80%,rgba(163,255,18,0.16),transparent_45%)] pointer-events-none" />

      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', bounce: 0.35 }}
        className="relative z-10 w-full max-w-2xl"
      >
        <div className="text-center mb-5">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-accent-cyan bg-white/5 border border-accent-cyan/40 px-3 py-1 mb-2">
            Repository Audit // 2026
          </span>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
            Repo <span className="text-accent-magenta">Graveyard</span>
          </h2>
        </div>

        <Sticker className="bg-mixtape-surface border-4 border-white shadow-[10px_10px_0px_0px_#FF2E93] p-6 md:p-8">
          {/* 3-Column KPI Strip */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-black border-2 border-white/20 p-3 md:p-4 text-center">
              <FolderGit2 className="w-5 h-5 mx-auto mb-1 text-accent-cyan" />
              <div className="text-3xl md:text-4xl font-black text-white">
                <CountUp from={0} to={data.totalRepos} duration={1.2} />
              </div>
              <div className="font-mono text-[10px] md:text-xs uppercase text-gray-400 mt-1">
                Total Repos
              </div>
            </div>

            <div className="bg-black border-2 border-white/20 p-3 md:p-4 text-center">
              <Star className="w-5 h-5 mx-auto mb-1 text-accent-lime" />
              <div className="text-3xl md:text-4xl font-black text-accent-lime">
                <CountUp from={0} to={data.totalStars} duration={1.4} />
              </div>
              <div className="font-mono text-[10px] md:text-xs uppercase text-gray-400 mt-1">
                Stars Earned
              </div>
            </div>

            <div className="bg-black border-2 border-white/20 p-3 md:p-4 text-center">
              <Ghost className="w-5 h-5 mx-auto mb-1 text-accent-magenta" />
              <div className="text-3xl md:text-4xl font-black text-accent-magenta">
                <CountUp from={0} to={data.abandonedRepos} duration={1.3} />
              </div>
              <div className="font-mono text-[10px] md:text-xs uppercase text-gray-400 mt-1">
                Ghost Repos
              </div>
            </div>
          </div>

          {/* Crown Jewel + Heaviest Repo */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-black/80 border-2 border-accent-lime p-4">
              <div className="font-mono text-xs uppercase text-accent-lime mb-1 flex items-center gap-1.5">
                <Star size={14} /> Crown Jewel
              </div>
              <div className="font-black text-xl text-white truncate">
                {data.topStarredRepo.name}
              </div>
              <div className="font-mono text-xs text-gray-400 mt-1">
                {data.topStarredRepo.stars} stars
                {data.topStarredRepo.language ? ` • ${data.topStarredRepo.language}` : ''}
              </div>
            </div>

            <div className="bg-black/80 border-2 border-accent-cyan p-4">
              <div className="font-mono text-xs uppercase text-accent-cyan mb-1 flex items-center gap-1.5">
                <HardDrive size={14} /> Heaviest Repo
              </div>
              <div className="font-black text-xl text-white truncate">
                {data.heaviestRepo}
              </div>
              <div className="font-mono text-xs text-gray-400 mt-1">
                {heaviestMb} MB • {graveyardRatio}% graveyard rate
              </div>
            </div>
          </div>

          {/* Roast */}
          <div className="bg-white text-black p-4 border-2 border-black font-mono text-sm md:text-base font-bold text-center">
            &quot;{getHoarderRoast()}&quot;
          </div>
        </Sticker>
      </motion.div>
    </div>
  );
};
