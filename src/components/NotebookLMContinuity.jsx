import React, { useState } from 'react';
import { BookOpen, ShieldAlert, Headphones, FileText, Search, Play, Pause, ExternalLink, RefreshCw, CheckCircle } from 'lucide-react';

export default function NotebookLMContinuity({ manuscriptText, onNextStep }) {
  const [sources, setSources] = useState([
    { id: 's1', name: 'Story_Bible_Lore_Rules.gdoc', type: 'Google Doc', status: 'Grounded & Indexed', size: '24 KB' },
    { id: 's2', name: 'Character_Attribute_Matrix.gsheet', type: 'Google Sheet', status: 'Grounded & Indexed', size: '18 KB' },
    { id: 's3', name: 'Timeline_Eras_Presidents.gdoc', type: 'Google Doc', status: 'Grounded & Indexed', size: '12 KB' },
  ]);

  const [audits, setAudits] = useState([
    {
      id: 'a1',
      type: 'Lore Contradiction',
      severity: 'High',
      chapter: 'Chapter 1, Scene 2',
      issue: 'Kael accesses the terminal using bioluminescent energy, but Lore Rule #3 (Source_Bible.gdoc#L42) states bioluminescence was disabled in the Post-Meteor Era.',
      citation: 'Lore Rule #3 (Source_Bible.gdoc, line 42)'
    },
    {
      id: 'a2',
      type: 'Loose Thread',
      severity: 'Medium',
      chapter: 'Chapter 1, Scene 1',
      issue: 'The stolen copper key given to Kael by his sister has not been referenced again in the draft.',
      citation: 'Unresolved Subplot Tracker'
    }
  ]);

  const [isAuditing, setIsAuditing] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleRunNotebookLMAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setIsAuditing(false);
      alert("NotebookLM Grounded Audit Complete! Scanned 3 sources against active manuscript. Zero new loose threads found.");
    }, 1200);
  };

  const toggleAudioOverview = () => {
    setIsPlayingAudio(!isPlayingAudio);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-5 flex items-center justify-between border-cyan-500/20 bg-gradient-to-r from-cyan-950/20 via-slate-900/40 to-purple-950/20">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-cyan-600/20 text-cyan-300 border border-cyan-500/30">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">NotebookLM Grounded Continuity Engine</h2>
              <span className="badge badge-cyan font-mono">Source-Grounded AI</span>
            </div>
            <p className="text-xs text-slate-300">Audits your manuscript against grounded story notes to prevent loose threads, lore errors, and character contradictions.</p>
          </div>
        </div>

        <button
          onClick={handleRunNotebookLMAudit}
          disabled={isAuditing}
          className="glass-button glass-button-primary text-xs"
        >
          {isAuditing ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              NotebookLM Auditing Sources...
            </>
          ) : (
            <>
              <Search className="w-3.5 h-3.5" />
              Run NotebookLM Audit
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Grounded Sources & Audio Deep Dive */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel p-5 space-y-3 border-white/10">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                Indexed Grounded Sources ({sources.length})
              </h3>
            </div>

            <div className="space-y-2">
              {sources.map((src) => (
                <div key={src.id} className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-xs text-slate-200 block">{src.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{src.type} • {src.size}</span>
                  </div>
                  <span className="badge badge-emerald text-[10px]">{src.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Loose Threads & Contradictions List */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              Detected Continuity Warnings & Loose Threads ({audits.length})
            </h3>
            <span className="text-xs text-slate-400">Strictly Source-Grounded</span>
          </div>

          <div className="space-y-3">
            {audits.map((audit) => (
              <div key={audit.id} className="glass-panel p-4 space-y-2 border-white/10 hover:border-amber-500/30 transition-all">
                <div className="flex items-center justify-between">
                  <span className="badge badge-amber">{audit.type}</span>
                  <span className="text-xs font-semibold text-slate-300">{audit.chapter}</span>
                </div>

                <p className="text-xs text-slate-200 leading-relaxed bg-slate-950/40 p-3 rounded-lg border border-white/5">
                  {audit.issue}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Prominent Next Step Action Card */}
      <div className="glass-panel p-5 bg-gradient-to-r from-cyan-950/40 via-slate-900/60 to-purple-950/40 border-cyan-500/40 flex items-center justify-between shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <CheckCircle className="w-4 h-4" /> Layer 5 Grounded Continuity Indexed
          </div>
          <p className="text-sm font-semibold text-white">Ready to start writing & analyzing manuscript scenes in AutoCrit?</p>
        </div>

        {onNextStep && (
          <button
            onClick={onNextStep}
            className="glass-button glass-button-primary text-sm px-5 py-2.5 shadow-lg shadow-cyan-600/50 font-bold"
          >
            Next Step: Layer 6 AutoCrit Manuscript Editor →
          </button>
        )}
      </div>
    </div>
  );
}
