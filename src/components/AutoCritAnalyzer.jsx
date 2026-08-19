import React, { useState, useMemo } from 'react';
import { FileText, BarChart2, CheckCircle } from 'lucide-react';

export default function AutoCritAnalyzer({ text, onChangeText, onNextStep }) {
  const metrics = useMemo(() => {
    const rawText = text || '';
    const words = rawText.trim().split(/\s+/).filter(Boolean);
    const wordCount = words.length;

    const sentences = rawText.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const sentenceCount = sentences.length || 1;
    const avgSentenceLength = (wordCount / sentenceCount).toFixed(1);

    const dialogueMatches = rawText.match(/"([^"]+)"|“([^”]+)”/g) || [];
    const dialogueWordCount = dialogueMatches.reduce((acc, match) => acc + match.split(/\s+/).length, 0);
    const dialogueRatio = wordCount ? Math.round((dialogueWordCount / wordCount) * 100) : 0;

    const overusedList = ['suddenly', 'really', 'just', 'felt', 'began', 'stood', 'looked', 'very', 'seemed', 'turned'];
    const overusedCounts = {};
    overusedList.forEach(w => {
      const reg = new RegExp(`\\b${w}\\b`, 'gi');
      const matches = rawText.match(reg);
      if (matches) {
        overusedCounts[w] = matches.length;
      }
    });

    const passiveReg = /\b(was|were|been|being|is|are)\s+(\w+ed|\w+en)\b/gi;
    const passiveMatches = rawText.match(passiveReg) || [];

    const sentenceLengths = sentences.slice(0, 15).map(s => s.trim().split(/\s+/).length);

    const readabilityGrade = sentenceCount > 0 && wordCount > 0
      ? (0.39 * (wordCount / sentenceCount) + 11.8 * 1.4).toFixed(1)
      : '7.5';

    return {
      wordCount,
      sentenceCount,
      avgSentenceLength,
      dialogueRatio,
      overusedCounts,
      passiveCount: passiveMatches.length,
      sentenceLengths,
      readabilityGrade
    };
  }, [text]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Manuscript Editor */}
        <div className="lg:col-span-8 space-y-4">
          <div className="glass-panel p-4 flex items-center justify-between border-purple-500/20">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-white text-sm">Chapter 1 Manuscript Editor</h3>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono">Word Count: <strong className="text-purple-300">{metrics.wordCount}</strong></span>
              <span className="text-xs text-slate-400 font-mono">Sentences: <strong className="text-cyan-300">{metrics.sentenceCount}</strong></span>
            </div>
          </div>

          <div className="glass-panel p-4 relative">
            <textarea
              value={text}
              onChange={(e) => onChangeText(e.target.value)}
              rows={18}
              className="w-full bg-slate-950/70 text-slate-100 p-4 rounded-xl border border-white/10 font-sans text-sm leading-relaxed focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 font-normal shadow-inner"
              placeholder="Type or paste your story draft here to see real-time AutoCrit pacing, overused words, and dialogue metrics..."
            />
          </div>
        </div>

        {/* Right: AutoCrit Critique & Metrics Dashboard */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-panel p-5 space-y-4 border-cyan-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
                <BarChart2 className="w-4 h-4 text-cyan-400" />
                <span>AutoCrit Manuscript Analysis</span>
              </div>
              <span className="badge badge-purple font-mono">Live</span>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
                <span className="text-[11px] text-slate-400 block">Avg Sentence Length</span>
                <span className="text-lg font-bold text-purple-300 font-mono">{metrics.avgSentenceLength} <xs className="text-xs font-normal text-slate-400">words</xs></span>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
                <span className="text-[11px] text-slate-400 block">Dialogue Ratio</span>
                <span className="text-lg font-bold text-cyan-300 font-mono">{metrics.dialogueRatio}%</span>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
                <span className="text-[11px] text-slate-400 block">Passive Voice Instances</span>
                <span className={`text-lg font-bold font-mono ${metrics.passiveCount > 3 ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {metrics.passiveCount}
                </span>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
                <span className="text-[11px] text-slate-400 block">Readability Level</span>
                <span className="text-lg font-bold text-emerald-300 font-mono">Grade {metrics.readabilityGrade}</span>
              </div>
            </div>

            {/* Overused Words Counter */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <span className="text-xs font-semibold text-slate-300 block">Overused Words Detector</span>
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(metrics.overusedCounts).length > 0 ? (
                  Object.entries(metrics.overusedCounts).map(([word, count]) => (
                    <span key={word} className="badge badge-amber text-xs font-mono">
                      "{word}" ({count})
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-emerald-400 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> No overused filler words detected!
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prominent Next Step Action Card */}
      <div className="glass-panel p-5 bg-gradient-to-r from-purple-950/40 via-slate-900/60 to-indigo-950/40 border-purple-500/40 flex items-center justify-between shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <CheckCircle className="w-4 h-4" /> Layer 6 Manuscript Drafted & Analyzed
          </div>
          <p className="text-sm font-semibold text-white">Ready to view your full story matrix in Google Sheets?</p>
        </div>

        {onNextStep && (
          <button
            onClick={onNextStep}
            className="glass-button glass-button-primary text-sm px-5 py-2.5 shadow-lg shadow-purple-600/50 font-bold"
          >
            Next Step: Layer 7 Google Sheets Matrix →
          </button>
        )}
      </div>
    </div>
  );
}
