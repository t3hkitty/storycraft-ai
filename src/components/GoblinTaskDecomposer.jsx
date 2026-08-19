import React, { useState } from 'react';
import { Sliders, RefreshCw, CheckSquare, Plus, Edit3, Trash2, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';

export default function GoblinTaskDecomposer({ framework, seedIdea, genre, eras, characters, socraticAnswers, onNextStep }) {
  const seed = seedIdea || 'Cindy likes pickles and wants to marry them';
  const [spiciness, setSpiciness] = useState(3);
  const [isGenerating, setIsGenerating] = useState(false);
  const [syncedToTasks, setSyncedToTasks] = useState(false);

  const activeEra = eras && eras.length > 0 ? eras[eras.length - 1] : null;
  const techContext = activeEra?.techTier || 'Mechs Everywhere / Cyberpunk';
  const magicContext = activeEra?.magicLevel || 'Qi Cultivation';

  // Tasks are 100% editable inline!
  const [tasks, setTasks] = useState([
    { id: 't1', title: 'Draft Scene 1: Introduce Cindy & Pickle Richard at breakfast table', estMinutes: 20, done: true },
    { id: 't2', title: `Establish World Tech (${techContext.substring(0, 25)}...) & Produce Act in Scene 1`, estMinutes: 15, done: false },
    { id: 't3', title: 'Write City Hall Injunction obstacle where Officer Miller denies marriage license', estMinutes: 30, done: false },
    { id: 't4', title: `Introduce Magic System (${magicContext}) during Lyra's laboratory analysis`, estMinutes: 25, done: false },
    { id: 't5', title: 'Draft Act 3 Gala Showdown climax & resolve Cindy’s internal wound', estMinutes: 45, done: false }
  ]);

  const handleRegenerateTasks = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const charNames = characters ? characters.map(c => c.name).join(', ') : 'Cindy, Richard';
      
      const newTasksList = [
        { id: `t-${Date.now()}-1`, title: `[Spiciness ${spiciness}] Outline opening beat featuring ${charNames}`, estMinutes: 15, done: false },
        { id: `t-${Date.now()}-2`, title: `Draft conflict with ${activeEra?.ruler || 'President Vance'} under ${techContext.substring(0, 20)}...`, estMinutes: 25, done: false },
        { id: `t-${Date.now()}-3`, title: `Incorporate Socratic Wound: "${socraticAnswers?.character_wound ? socraticAnswers.character_wound.substring(0, 30) : 'Altar betrayal'}"`, estMinutes: 30, done: false },
        { id: `t-${Date.now()}-4`, title: `Draft Climax Reversal using ${magicContext}`, estMinutes: 40, done: false }
      ];

      setTasks(newTasksList);
      setIsGenerating(false);
    }, 800);
  };

  const handleToggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const handleUpdateTaskTitle = (id, newTitle) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, title: newTitle } : t));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleAddTask = () => {
    setTasks([...tasks, {
      id: `t-${Date.now()}`,
      title: 'New Story Micro-Task Beat',
      estMinutes: 15,
      done: false
    }]);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="glass-panel p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-amber-500/30 bg-gradient-to-r from-amber-950/30 via-slate-900/50 to-purple-950/30 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-600/30 text-amber-300 border border-amber-500/40 shadow-lg shadow-amber-900/40">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">Story Goblin Micro-Task Outliner</h2>
              <span className="badge badge-amber font-mono">Inherits Upstream Context</span>
            </div>
            <p className="text-xs text-slate-300">Decomposes your story into digestible micro-actions with full inline editing and Google Tasks sync.</p>
          </div>
        </div>

        {/* Spiciness & Re-gen Controls */}
        <div className="flex items-center gap-3">
          <div className="bg-slate-900/80 px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs font-semibold text-slate-300">Goblin Spiciness:</span>
            <input
              type="range"
              min="1"
              max="5"
              value={spiciness}
              onChange={(e) => setSpiciness(parseInt(e.target.value))}
              className="w-20 accent-amber-500 cursor-pointer"
            />
            <span className="text-xs font-bold text-amber-400 font-mono">Lvl {spiciness}</span>
          </div>

          <button
            onClick={handleRegenerateTasks}
            disabled={isGenerating}
            className="glass-button glass-button-primary text-xs font-bold"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            Re-generate Tasks
          </button>
        </div>
      </div>

      {/* Task List (100% Inline Editable) */}
      <div className="glass-panel p-5 space-y-4 border-white/10 bg-slate-900/60">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-amber-400" />
            Story Micro-Task Checklist ({tasks.filter(t => t.done).length} / {tasks.length} Completed)
          </h3>

          <div className="flex items-center gap-2">
            <button onClick={handleAddTask} className="glass-button text-xs py-1 px-2.5">
              <Plus className="w-3.5 h-3.5 text-amber-400" /> Add Task
            </button>
            <button
              onClick={() => {
                setSyncedToTasks(true);
                alert("Synced micro-tasks to Google Tasks!");
              }}
              className="glass-button text-xs py-1 px-2.5 border-amber-500/30 text-amber-300"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Sync Google Tasks
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {tasks.map((t) => (
            <div
              key={t.id}
              className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                t.done
                  ? 'bg-slate-950/40 border-white/5 opacity-60'
                  : 'bg-slate-950/80 border-white/10 hover:border-amber-500/30'
              }`}
            >
              <div className="flex items-center gap-3 flex-1">
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => handleToggleTask(t.id)}
                  className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                />
                
                {/* Inline Editable Task Title */}
                <input
                  type="text"
                  value={t.title}
                  onChange={(e) => handleUpdateTaskTitle(t.id, e.target.value)}
                  className={`glass-input text-xs py-1 px-2 flex-1 ${t.done ? 'line-through text-slate-500' : 'text-slate-200'}`}
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="badge badge-amber text-[10px] font-mono">{t.estMinutes} mins</span>
                <button onClick={() => handleDeleteTask(t.id)} className="text-slate-500 hover:text-rose-400">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prominent Next Step Action Card */}
      <div className="glass-panel p-5 bg-gradient-to-r from-amber-900/30 via-slate-900/60 to-purple-900/40 border-amber-500/40 flex items-center justify-between shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <CheckCircle2 className="w-4 h-4" /> Layer 5 Micro-Tasks Defined
          </div>
          <p className="text-sm font-semibold text-white">Ready to view your Scrivener-style corkboard notecards?</p>
        </div>

        {onNextStep && (
          <button
            onClick={onNextStep}
            className="glass-button glass-button-primary text-sm px-5 py-2.5 shadow-lg shadow-amber-600/50 font-bold"
          >
            Next Step: Layer 6 Corkboard & Character Cards →
          </button>
        )}
      </div>
    </div>
  );
}
