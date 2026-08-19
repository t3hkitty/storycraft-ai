import React, { useState } from 'react';
import { Users, Plus, Edit2, ShieldAlert, Heart, Zap, RefreshCw, Sparkles } from 'lucide-react';

export default function CharacterRelationshipMatrix({ seedIdea }) {
  const seed = seedIdea || 'Cindy likes pickles and wants to marry them';

  const [relationships, setRelationships] = useState([
    {
      id: 'r1',
      charA: 'Cindy Mercer',
      charB: 'Pickle Richard',
      type: 'Emotional Anchor / Beloved fiancé',
      conflict: 'One is a human, the other is a jar of dill pickles containing secret pulse battery data.',
      status: 'Intense Bond / Absurdist Romance'
    },
    {
      id: 'r2',
      charA: 'Cindy Mercer',
      charB: 'President Vance',
      type: 'Political Opponent / Legal Threat',
      conflict: 'President Vance’s Produce Act outlaws non-human marriage to cover up his harvest scandal.',
      status: 'Active Enmity'
    },
    {
      id: 'r3',
      charA: 'Cindy Mercer',
      charB: 'Lyra Mercer (Sister / Scholar)',
      type: 'Reluctant Ally / Confidante',
      conflict: 'Lyra supports Cindy but fears the government raid if Pickle Richard’s pulse data leaks.',
      status: 'Supportive Family'
    }
  ]);

  const [newRel, setNewRel] = useState({ charA: '', charB: '', type: '', conflict: '', status: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddRelationship = (e) => {
    e.preventDefault();
    if (!newRel.charA || !newRel.charB) return;

    setRelationships([...relationships, { ...newRel, id: `r-${Date.now()}` }]);
    setNewRel({ charA: '', charB: '', type: '', conflict: '', status: '' });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 via-slate-900/50 to-purple-950/30 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-900/40">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">Character & Faction Relationship Matrix</h2>
              <span className="badge badge-cyan font-mono">Modular Character Dynamics</span>
            </div>
            <p className="text-xs text-slate-300">Tracks interpersonal tensions, alliances, and dynamic conflicts between key characters.</p>
          </div>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="glass-button glass-button-primary text-xs font-bold shrink-0"
        >
          <Plus className="w-4 h-4" />
          {showAddForm ? 'Close Add Form' : 'Add Character Relationship'}
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <form onSubmit={handleAddRelationship} className="glass-panel p-5 space-y-4 border-cyan-500/40 bg-slate-900/90 shadow-2xl">
          <h3 className="text-sm font-bold text-white">Define New Character Relationship Beat</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Character A (e.g. Cindy)"
              value={newRel.charA}
              onChange={(e) => setNewRel({ ...newRel, charA: e.target.value })}
              className="glass-input text-xs"
              required
            />
            <input
              type="text"
              placeholder="Character B (e.g. President Vance)"
              value={newRel.charB}
              onChange={(e) => setNewRel({ ...newRel, charB: e.target.value })}
              className="glass-input text-xs"
              required
            />
            <input
              type="text"
              placeholder="Relationship Type (e.g. Rivals / Secret Allies)"
              value={newRel.type}
              onChange={(e) => setNewRel({ ...newRel, type: e.target.value })}
              className="glass-input text-xs"
            />
            <input
              type="text"
              placeholder="Core Dynamic Tension / Conflict"
              value={newRel.conflict}
              onChange={(e) => setNewRel({ ...newRel, conflict: e.target.value })}
              className="glass-input text-xs"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowAddForm(false)} className="glass-button text-xs">
              Cancel
            </button>
            <button type="submit" className="glass-button glass-button-primary text-xs font-bold">
              Save Relationship Beat
            </button>
          </div>
        </form>
      )}

      {/* Relationship Cards Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relationships.map((rel) => (
          <div key={rel.id} className="glass-panel p-5 space-y-3 border-white/10 hover:border-cyan-500/40 transition-all bg-slate-900/70">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm">{rel.charA}</span>
                <span className="text-cyan-400 font-bold font-mono">↔</span>
                <span className="font-bold text-white text-sm">{rel.charB}</span>
              </div>
            </div>

            <span className="badge badge-purple text-[10px] font-mono">{rel.type}</span>

            <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-950/50 p-3 rounded-lg border border-white/5">
              "{rel.conflict}"
            </p>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>Status: <strong className="text-emerald-400">{rel.status}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
