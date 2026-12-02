'use client'

import React, { useState } from 'react';
import { SlideDeck } from './components/SlideDeck';
import { fetchGitHubData } from './services/github';
import { GitHubStats } from './types';
import { Github, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSession } from 'next-auth/react';
import LoginButton from './components/LoginButton';
import LiquidEther from './components/LiquidEther';

function App() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<GitHubStats | null>(null);
  const { data: session } = useSession();

  // Auto-fill username if logged in
  React.useEffect(() => {
    if (session?.user?.username) {
      setUsername(session.user.username);
    }
  }, [session]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;

    setLoading(true);
    const token = session?.accessToken;
    const stats = await fetchGitHubData(trimmed, token);
    setData(stats);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="h-screen w-full bg-mixtape-black flex flex-col items-center justify-center text-white relative overflow-hidden p-6">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.06)_1px,transparent_1px)] bg-size-[36px_36px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(163,255,18,0.14),transparent_55%)] pointer-events-none" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="relative z-10"
        >
          <Loader2 size={64} className="text-accent-lime" />
        </motion.div>
        <p className="mt-8 font-mono text-xl animate-pulse text-center relative z-10">
          Auditing your 2026 commit history...<br />
          <span className="text-sm text-accent-cyan">Measuring vibe-coding ratio &amp; repo graveyard size</span>
        </p>
      </div>
    );
  }

  if (data) {
    return <SlideDeck data={data} onReset={() => setData(null)} />;
  }

  return (
    <div className="min-h-screen w-full bg-mixtape-black flex flex-col items-center justify-center text-white p-4 relative overflow-hidden font-sans">
      {/* 2026 Cyber-Acid Fluid Background */}
      <div className="absolute inset-0">
        <LiquidEther
          colors={['#A3FF12', '#00F0FF', '#FF2E93']}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      <div className="relative z-10 max-w-2xl w-full flex flex-col items-center py-8">
        {/* 2026 Hero Sticker */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="mb-7 border-4 border-white p-6 md:p-8 shadow-[10px_10px_0px_0px_#A3FF12] bg-mixtape-surface/95 backdrop-blur-sm transform -rotate-2 relative"
        >
          <div className="absolute -top-4 -right-4 bg-accent-magenta text-black font-mono font-black text-xs px-3 py-1 border-2 border-black uppercase tracking-widest rotate-3">
            Vol. 26
          </div>
          <div className="flex items-center justify-between mb-4">
            <Github size={44} className="text-white" />
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-cyan border border-accent-cyan/40 bg-accent-cyan/10 px-2.5 py-1">
              <Sparkles size={12} /> NEW 2026 ROAST
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-2">
            GitWrapped<br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-accent-lime via-accent-cyan to-accent-magenta">
              2026
            </span>
          </h1>
          <p className="font-mono text-base md:text-lg text-gray-300">
            The Roast Edition • 10 Slides + PNG Trading Card
          </p>
        </motion.div>

        {/* Feature Highlights */}
        <div className="flex flex-wrap justify-center gap-2 mb-7 font-mono text-[11px] uppercase">
          <span className="px-3 py-1 bg-black/75 border border-white/20 text-accent-lime">Commit Therapy</span>
          <span className="px-3 py-1 bg-black/75 border border-white/20 text-accent-cyan">Vibe-Coder Score</span>
          <span className="px-3 py-1 bg-black/75 border border-white/20 text-accent-magenta">Repo Graveyard</span>
          <span className="px-3 py-1 bg-black/75 border border-white/20 text-white">Save PNG Card</span>
        </div>

        <div className="w-full flex justify-center mb-6">
          <LoginButton />
        </div>

        <div className="w-full flex items-center justify-center gap-4 mb-6">
          <div className="h-px bg-white/20 w-1/4"></div>
          <span className="font-mono text-zinc-400 text-xs">OR PUBLIC SEARCH</span>
          <div className="h-px bg-white/20 w-1/4"></div>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-4 relative">
          <div className="relative group">
            <input
              type="text"
              placeholder="GitHub Username (e.g. Zyaxxy)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-black/90 border-2 border-white p-4 font-mono text-lg md:text-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-lime transition-colors"
            />
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent-cyan/40 pointer-events-none top-1 left-1 -z-10 transition-all"></div>
          </div>

          <button
            type="submit"
            disabled={!username.trim()}
            className="bg-accent-lime text-black font-black text-xl p-4 border-2 border-black shadow-[6px_6px_0px_0px_#FFFFFF] hover:bg-accent-cyan hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            ROAST MY 2026 <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="mt-7 text-xs font-mono text-gray-400 max-w-sm text-center bg-black/50 px-3 py-2 backdrop-blur-xs">
          *Not affiliated with GitHub or Spotify. We just want to judge your 2026 commit history.
          <br />Uses public GitHub API (or OAuth for private stats).
        </p>
      </div>
    </div>
  );
}

export default App;
