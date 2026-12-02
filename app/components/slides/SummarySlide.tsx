import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Check, Download, Github, RefreshCw, Share2 } from 'lucide-react';
import { SlideProps } from '../../types';

const RANK_COLORS: Record<string, string> = {
  'S+': '#A3FF12',
  'S': '#00F0FF',
  'A': '#1DB954',
  'B': '#8B5CF6',
  'C': '#FFB5B5',
  'D': '#FF2E93',
  'F': '#EE3124',
};

export const SummarySlide: React.FC<SlideProps> = ({ data, onReset }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-120, 120], [10, -10]);
  const rotateY = useTransform(x, [-120, 120], [-10, 10]);

  const rankColor = RANK_COLORS[data.developerRank] || '#FFFFFF';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set(e.clientX - centerX);
      y.set(e.clientY - centerY);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareText = `My GitWrapped ${data.year} Roast: Rank ${data.developerRank} (${data.archetype.name}) — ${data.totalHours} hrs, ${data.totalCommits} commits, ${data.commitVibe.vibeCoderScore}% Vibe Coder, top lang: ${data.topLanguages[0]?.name || 'Code'}.`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: `GitWrapped ${data.year} — @${data.username}`,
          text: shareText,
          url: window.location.href,
        });
        return;
      }
      await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // User cancelled share dialog or clipboard blocked
    }
  };

  const handleDownloadCard = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Background
      const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1350);
      bgGrad.addColorStop(0, '#07070B');
      bgGrad.addColorStop(0.5, '#11111C');
      bgGrad.addColorStop(1, '#050507');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1080, 1350);

      // Accent Glow Orbs
      const orb1 = ctx.createRadialGradient(180, 180, 20, 180, 180, 420);
      orb1.addColorStop(0, 'rgba(163, 255, 18, 0.25)');
      orb1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, 1080, 1350);

      const orb2 = ctx.createRadialGradient(900, 1100, 20, 900, 1100, 480);
      orb2.addColorStop(0, 'rgba(255, 46, 147, 0.28)');
      orb2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = orb2;
      ctx.fillRect(0, 0, 1080, 1350);

      // Outer Neo-Brutalist Card Frame
      ctx.fillStyle = '#00F0FF';
      ctx.fillRect(88, 98, 920, 1160);
      ctx.fillStyle = '#0C0C12';
      ctx.fillRect(72, 82, 920, 1160);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 8;
      ctx.strokeRect(72, 82, 920, 1160);

      // Top Header Banner
      ctx.fillStyle = '#191926';
      ctx.fillRect(76, 86, 912, 74);
      ctx.fillStyle = '#A3FF12';
      ctx.font = 'bold 28px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`GITWRAPPED ${data.year}  •  LIMITED EDITION`, 532, 133);

      // Avatar (attempt CORS load, fallback to initials badge)
      const drawInitials = () => {
        ctx.fillStyle = '#1E1E2E';
        ctx.fillRect(126, 206, 170, 170);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.strokeRect(126, 206, 170, 170);
        ctx.fillStyle = '#00F0FF';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(data.username.slice(0, 2).toUpperCase(), 211, 315);
      };

      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject();
          img.src = data.avatarUrl;
        });
        ctx.drawImage(img, 126, 206, 170, 170);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.strokeRect(126, 206, 170, 170);
      } catch {
        drawInitials();
      }

      // Username + Rank Title
      ctx.textAlign = 'right';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 58px sans-serif';
      ctx.fillText(`@${data.username}`.slice(0, 16), 938, 278);

      ctx.fillStyle = '#FF2E93';
      ctx.fillRect(580, 304, 358, 46);
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 24px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(data.rankTitle.toUpperCase().slice(0, 24), 759, 336);

      // Divider
      ctx.strokeStyle = '#2E2E40';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(126, 424);
      ctx.lineTo(938, 424);
      ctx.stroke();

      // Stats Rows
      const rows: [string, string, string][] = [
        ['TOTAL HOURS', `${data.totalHours.toLocaleString()} HRS`, '#A3FF12'],
        ['EST. COMMITS', `${data.totalCommits.toLocaleString()}`, '#00F0FF'],
        ['TOP LANGUAGE', data.topLanguages[0]?.name || 'Plain Text', '#FFFFFF'],
        ['VIBE CODER INDEX', `${data.commitVibe.vibeCoderScore}%`, '#8B5CF6'],
        ['TOTAL STARS', `${data.totalStars.toLocaleString()} ★`, '#A3FF12'],
        ['FORCE PUSHES', `${data.forcePushes}`, '#FF2E93'],
      ];

      rows.forEach(([label, value, color], idx) => {
        const yPos = 492 + idx * 72;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#9CA3AF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText(label, 126, yPos);

        ctx.textAlign = 'right';
        ctx.fillStyle = color;
        ctx.font = '900 32px monospace';
        ctx.fillText(value, 938, yPos);
      });

      // Archetype Box + Rank Badge
      ctx.fillStyle = '#151521';
      ctx.fillRect(126, 916, 812, 210);
      ctx.strokeStyle = rankColor;
      ctx.lineWidth = 4;
      ctx.strokeRect(126, 916, 812, 210);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#9CA3AF';
      ctx.font = 'bold 22px monospace';
      ctx.fillText('2026 DEVELOPER ARCHETYPE', 158, 962);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 42px sans-serif';
      ctx.fillText(data.archetype.name.toUpperCase(), 158, 1020);

      ctx.fillStyle = '#D1D5DB';
      ctx.font = 'italic 24px monospace';
      ctx.fillText(`"${data.archetype.quote}"`.slice(0, 46), 158, 1076);

      // Rank Stamp
      ctx.fillStyle = rankColor;
      ctx.font = '900 112px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(data.developerRank, 908, 1062);

      // Footer ID bar
      ctx.fillStyle = '#191926';
      ctx.fillRect(76, 1168, 912, 70);
      ctx.fillStyle = '#9CA3AF';
      ctx.font = '22px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`ID: ${data.cardId}`, 110, 1211);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#00F0FF';
      ctx.fillText('GITHUB WRAPPED 2026', 954, 1211);

      const link = document.createElement('a');
      link.download = `gitwrapped-2026-${data.username}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="flex flex-col items-center justify-center h-full relative z-10 p-4 bg-mixtape-black overflow-hidden perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Dynamic 2026 Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,240,255,0.16),transparent_45%),radial-gradient(circle_at_70%_80%,rgba(255,46,147,0.18),transparent_45%)] pointer-events-none" />

      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full max-w-sm bg-black border-4 border-white shadow-[10px_10px_0px_0px_#00F0FF] relative group"
      >
        {/* Holo Foil Overlay */}
        <div className="absolute inset-0 z-20 opacity-25 mix-blend-overlay bg-linear-to-br from-accent-lime via-accent-cyan to-accent-magenta animate-holo pointer-events-none" />

        {/* Top Label */}
        <div className="bg-zinc-900 text-accent-lime font-mono text-center text-xs py-1.5 uppercase tracking-widest border-b border-white/20 font-bold">
          GitWrapped {data.year} • Limited Edition
        </div>

        <div className="p-5 relative z-10 bg-black/90">
          <div className="flex justify-between items-start gap-3 mb-5">
            <div className="w-20 h-20 border-2 border-white overflow-hidden relative shadow-[0_0_15px_rgba(0,240,255,0.35)] shrink-0">
              <img src={data.avatarUrl} className="w-full h-full object-cover contrast-115" alt={`${data.username} avatar`} />
              <div className="absolute inset-0 bg-accent-cyan opacity-15 mix-blend-overlay" />
            </div>
            <div className="text-right min-w-0">
              <div className="text-2xl md:text-3xl font-black text-white italic tracking-tighter truncate">
                @{data.username}
              </div>
              <div className="inline-block bg-accent-magenta text-black font-bold px-2 py-0.5 text-[11px] uppercase transform rotate-1 mt-1">
                {data.rankTitle}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 mb-5 font-mono text-xs md:text-sm border-t border-b border-white/15 py-4">
            <div className="text-gray-400">Total Hours</div>
            <div className="text-right font-bold text-accent-lime">{data.totalHours.toLocaleString()}</div>

            <div className="text-gray-400">Est. Commits</div>
            <div className="text-right font-bold text-accent-cyan">{data.totalCommits.toLocaleString()}</div>

            <div className="text-gray-400">Top Language</div>
            <div className="text-right font-bold text-white truncate">{data.topLanguages[0]?.name}</div>

            <div className="text-gray-400">Vibe Score</div>
            <div className="text-right font-bold text-accent-violet">{data.commitVibe.vibeCoderScore}%</div>

            <div className="text-gray-400">F-Pushes / Stars</div>
            <div className="text-right font-bold text-accent-magenta">
              {data.forcePushes} / {data.totalStars}★
            </div>

            <div className="text-gray-400 self-center">2026 Rank</div>
            <div className="text-right font-black text-3xl leading-none" style={{ color: rankColor }}>
              {data.developerRank}
            </div>
          </div>

          <div className="text-center">
            <div className="text-[11px] font-mono text-gray-500 mb-1 uppercase">Special Ability</div>
            <div className="font-bold text-white uppercase italic tracking-wider">
              &quot;{data.archetype.name}&quot;
            </div>
            <div className="text-xs text-gray-400 mt-1">&quot;{data.archetype.quote}&quot;</div>
          </div>
        </div>

        {/* Bottom ID Bar */}
        <div className="bg-zinc-900 h-8 flex items-center justify-between px-4 font-mono text-[10px] text-gray-400 uppercase border-t border-white/15">
          <span>ID: {data.cardId}</span>
          <Github size={14} className="text-accent-cyan" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-6 flex flex-wrap justify-center gap-3 z-50 pointer-events-auto"
      >
        <button
          onClick={handleDownloadCard}
          disabled={downloading}
          className="inline-flex items-center gap-2 bg-accent-lime text-black font-black py-3 px-5 text-sm uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#FFFFFF] hover:bg-white transition-colors cursor-pointer disabled:opacity-60"
        >
          <Download size={16} />
          {downloading ? 'Saving...' : 'Save PNG'}
        </button>

        <button
          onClick={handleShare}
          className="inline-flex items-center gap-2 bg-black border-2 border-accent-cyan text-accent-cyan font-black py-3 px-5 text-sm uppercase tracking-wider hover:bg-accent-cyan hover:text-black transition-colors cursor-pointer"
        >
          {copied ? <Check size={16} /> : <Share2 size={16} />}
          {copied ? 'Copied!' : 'Share'}
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            if (onReset) onReset();
            else window.location.reload();
          }}
          className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white font-black py-3 px-5 text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-colors cursor-pointer"
        >
          <RefreshCw size={16} />
          New Roast
        </button>
      </motion.div>
    </div>
  );
};
