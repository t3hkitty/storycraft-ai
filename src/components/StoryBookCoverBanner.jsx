import React, { useState } from 'react';
import { BookOpen, Sparkles, RefreshCw, Palette, Image, Award } from 'lucide-react';

export default function StoryBookCoverBanner({ storyTitle, seedIdea, genre, framework }) {
  const title = storyTitle || 'The Obsidian Pickle Crisis';
  const seed = seedIdea || 'Cindy likes pickles and wants to marry them';
  const activeGenre = genre || 'Absurdist Satire + Cyberpunk';

  const [coverStyle, setCoverStyle] = useState('Cyberpunk Neon / Glassmorphic');
  const [isGeneratingCover, setIsGeneratingCover] = useState(false);

  const coverStylesList = [
    'Cyberpunk Neon / Glassmorphic',
    'Vintage Pulp Sci-Fi Illustration',
    'Absurdist Surrealist Oil Painting',
    'Anime Visual Novel Art Style',
    'Minimalist Graphic Design'
  ];

  const handleRerollCover = () => {
    setIsGeneratingCover(true);
    setTimeout(() => {
      const nextIdx = (coverStylesList.indexOf(coverStyle) + 1) % coverStylesList.length;
      setCoverStyle(coverStylesList[nextIdx]);
      setIsGeneratingCover(false);
    }, 600);
  };

  return (
    <div className="glass-panel p-6 border-purple-500/30 bg-gradient-to-r from-purple-950/50 via-slate-900/90 to-cyan-950/50 shadow-2xl relative overflow-hidden rounded-2xl">
      {/* Subtle Background Glow Accent */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
        {/* Visual Pre-Generated Book Cover Card */}
        <div className="w-44 h-60 rounded-xl bg-gradient-to-tr from-purple-900 via-indigo-950 to-cyan-950 p-4 border-2 border-purple-400/40 shadow-2xl shrink-0 flex flex-col justify-between relative group hover:scale-105 transition-all duration-300">
          {/* Cover Title */}
          <div>
            <span className="text-[9px] font-mono uppercase tracking-widest text-cyan-300 block font-extrabold">A NOVEL BY LORI K.</span>
            <h3 className="text-sm font-extrabold text-white leading-snug mt-1 font-display">{title}</h3>
          </div>

          {/* Book Cover Visual Illustration Concept */}
          <div className="my-auto text-center space-y-2 p-2 rounded-lg bg-slate-950/60 border border-purple-400/20">
            <div className="w-10 h-10 mx-auto rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center font-extrabold text-lg shadow-lg">
              🥒
            </div>
            <p className="text-[9px] text-purple-200 font-mono italic leading-tight">
              "{coverStyle}"
            </p>
          </div>

          {/* Cover Footer */}
          <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 border-t border-white/10 pt-1">
            <span>{framework?.substring(0, 15)}...</span>
            <Award className="w-3 h-3 text-amber-400" />
          </div>
        </div>

        {/* Story Metadata & Cover Controls */}
        <div className="flex-1 space-y-3 text-left">
          <div className="flex items-center gap-2">
            <span className="badge badge-purple text-xs font-mono">{activeGenre}</span>
            <span className="badge badge-cyan text-xs font-mono">{framework}</span>
          </div>

          <h2 className="text-2xl font-black tracking-tight text-white font-display">{title}</h2>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-white/10 space-y-1">
            <span className="text-[10px] text-purple-300 font-bold uppercase tracking-wider block">
              Grounded Story Seed Premise:
            </span>
            <p className="text-xs text-slate-200 italic">
              "{seed}"
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleRerollCover}
              disabled={isGeneratingCover}
              className="glass-button glass-button-primary text-xs font-bold py-2 px-3 flex items-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingCover ? 'animate-spin' : ''}`} />
              Re-Generate Book Cover Concept ({coverStyle})
            </button>

            <span className="text-[11px] text-slate-400 font-mono hidden md:inline">
              Style: <strong className="text-purple-300">{coverStyle}</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
