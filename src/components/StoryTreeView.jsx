import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Folder, FileText, Sparkles, Globe, User, HelpCircle, CheckSquare, LayoutGrid, BookOpen, Layers, CheckCircle2, Lock, Unlock } from 'lucide-react';

export default function StoryTreeView({ 
  seedIdea, 
  genre, 
  framework, 
  eras, 
  characters, 
  socraticAnswers, 
  activeTab, 
  setActiveTab,
  lockedSections,
  onToggleLockSection
}) {
  // Tree expansion state
  const [expandedNodes, setExpandedNodes] = useState({
    premise: true,
    world: true,
    socratic: true,
    characters: true,
    corkboard: true,
    docstudio: false
  });

  const toggleNode = (nodeKey) => {
    setExpandedNodes(prev => ({ ...prev, [nodeKey]: !prev[nodeKey] }));
  };

  return (
    <div className="glass-panel p-4 space-y-4 border-purple-500/20 bg-slate-950/90 shadow-2xl rounded-2xl font-sans">
      {/* Formal Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-purple-400" />
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Formal Story Pipeline Tree</h3>
        </div>
        <span className="badge badge-emerald text-[10px] font-mono flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Synced to AI Context
        </span>
      </div>

      {/* Tree Structure List with Formal Lock Checkmarks */}
      <div className="space-y-2 text-xs">
        {/* NODE 1: PREMISE & BLUEPRINT */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-1">
            <button
              onClick={() => {
                toggleNode('premise');
                setActiveTab('quiz');
              }}
              className={`flex-1 p-2 rounded-lg text-left flex items-center justify-between transition-all ${
                activeTab === 'quiz' ? 'bg-purple-600/30 text-purple-200 border border-purple-400/40 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2">
                {expandedNodes.premise ? <ChevronDown className="w-3.5 h-3.5 text-purple-400" /> : <ChevronRight className="w-3.5 h-3.5 text-purple-400" />}
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>1. Story Seed & Blueprint</span>
              </div>
            </button>

            {/* Lock for Regen Checkmark Toggle */}
            <button
              onClick={() => onToggleLockSection('premise')}
              title={lockedSections?.premise ? 'Section Locked & Synced for Regen' : 'Click to Lock & Sync Section'}
              className={`p-1.5 rounded-lg border transition-all ${
                lockedSections?.premise 
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-400 shadow-sm shadow-emerald-900/50' 
                  : 'bg-slate-900 border-white/10 text-slate-500 hover:text-white'
              }`}
            >
              {lockedSections?.premise ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            </button>
          </div>

          {expandedNodes.premise && (
            <div className="pl-6 space-y-1 border-l border-white/10 ml-3 text-[11px] text-slate-400">
              <div className="py-1 px-2 rounded bg-slate-900/50 flex items-center gap-2">
                <span className="text-purple-300 font-semibold">Seed:</span>
                <span className="truncate italic">"{seedIdea || 'Cindy & Pickle Richard'}"</span>
              </div>
              <div className="py-1 px-2 rounded bg-slate-900/50 flex items-center gap-2">
                <span className="text-cyan-300 font-semibold">Genre:</span>
                <span className="truncate">{genre || 'Absurdist Satire + Cyberpunk'}</span>
              </div>
            </div>
          )}
        </div>

        {/* NODE 2: WORLD BIBLE & ERAS */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-1">
            <button
              onClick={() => {
                toggleNode('world');
                setActiveTab('bible');
              }}
              className={`flex-1 p-2 rounded-lg text-left flex items-center justify-between transition-all ${
                activeTab === 'bible' ? 'bg-purple-600/30 text-purple-200 border border-purple-400/40 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2">
                {expandedNodes.world ? <ChevronDown className="w-3.5 h-3.5 text-purple-400" /> : <ChevronRight className="w-3.5 h-3.5 text-purple-400" />}
                <Globe className="w-3.5 h-3.5 text-amber-400" />
                <span>2. World Bible & Historical Eras</span>
              </div>
            </button>

            <button
              onClick={() => onToggleLockSection('world')}
              title={lockedSections?.world ? 'Section Locked & Synced for Regen' : 'Click to Lock & Sync Section'}
              className={`p-1.5 rounded-lg border transition-all ${
                lockedSections?.world 
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-400 shadow-sm shadow-emerald-900/50' 
                  : 'bg-slate-900 border-white/10 text-slate-500 hover:text-white'
              }`}
            >
              {lockedSections?.world ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            </button>
          </div>

          {expandedNodes.world && eras && (
            <div className="pl-6 space-y-1 border-l border-white/10 ml-3 text-[11px]">
              {eras.map((e, idx) => (
                <div key={e.id} className="py-1 px-2 rounded bg-slate-900/60 text-slate-300 flex items-center justify-between">
                  <span className="truncate font-medium">{idx + 1}. {e.name}</span>
                  <span className="text-[9px] text-amber-300 font-mono">{e.magicLevel ? e.magicLevel.substring(0, 10) : 'Qi'}...</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* NODE 3: SOCRATIC QUEST JOURNEY */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-1">
            <button
              onClick={() => {
                toggleNode('socratic');
                setActiveTab('socratic');
              }}
              className={`flex-1 p-2 rounded-lg text-left flex items-center justify-between transition-all ${
                activeTab === 'socratic' ? 'bg-purple-600/30 text-purple-200 border border-purple-400/40 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2">
                {expandedNodes.socratic ? <ChevronDown className="w-3.5 h-3.5 text-purple-400" /> : <ChevronRight className="w-3.5 h-3.5 text-purple-400" />}
                <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
                <span>3. Socratic Quest Journey</span>
              </div>
            </button>

            <button
              onClick={() => onToggleLockSection('socratic')}
              title={lockedSections?.socratic ? 'Section Locked & Synced for Regen' : 'Click to Lock & Sync Section'}
              className={`p-1.5 rounded-lg border transition-all ${
                lockedSections?.socratic 
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-400 shadow-sm shadow-emerald-900/50' 
                  : 'bg-slate-900 border-white/10 text-slate-500 hover:text-white'
              }`}
            >
              {lockedSections?.socratic ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            </button>
          </div>

          {expandedNodes.socratic && (
            <div className="pl-6 space-y-1 border-l border-white/10 ml-3 text-[11px] text-slate-400">
              <div className="py-1 px-2 rounded bg-slate-900/50 truncate">🏛️ World Laws: Vance Produce Ban</div>
              <div className="py-1 px-2 rounded bg-slate-900/50 truncate">💔 Wound: Altar Betrayal</div>
              <div className="py-1 px-2 rounded bg-slate-900/50 truncate">⚡ Twist: Spy Device Reversal</div>
            </div>
          )}
        </div>

        {/* NODE 4: CHARACTERS MATRIX */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-1">
            <button
              onClick={() => {
                toggleNode('characters');
                setActiveTab('corkboard');
              }}
              className={`flex-1 p-2 rounded-lg text-left flex items-center justify-between transition-all ${
                activeTab === 'corkboard' ? 'bg-purple-600/30 text-purple-200 border border-purple-400/40 font-bold' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2">
                {expandedNodes.characters ? <ChevronDown className="w-3.5 h-3.5 text-purple-400" /> : <ChevronRight className="w-3.5 h-3.5 text-purple-400" />}
                <User className="w-3.5 h-3.5 text-cyan-400" />
                <span>4. Character Corkboard & Cards</span>
              </div>
            </button>

            <button
              onClick={() => onToggleLockSection('characters')}
              title={lockedSections?.characters ? 'Section Locked & Synced for Regen' : 'Click to Lock & Sync Section'}
              className={`p-1.5 rounded-lg border transition-all ${
                lockedSections?.characters 
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-400 shadow-sm shadow-emerald-900/50' 
                  : 'bg-slate-900 border-white/10 text-slate-500 hover:text-white'
              }`}
            >
              {lockedSections?.characters ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            </button>
          </div>

          {expandedNodes.characters && characters && (
            <div className="pl-6 space-y-1 border-l border-white/10 ml-3 text-[11px]">
              {characters.map((c) => (
                <div key={c.id} className="py-1 px-2 rounded bg-slate-900/60 text-slate-300 flex items-center justify-between">
                  <span className="font-semibold text-white">{c.name}</span>
                  <span className="text-[9px] text-cyan-300 font-mono">{c.role}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* NODE 5: GOBLIN TASKS */}
        <div className="flex items-center justify-between gap-1">
          <button
            onClick={() => setActiveTab('goblin')}
            className={`flex-1 p-2 rounded-lg text-left flex items-center justify-between transition-all ${
              activeTab === 'goblin' ? 'bg-purple-600/30 text-purple-200 border border-purple-400/40 font-bold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-2">
              <CheckSquare className="w-3.5 h-3.5 text-amber-400" />
              <span>5. Story Goblin Micro-Tasks</span>
            </div>
          </button>

          <button
            onClick={() => onToggleLockSection('goblin')}
            title={lockedSections?.goblin ? 'Section Locked & Synced for Regen' : 'Click to Lock & Sync Section'}
            className={`p-1.5 rounded-lg border transition-all ${
              lockedSections?.goblin 
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-400 shadow-sm shadow-emerald-900/50' 
                : 'bg-slate-900 border-white/10 text-slate-500 hover:text-white'
            }`}
          >
            {lockedSections?.goblin ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* NODE 6: GOOGLE DOC STUDIO */}
        <div className="flex items-center justify-between gap-1">
          <button
            onClick={() => setActiveTab('docstudio')}
            className={`flex-1 p-2 rounded-lg text-left flex items-center justify-between transition-all ${
              activeTab === 'docstudio' ? 'bg-purple-600/30 text-purple-200 border border-purple-400/40 font-bold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              <span>6. Google Doc Outline Studio</span>
            </div>
          </button>

          <button
            onClick={() => onToggleLockSection('docstudio')}
            title={lockedSections?.docstudio ? 'Section Locked & Synced for Regen' : 'Click to Lock & Sync Section'}
            className={`p-1.5 rounded-lg border transition-all ${
              lockedSections?.docstudio 
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-400 shadow-sm shadow-emerald-900/50' 
                : 'bg-slate-900 border-white/10 text-slate-500 hover:text-white'
            }`}
          >
            {lockedSections?.docstudio ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* NODE 7: NOTEBOOKLM AUDIT */}
        <button
          onClick={() => setActiveTab('notebooklm')}
          className={`w-full p-2 rounded-lg text-left flex items-center justify-between transition-all ${
            activeTab === 'notebooklm' ? 'bg-purple-600/30 text-purple-200 border border-purple-400/40 font-bold' : 'text-slate-300 hover:bg-slate-900'
          }`}
        >
          <div className="flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-rose-400" />
            <span>7. NotebookLM Continuity Audit</span>
          </div>
        </button>
      </div>
    </div>
  );
}
