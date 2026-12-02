import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlideProps } from '../../types';
import { Sticker } from '../ui/Sticker';
import CountUp from '../CountUp';
import LetterGlitch from '../LetterGlitch';

const INSULTS = [
  {
    min: 0,
    max: 20,
    messages: [
      "You opened your IDE once in 2026 and immediately closed it like it owed you money.",
      "Your GitHub is so quiet in 2026 it qualifies for carbon dating.",
      "Your laptop filed a missing persons report on you."
    ]
  },
  {
    min: 20,
    max: 50,
    messages: [
      "You prompted more 'build me a SaaS' than actual production code.",
      "Congratulations, an intern with autocomplete out-shipped your entire year.",
      "Your entire 2026 output could be replaced by a single weekend hackathon."
    ]
  },
  {
    min: 50,
    max: 100,
    messages: [
      "You're not a developer, you're a professional browser-tab hoarder.",
      "Half your hours were spent arguing with an AI coding agent over one CSS div.",
      "You spent more time tweaking your terminal theme than shipping features."
    ]
  },
  {
    min: 100,
    max: 150,
    messages: [
      "You're the reason seniors drink espresso at 10 a.m.",
      "Your pull requests come with a mandatory trigger warning.",
      "You're not refactoring, you're just relocating technical debt at 0.3x speed."
    ]
  },
  {
    min: 150,
    max: 200,
    messages: [
      "Your code smells like week-old ramen and unresolved TODO comments.",
      "You personally turned a two-day sprint into a documentary series.",
      "The CI pipeline sees your branch name and immediately starts sweating."
    ]
  },
  {
    min: 200,
    max: 250,
    messages: [
      "You could have written a 50,000-word novel, but instead you wrote 50,000 lines of spaghetti code.",
      "You could have mastered a new language, yet you still Google how to undo a git rebase.",
      "You could have learned to solve a Rubik's cube in 15 seconds, yet you still fight flexbox."
    ]
  },
  {
    min: 250,
    max: 300,
    messages: [
      "You could have built a tiny house from scratch, yet your Docker container still won't boot cleanly.",
      "You could have re-watched three entire shows, but you spent that time staring at Vercel build logs.",
      "You could have backpacked across continents, yet you're still untangling a merge conflict from March."
    ]
  },
  {
    min: 300,
    max: Infinity,
    messages: [
      "You could have learned to fly a plane, but instead you birthed a repo nobody dares to maintain.",
      "You could have renovated an entire kitchen, yet your backend still leaks memory like a broken pipe.",
      "You could have become a chess master, yet you still get checkmated by a missing environment variable."
    ]
  }
];

export const IntroSlide: React.FC<SlideProps> = ({ data }) => {
  const insult = useMemo(() => {
    const category = INSULTS.find(
      (range) => data.totalHours >= range.min && data.totalHours < range.max
    ) || INSULTS[INSULTS.length - 1];

    const seed = data.username.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) + data.totalHours;
    return category.messages[seed % category.messages.length];
  }, [data.totalHours, data.username]);

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden bg-mixtape-black text-white p-6">
      {/* 2026 Cyber-Acid Glow Background */}
      <div className="absolute inset-0 opacity-45 bg-linear-to-br from-accent-violet/30 via-accent-magenta/20 to-accent-cyan/25 blur-3xl animate-pulse" />

      <div className="absolute inset-0 z-0 opacity-45">
        <LetterGlitch
          glitchSpeed={50}
          centerVignette={true}
          outerVignette={false}
          smooth={true}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
        {/* Avatar */}
        <motion.div
          className="relative mb-6"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
        >
          <img
            src={data.avatarUrl}
            alt={`${data.username} avatar`}
            className="w-36 h-36 md:w-40 md:h-40 rounded-full border-4 border-white shadow-[0_0_35px_rgba(0,240,255,0.45)]"
          />
          <div className="absolute -top-4 -right-5 bg-accent-lime text-black font-black px-4 py-1.5 text-lg rotate-12 border-4 border-black shadow-[4px_4px_0px_0px_#FF2E93]">
            {data.year}
          </div>
        </motion.div>

        {/* Title */}
        <div className="relative text-center">
          <h1 className="text-7xl md:text-[9.5rem] font-black uppercase tracking-tighter leading-[0.82] mix-blend-difference animate-glitch text-transparent bg-clip-text bg-linear-to-b from-white via-accent-cyan to-accent-lime">
            The<br />Roast
          </h1>
          <h1 className="absolute top-0 left-0 right-0 text-7xl md:text-[9.5rem] font-black uppercase tracking-tighter leading-[0.82] text-accent-magenta opacity-50 blur-sm animate-shake z-[-1]">
            The<br />Roast
          </h1>
        </div>

        {/* Card */}
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45, type: "spring" }}
          className="w-full max-w-xl mt-10"
        >
          <Sticker className="rotate-1 shadow-[8px_8px_0px_0px_#A3FF12] border-2 border-white bg-mixtape-surface">
            <p className="font-mono text-lg md:text-2xl leading-relaxed text-center">
              You burned
              <span className="text-black font-black mx-2 inline-block transform -skew-x-12 bg-accent-lime px-2.5">
                <CountUp
                  from={0}
                  to={data.totalHours}
                  separator=","
                  direction="up"
                  duration={1}
                  className="text-black"
                />
              </span>
              hours across <span className="text-accent-cyan font-bold">{data.totalCommits.toLocaleString()}</span> commits in {data.year}.
              <br /><br />
              <span className="text-gray-300 text-base md:text-lg italic">&quot;{insult}&quot;</span>
            </p>
          </Sticker>
        </motion.div>
      </div>
    </div>
  );
};
