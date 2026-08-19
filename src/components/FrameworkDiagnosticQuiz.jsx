import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, HelpCircle, Layers, Edit3 } from 'lucide-react';

export default function FrameworkDiagnosticQuiz({ currentFramework, seedIdea, onUpdateSeedIdea, onComplete }) {
  const [step, setStep] = useState(1);
  const [seed, setSeed] = useState(seedIdea || 'Cindy likes pickles and wants to marry them');
  const [selectedGenres, setSelectedGenres] = useState(['Absurdist / Satire', 'Sci-Fi / Cyberpunk']);

  const genreOptions = [
    'Absurdist / Satire',
    'Sci-Fi / Cyberpunk',
    'Epic Fantasy / High-Magic',
    'Xianxia / Cultivation',
    'LitRPG / GameLit',
    'Cosmic Horror / Weird Fiction',
    'Steampunk / Clockwork',
    'Romance / Contemporary',
    'Psychological Thriller'
  ];

  const [answers, setAnswers] = useState({
    scope: 'Trilogy / Multi-Book Arc',
    trajectory: 'Pivotal Cataclysm (Meteor Extinction / Produce Act)',
    conflictDriver: 'External Injunction vs. Internal Wound',
    pacingRhythm: 'Fast & Escalating (Comedic Satire)',
    moralLesson: 'Unconditional Love vs. Human Vulnerability'
  });

  const toggleGenre = (genre) => {
    if (selectedGenres.includes(genre)) {
      if (selectedGenres.length > 1) {
        setSelectedGenres(selectedGenres.filter(g => g !== genre));
      }
    } else {
      if (selectedGenres.length < 3) {
        setSelectedGenres([...selectedGenres, genre]);
      }
    }
  };

  const handleFinish = () => {
    const genreBlendStr = selectedGenres.join(' + ');

    onComplete({
      framework: 'Absurdist / High-Concept Escalation',
      genreBlend: genreBlendStr,
      seedIdea: seed,
      answers
    });
  };

  const handleSaveSeed = (newVal) => {
    setSeed(newVal);
    if (onUpdateSeedIdea) onUpdateSeedIdea(newVal);
  };

  return (
    <div className="glass-panel p-6 space-y-6 max-w-3xl mx-auto border-purple-500/30 bg-slate-900/80 shadow-2xl">
      {/* Quiz Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-600/30 text-purple-300 border border-purple-500/40">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Automated Story Framework & Diagnostic Selector</h2>
            <p className="text-xs text-slate-400">Step {step} of 5 • Configures Story Seed, Multi-Genre Blend, Scope & World Trajectory</p>
          </div>
        </div>

        <div className="flex items-center gap-1 font-mono text-xs text-purple-300 bg-purple-950/60 px-3 py-1.5 rounded-lg border border-purple-500/30">
          <span>Current:</span>
          <strong className="text-white font-bold">{currentFramework}</strong>
        </div>
      </div>

      {/* Step 1: Story Seed Premise Input */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-purple-300 uppercase tracking-wider block">
              Step 1: Grounded Story Seed Premise (Reduces AI Hallucination)
            </label>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <Edit3 className="w-3 h-3" /> Fully Editable Inline
            </span>
          </div>

          <div className="space-y-2">
            <input
              type="text"
              value={seed}
              onChange={(e) => handleSaveSeed(e.target.value)}
              placeholder="e.g. Cindy likes pickles and wants to marry them"
              className="glass-input text-sm font-semibold text-white py-3 px-4 border-purple-500/40 focus:border-cyan-400"
            />
            <p className="text-xs text-slate-400 italic">
              Example provided: <strong className="text-purple-300">"Cindy likes pickles and wants to marry them"</strong> — anchors all downstream Socratic beats, corkboard notecards, and AI re-generations!
            </p>
          </div>

          <button
            onClick={() => setStep(2)}
            className="glass-button glass-button-primary w-full justify-center text-xs font-bold py-2.5"
          >
            Next: Multi-Genre Selection →
          </button>
        </div>
      )}

      {/* Step 2: Multi-Genre Blend */}
      {step === 2 && (
        <div className="space-y-4">
          <label className="text-xs font-bold text-purple-300 uppercase tracking-wider block">
            Step 2: Multi-Genre Blend Selection (Select up to 3)
          </label>
          <p className="text-xs text-slate-400">Choose primary and secondary genres to blend together in AI prompts:</p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
            {genreOptions.map((g) => {
              const isSelected = selectedGenres.includes(g);
              return (
                <button
                  key={g}
                  onClick={() => toggleGenre(g)}
                  className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-purple-600/30 text-purple-200 border-purple-400 shadow-md ring-1 ring-purple-400/30'
                      : 'bg-slate-950/60 text-slate-400 border-white/10 hover:border-white/20'
                  }`}
                >
                  <span>{g}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-purple-400" />}
                </button>
              );
            })}
          </div>

          <div className="flex justify-between pt-2">
            <button onClick={() => setStep(1)} className="glass-button text-xs">Back</button>
            <button onClick={() => setStep(3)} className="glass-button glass-button-primary text-xs font-bold">
              Next: Serialization & Scope →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Serialization & Scope */}
      {step === 3 && (
        <div className="space-y-4">
          <label className="text-xs font-bold text-purple-300 uppercase tracking-wider block">
            Step 3: Serialization & Scope Planning
          </label>

          <div className="space-y-2">
            {['Standalone Feature Novel', 'Trilogy / Multi-Book Arc', 'Ongoing Web Serial'].map((scope) => (
              <button
                key={scope}
                onClick={() => setAnswers({ ...answers, scope })}
                className={`w-full p-3 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${
                  answers.scope === scope
                    ? 'bg-purple-600/30 text-purple-200 border-purple-400 shadow-md'
                    : 'bg-slate-950/60 text-slate-400 border-white/10'
                }`}
              >
                <span>{scope}</span>
                {answers.scope === scope && <Check className="w-3.5 h-3.5 text-purple-400" />}
              </button>
            ))}
          </div>

          <div className="flex justify-between pt-2">
            <button onClick={() => setStep(2)} className="glass-button text-xs">Back</button>
            <button onClick={() => setStep(4)} className="glass-button glass-button-primary text-xs font-bold">
              Next: World Trajectory →
            </button>
          </div>
        </div>
      )}

      {/* Step 4: World Trajectory */}
      {step === 4 && (
        <div className="space-y-4">
          <label className="text-xs font-bold text-purple-300 uppercase tracking-wider block">
            Step 4: Overarching World Trajectory
          </label>

          <div className="space-y-2">
            {[
              'Pivotal Cataclysm (Meteor Extinction / Produce Act)',
              'Utopian Collapse & Technological Decay',
              'Macro Ascension / Qi Meridian Opening'
            ].map((traj) => (
              <button
                key={traj}
                onClick={() => setAnswers({ ...answers, trajectory: traj })}
                className={`w-full p-3 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${
                  answers.trajectory === traj
                    ? 'bg-purple-600/30 text-purple-200 border-purple-400 shadow-md'
                    : 'bg-slate-950/60 text-slate-400 border-white/10'
                }`}
              >
                <span>{traj}</span>
                {answers.trajectory === traj && <Check className="w-3.5 h-3.5 text-purple-400" />}
              </button>
            ))}
          </div>

          <div className="flex justify-between pt-2">
            <button onClick={() => setStep(3)} className="glass-button text-xs">Back</button>
            <button onClick={() => setStep(5)} className="glass-button glass-button-primary text-xs font-bold">
              Next: Review & Finalize →
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Review & Finalize */}
      {step === 5 && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 space-y-2">
            <h3 className="text-sm font-bold text-white">Diagnostic Blueprint Summary</h3>
            <p className="text-xs text-slate-300 font-mono">Seed: "{seed}"</p>
            <p className="text-xs text-purple-300 font-mono">Genre Blend: {selectedGenres.join(' + ')}</p>
            <p className="text-xs text-cyan-300 font-mono">Scope: {answers.scope}</p>
            <p className="text-xs text-amber-300 font-mono">Trajectory: {answers.trajectory}</p>
          </div>

          <button
            onClick={handleFinish}
            className="glass-button glass-button-primary w-full justify-center text-xs font-bold py-3 shadow-lg shadow-purple-600/50"
          >
            Confirm & Initialize Story Pipeline →
          </button>
        </div>
      )}
    </div>
  );
}
