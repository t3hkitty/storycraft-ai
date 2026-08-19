import React, { useState } from 'react';
import { Sparkles, HardDrive, ArrowRight, ArrowLeft, Archive } from 'lucide-react';
import MarkdownZipBackupModal from './MarkdownZipBackupModal';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  framework, 
  genre,
  onOpenDriveModal, 
  wordCount,
  unlockedLayer,
  completionPct,
  currentLayerNum,
  totalLayers,
  currentLayerName,
  onNextLayer,
  onPrevLayer,
  seedIdea,
  storyTitle,
  manuscriptText
}) {
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);

  return (
    <header className="glass-panel rounded-none border-x-0 border-t-0 sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-white/10 px-4 py-3">
      <div className="max-w-7xl mx-auto space-y-3">
        {/* Top Header Row */}
        <div className="flex items-center justify-between gap-4">
          {/* Brand & Project Info */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-900/40">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold tracking-tight text-white font-display">StoryCraft AI</h1>
                <span className="badge badge-cyan text-[10px] font-mono">{genre || 'Absurdist / Satire'}</span>
                <span className="badge badge-purple text-[10px] font-mono">{framework}</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono flex items-center gap-2">
                <span>Manuscript: <strong className="text-slate-200">{storyTitle || 'The Obsidian Pulse'}</strong></span>
                <span>•</span>
                <span className="text-purple-300 font-semibold">{wordCount} words</span>
              </p>
            </div>
          </div>

          {/* Backup & Progress Badges */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsBackupModalOpen(true)}
              className="glass-button text-xs hover:border-purple-400 py-2 px-3"
            >
              <Archive className="w-3.5 h-3.5 text-purple-400" />
              <span className="hidden md:inline font-mono">Backup / Restore (.MD)</span>
            </button>

            <button
              onClick={onOpenDriveModal}
              className="glass-button text-xs hover:border-purple-400 py-2 px-3"
            >
              <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline font-mono">Google Docs Synced</span>
            </button>
          </div>
        </div>

        {/* Numerical % Complete Visual Status Bar */}
        <div className="bg-slate-900/90 p-2.5 rounded-xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-1.5">
              <button
                onClick={onPrevLayer}
                disabled={currentLayerNum <= 1}
                className="glass-button text-xs py-1 px-2.5 disabled:opacity-30 disabled:pointer-events-none"
              >
                <ArrowLeft className="w-3 h-3" /> Back
              </button>
              <button
                onClick={onNextLayer}
                disabled={currentLayerNum >= totalLayers}
                className="glass-button glass-button-primary text-xs py-1 px-2.5 disabled:opacity-30 disabled:pointer-events-none"
              >
                Next Step <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <span className="text-xs font-semibold text-purple-200">
              Current Stage: <strong className="text-white">{currentLayerName}</strong>
            </span>
          </div>

          {/* Progress Bar Track */}
          <div className="flex items-center gap-3 w-full md:w-1/2">
            <div className="flex-1 bg-slate-950/80 rounded-full h-3 border border-white/10 overflow-hidden relative">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-purple-600 via-cyan-400 to-emerald-400 transition-all duration-500 shadow-lg shadow-purple-500/50"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400 w-12 text-right">
              {completionPct}%
            </span>
          </div>
        </div>
      </div>

      {/* Backup & Restore Modal */}
      <MarkdownZipBackupModal
        isOpen={isBackupModalOpen}
        onClose={() => setIsBackupModalOpen(false)}
        storyTitle={storyTitle}
        seedIdea={seedIdea}
        framework={framework}
        manuscriptText={manuscriptText}
      />
    </header>
  );
}
