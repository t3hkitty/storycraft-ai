import React, { useState } from 'react';
import { FileText, RefreshCw, Sparkles, Check, Edit3, ExternalLink, AlertCircle } from 'lucide-react';

export default function GoogleDocStudio({ 
  seedIdea, 
  framework, 
  genre, 
  eras, 
  characters, 
  socraticAnswers, 
  manuscriptText, 
  onChangeManuscriptText, 
  onNextStep 
}) {
  const seed = seedIdea || 'Cindy likes pickles and wants to marry them';
  const activeEra = eras && eras.length > 0 ? eras[eras.length - 1] : null;
  const techContext = activeEra?.techTier || 'Mechs Everywhere / Cyberpunk';
  const magicContext = activeEra?.magicLevel || 'Qi Cultivation';
  const rulerContext = activeEra?.ruler || 'President Vance';

  const [isGenerating, setIsGenerating] = useState(false);

  // Segment Outline text boxes - 100% Editable Inline!
  const [segments, setSegments] = useState([
    {
      id: 'act1',
      title: 'Act 1: Status Quo & Inciting Incident',
      prerequisite: `Before writing: Must establish Cindy’s seed premise, her ex-fiancé wound, and ${rulerContext}'s ban under [Tech: ${techContext.substring(0, 20)}...].`,
      content: `Scene 1: Cindy sits in her kitchen, proposing to Pickle Richard in a jar of dill brine. Her mother drops a plate in shock as President Vance's decree blares on TV.\n\nScene 2: Cindy travels to City Hall to apply for a marriage license, but Officer Miller issues a Produce Injunction.`
    },
    {
      id: 'act2a',
      title: 'Act 2A: Rising Complications & Lab Discovery',
      prerequisite: `Before writing: Reveal Pickle Richard’s secret magnetic pulse battery under [Magic: ${magicContext}].`,
      content: `Scene 3: Cindy takes Richard to Lyra’s underground lab. Under UV light, Richard glows with a pulse holding encrypted presidential data.`
    },
    {
      id: 'act2b',
      title: 'Act 2B: Midpoint Reversal & High Stakes',
      prerequisite: `Before writing: Incorporate Socratic Midpoint Reversal: "${socraticAnswers?.midpoint_reversal ? socraticAnswers.midpoint_reversal.substring(0, 40) : 'Spy device revelation'}...".`,
      content: `Scene 4: President Vance’s security forces raid the lab. Cindy flees into the cyberpunk subterranean tunnels holding Richard high.`
    },
    {
      id: 'act3',
      title: 'Act 3: Gala Climax & Resolution',
      prerequisite: `Before writing: Resolve Cindy’s internal wound and demonstrate overarching moral lesson: "${socraticAnswers?.overarching_lesson ? socraticAnswers.overarching_lesson.substring(0, 40) : 'Love cannot be preserved in vinegar'}...".`,
      content: `Scene 5: Cindy crashes President Vance’s Gala, revealing the harvest scandal and choosing human vulnerability over vinegar isolation.`
    }
  ]);

  const handleRegenerateSegment = (id) => {
    setIsGenerating(true);
    setTimeout(() => {
      const charNames = characters ? characters.map(c => c.name).join(', ') : 'Cindy, Richard';
      
      setSegments(segments.map(s => {
        if (s.id === id) {
          return {
            ...s,
            content: `[Re-generated with Upstream Updates]: Grounded in "${seed}" with [Tech: ${techContext}] & [Magic: ${magicContext}]: ${charNames} navigate ${rulerContext}'s enforcement in an escalated confrontation.`
          };
        }
        return s;
      }));

      setIsGenerating(false);
    }, 800);
  };

  const handleUpdateSegmentContent = (id, newContent) => {
    setSegments(segments.map(s => s.id === id ? { ...s, content: newContent } : s));
  };

  const handleUpdateSegmentTitle = (id, newTitle) => {
    setSegments(segments.map(s => s.id === id ? { ...s, title: newTitle } : s));
  };

  const handleCompileToManuscript = () => {
    const fullDocText = segments.map(s => `## ${s.title}\n${s.content}`).join('\n\n');
    if (onChangeManuscriptText) {
      onChangeManuscriptText(fullDocText);
    }
    alert("Compiled Google Doc Outline segments into AutoCrit Manuscript Editor!");
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 via-slate-900/50 to-purple-950/30 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-900/40">
            <FileText className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">Google Doc Outline Studio</h2>
              <span className="badge badge-cyan font-mono">Dynamic Upstream Context</span>
            </div>
            <p className="text-xs text-slate-300">Segmented text boxes per Act with structural prerequisite reminders and single-click compilation.</p>
          </div>
        </div>

        <button
          onClick={handleCompileToManuscript}
          className="glass-button glass-button-primary text-xs font-bold shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" /> Compile Outline to Manuscript
        </button>
      </div>

      {/* Segment Text Boxes (100% Editable Inline!) */}
      <div className="space-y-6">
        {segments.map((seg) => (
          <div key={seg.id} className="glass-panel p-5 space-y-4 border-white/10 bg-slate-900/70 hover:border-cyan-500/30 transition-all">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 flex-1">
                <Edit3 className="w-4 h-4 text-cyan-400 shrink-0" />
                <input
                  type="text"
                  value={seg.title}
                  onChange={(e) => handleUpdateSegmentTitle(seg.id, e.target.value)}
                  className="glass-input font-bold text-white text-sm py-1 px-2 flex-1"
                />
              </div>

              <button
                onClick={() => handleRegenerateSegment(seg.id)}
                disabled={isGenerating}
                className="glass-button glass-button-primary text-xs py-1 px-3 shrink-0"
              >
                <RefreshCw className={`w-3 h-3 ${isGenerating ? 'animate-spin' : ''}`} />
                Re-generate Segment (Pulls Latest Context)
              </button>
            </div>

            {/* Structural Prerequisite Reminder Card */}
            <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                  Structural Prerequisite Reminder:
                </span>
                <p className="text-xs text-slate-200 italic leading-relaxed">
                  "{seg.prerequisite}"
                </p>
              </div>
            </div>

            {/* Editable Content Textarea */}
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                Segment Outline Text (Fully Editable):
              </label>
              <textarea
                rows={5}
                value={seg.content}
                onChange={(e) => handleUpdateSegmentContent(seg.id, e.target.value)}
                className="glass-input text-xs leading-relaxed border-white/10 focus:border-cyan-400 font-sans"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Prominent Next Step Action Card */}
      <div className="glass-panel p-5 bg-gradient-to-r from-cyan-900/30 via-slate-900/60 to-purple-900/40 border-cyan-500/40 flex items-center justify-between shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Check className="w-4 h-4" /> Layer 7 Google Doc Studio Formatted
          </div>
          <p className="text-sm font-semibold text-white">Ready to run NotebookLM grounded continuity audit?</p>
        </div>

        {onNextStep && (
          <button
            onClick={onNextStep}
            className="glass-button glass-button-primary text-sm px-5 py-2.5 shadow-lg shadow-cyan-600/50 font-bold"
          >
            Next Step: Layer 8 NotebookLM Continuity Audit →
          </button>
        )}
      </div>
    </div>
  );
}
