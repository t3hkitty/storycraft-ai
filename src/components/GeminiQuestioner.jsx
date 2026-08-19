import React, { useState, useMemo } from 'react';
import { HelpCircle, RefreshCw, Lightbulb, History, Sliders, CheckCircle2, Edit3, Compass, Sparkles, Gamepad2, Lock, Unlock } from 'lucide-react';

export default function GeminiQuestioner({ 
  framework, 
  seedIdea, 
  genre, 
  eras, 
  characters, 
  socraticAnswers, 
  onUpdateSocraticAnswers, 
  onNextStep,
  isLocked,
  onToggleLock
}) {
  const seed = seedIdea || 'Cindy likes pickles and wants to marry them';
  const activeGenre = genre || 'Absurdist / Satire';

  const [activeCategory, setActiveCategory] = useState('world_trajectory');
  const [selectedTone, setSelectedTone] = useState('Absurdist / Satirical');
  const [isThinking, setIsThinking] = useState(false);

  const activeEra = eras && eras.length > 0 ? eras[eras.length - 1] : null;
  const techContext = activeEra?.techTier || 'Mechs Everywhere / Cyberpunk';
  const magicContext = activeEra?.magicLevel || 'Qi Cultivation';
  const rulerContext = activeEra?.ruler || 'President Vance';

  // Choose Your Own Adventure Question Beat Cards!
  const [questQuestions, setQuestQuestions] = useState({
    world_trajectory: {
      title: 'World Laws & Political Escalation',
      prompt: `Under ${rulerContext}'s rule with [Tech: ${techContext}] and [Magic: ${magicContext}], how does society respond to "${seed.substring(0, 30)}..."?`,
      options: [
        {
          id: 'optA',
          title: 'Option A: The Rebellious Protest Route',
          desc: `Cindy launches a viral public petition, challenging ${rulerContext}'s Matrimonial Produce Act live on national news mechs.`
        },
        {
          id: 'optB',
          title: 'Option B: The Subterranean Qi Meridian Heist',
          desc: `Cindy sneaks into the subterranean salt vaults beneath City Hall to tap into ancient Qi cultivation veins.`
        },
        {
          id: 'optC',
          title: 'Option C: The High Court Produce Litigation',
          desc: `Cindy hires a disgraced corporate lawyer to argue that Pickle Richard possesses legal citizen rights under the 2045 Salt Accord.`
        }
      ],
      selectedIdx: 0,
      customText: `Cindy launches a viral public petition, challenging ${rulerContext}'s Matrimonial Produce Act live on national news mechs.`
    },
    character_wound: {
      title: 'Protagonist Psychological Wound & Internal Ghost',
      prompt: `Why does Cindy fixate so fiercely on marrying Pickle Richard instead of a human partner?`,
      options: [
        {
          id: 'optA',
          title: 'Option A: The Altar Abandonment Trauma',
          desc: `Her ex-fiancé Julian abandoned her stranded at the altar to pursue corporate status under ${rulerContext}, making vinegar preservation her ultimate symbol of emotional safety.`
        },
        {
          id: 'optB',
          title: 'Option B: The Hyper-Rigid Household Ghost',
          desc: `Cindy grew up in a chaotic household where human promises constantly collapsed, seeking an unchangeable anchor.`
        },
        {
          id: 'optC',
          title: 'Option C: The Secret Pulse Discovery',
          desc: `Cindy accidentally unlocked a magnetic dantian pulse in Pickle Richard, bonding her soul to the artifact.`
        }
      ],
      selectedIdx: 0,
      customText: `Her ex-fiancé Julian abandoned her stranded at the altar to pursue corporate status under ${rulerContext}, making vinegar preservation her ultimate symbol of emotional safety.`
    },
    overarching_lesson: {
      title: 'Overarching Reader Moral Lesson & Climax Argument',
      prompt: `When the story of "${seed.substring(0, 30)}..." reaches its climax, what fundamental truth does the reader discover?`,
      options: [
        {
          id: 'optA',
          title: 'Option A: Vulnerability vs. Vinegar Isolation',
          desc: `Love cannot be preserved in vinegar—true intimacy requires accepting the risk, messiness, and vulnerability of human imperfection.`
        },
        {
          id: 'optB',
          title: 'Option B: Challenge Corporate Monopoly on Emotion',
          desc: `No authoritarian government or Produce Act has the right to dictate where an individual finds genuine happiness and connection.`
        },
        {
          id: 'optC',
          title: 'Option C: Courage to Embrace the Absurd',
          desc: `Embracing life's absurdity is the highest form of personal freedom in a rigid, system-governed world.`
        }
      ],
      selectedIdx: 0,
      customText: `Love cannot be preserved in vinegar—true intimacy requires accepting the risk, messiness, and vulnerability of human imperfection.`
    },
    midpoint_reversal: {
      title: 'Midpoint Reversal Twist & Shifting Stakes',
      prompt: `At the exact midpoint of "${seed.substring(0, 30)}...", what secret flips the story upside down?`,
      options: [
        {
          id: 'optA',
          title: 'Option A: The Government Spy Device Twist',
          desc: `Pickle Richard is revealed to be a synthetic government storage vessel carrying encrypted evidence of ${rulerContext}'s harvest scandal.`
        },
        {
          id: 'optB',
          title: 'Option B: The Heirloom Qi Meridian Core',
          desc: `Pickle Richard contains the last pure Qi cultivation core needed to power the ancient subterranean defense array.`
        },
        {
          id: 'optC',
          title: 'Option C: The Bitter Ex Betrayal',
          desc: `Cindy's ex Julian reveals he planted Pickle Richard in her kitchen as a test for ${rulerContext}.`
        }
      ],
      selectedIdx: 0,
      customText: `Pickle Richard is revealed to be a synthetic government storage vessel carrying encrypted evidence of ${rulerContext}'s harvest scandal.`
    }
  });

  const handleSelectOption = (key, optIdx) => {
    const target = questQuestions[key];
    const chosenOpt = target.options[optIdx];

    setQuestQuestions({
      ...questQuestions,
      [key]: {
        ...target,
        selectedIdx: optIdx,
        customText: chosenOpt.desc
      }
    });

    if (onUpdateSocraticAnswers) {
      onUpdateSocraticAnswers({
        ...socraticAnswers,
        [key]: chosenOpt.desc
      });
    }
  };

  const handleRerollOptions = (key) => {
    setIsThinking(true);
    setTimeout(() => {
      const target = questQuestions[key];
      const newOpts = [
        {
          id: 'optNewA',
          title: `Option A: ${selectedTone} Action Path`,
          desc: `[${selectedTone}]: Cindy confronts ${rulerContext}'s elite guards using ${magicContext} and ${techContext.substring(0, 20)}...`
        },
        {
          id: 'optNewB',
          title: `Option B: ${selectedTone} Secret Underground Path`,
          desc: `[${selectedTone}]: A secret resistance guild unlocks a hidden doorway inside the salt archives.`
        },
        {
          id: 'optNewC',
          title: `Option C: ${selectedTone} Climax Escalation`,
          desc: `[${selectedTone}]: The story escalates into a public showdown broadcast across floating city screens.`
        }
      ];

      setQuestQuestions({
        ...questQuestions,
        [key]: {
          ...target,
          options: newOpts,
          selectedIdx: 0,
          customText: newOpts[0].desc
        }
      });

      setIsThinking(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Visual Novel Banner */}
      <div className="glass-panel p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-purple-500/30 bg-gradient-to-r from-purple-950/40 via-slate-900/60 to-cyan-950/40 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-600/30 text-purple-300 border border-purple-500/40 shadow-lg shadow-purple-900/40">
            <Gamepad2 className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">Choose Your Own Adventure: Socratic Quest Journey</h2>
              
              {/* Section Lock Checkmark Badge */}
              <button
                onClick={onToggleLock}
                className={`px-2.5 py-1 rounded-lg border text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
                  isLocked 
                    ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-400 shadow-md shadow-emerald-900/50' 
                    : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {isLocked ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Unlock className="w-3.5 h-3.5" />}
                <span>{isLocked ? '✓ LOCKED & SYNCED FOR REGEN' : 'Click to Lock Section'}</span>
              </button>
            </div>
            <p className="text-xs text-slate-300">Select multiple-choice RPG story routes for every major beat—no manual typing required!</p>
          </div>
        </div>

        {/* Tone Regulator Selector */}
        <div className="flex items-center gap-2">
          <div className="bg-slate-900/80 px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs font-semibold text-slate-300">Tone Regulator:</span>
            <select
              value={selectedTone}
              onChange={(e) => setSelectedTone(e.target.value)}
              className="bg-slate-950 text-purple-300 text-xs font-semibold py-1 px-2 rounded border border-purple-500/30 focus:outline-none"
            >
              <option value="Absurdist / Satirical">Absurdist / Satirical</option>
              <option value="Dark / Gritty">Dark / Gritty</option>
              <option value="Fast-Paced Thriller">Fast-Paced Thriller</option>
              <option value="Heartfelt / Emotional">Heartfelt / Emotional</option>
              <option value="Poetic / Literary">Poetic / Literary</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quest Category Switcher */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2 overflow-x-auto">
        {[
          { id: 'world_trajectory', label: '1. World Laws & Political Escalation' },
          { id: 'character_wound', label: '2. Protagonist Psychological Wound' },
          { id: 'overarching_lesson', label: '3. Reader Moral Lesson' },
          { id: 'midpoint_reversal', label: '4. Midpoint Twist & Reversal' }
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeCategory === cat.id
                ? 'bg-purple-600/30 text-purple-200 border border-purple-400/50 shadow-md ring-1 ring-purple-400/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            {cat.label}
          </button>
        ))}
      </div>

      {/* Visual Novel Quest Card */}
      {questQuestions[activeCategory] && (
        <div className="glass-panel p-6 space-y-5 border-purple-500/30 bg-slate-900/80 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-purple-300 font-bold text-base">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span>{questQuestions[activeCategory].title}</span>
            </div>

            <button
              onClick={() => handleRerollOptions(activeCategory)}
              disabled={isThinking}
              className="glass-button glass-button-primary text-xs font-bold py-1.5 px-3"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isThinking ? 'animate-spin' : ''}`} />
              Re-Roll RPG Choices (3 New Options)
            </button>
          </div>

          <div className="bg-slate-950/80 p-4 rounded-xl border border-purple-500/20 space-y-1">
            <span className="text-[10px] text-purple-300 font-bold uppercase tracking-wider block">
              Grounded Socratic Question Prompt:
            </span>
            <p className="text-xs text-white leading-relaxed font-sans italic">
              "{questQuestions[activeCategory].prompt}"
            </p>
          </div>

          {/* Multiple-Choice RPG Action Cards */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-purple-300 uppercase tracking-wider block">
              Select Your Story Route (Choose Your Own Adventure):
            </span>

            {questQuestions[activeCategory].options.map((opt, optIdx) => {
              const isSelected = questQuestions[activeCategory].selectedIdx === optIdx;

              return (
                <div
                  key={opt.id}
                  onClick={() => handleSelectOption(activeCategory, optIdx)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all transform flex items-start gap-3 shadow-lg ${
                    isSelected
                      ? 'bg-gradient-to-r from-purple-900/50 via-slate-900 to-cyan-900/40 border-purple-400 ring-2 ring-purple-400/40 translate-x-1'
                      : 'bg-slate-950/60 border-white/10 hover:border-purple-400/40 hover:bg-slate-900/60'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                    isSelected ? 'bg-purple-500 border-white text-white shadow-md' : 'border-slate-500 text-slate-400'
                  }`}>
                    {String.fromCharCode(65 + optIdx)}
                  </div>

                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white text-xs">{opt.title}</h4>
                      {isSelected && <span className="badge badge-emerald text-[10px] font-mono">Selected Route</span>}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{opt.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Editable Custom Route Text */}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                <Edit3 className="w-3.5 h-3.5 text-purple-400" /> Or Fine-Tune Your Selected Route Text Inline:
              </label>
              <span className="text-[10px] text-emerald-400 font-mono">Auto-Saved to Story Matrix</span>
            </div>

            <textarea
              rows={2}
              value={questQuestions[activeCategory].customText}
              onChange={(e) => {
                const val = e.target.value;
                setQuestQuestions({
                  ...questQuestions,
                  [activeCategory]: {
                    ...questQuestions[activeCategory],
                    customText: val
                  }
                });
                if (onUpdateSocraticAnswers) {
                  onUpdateSocraticAnswers({
                    ...socraticAnswers,
                    [activeCategory]: val
                  });
                }
              }}
              className="glass-input text-xs leading-relaxed"
            />
          </div>
        </div>
      )}

      {/* Prominent Next Step Action Card */}
      <div className="glass-panel p-5 bg-gradient-to-r from-purple-900/40 via-slate-900/60 to-indigo-900/40 border-purple-500/40 flex items-center justify-between shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Socratic Quest Route Locked & Synced for Regen
          </div>
          <p className="text-sm font-semibold text-white">Ready to proceed to your Character Relationship Matrix?</p>
        </div>

        {onNextStep && (
          <button
            onClick={onNextStep}
            className="glass-button glass-button-primary text-sm px-5 py-2.5 shadow-lg shadow-purple-600/50 font-bold"
          >
            Next Step: Layer 4 Character Relationships →
          </button>
        )}
      </div>
    </div>
  );
}
