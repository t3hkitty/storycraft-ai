import React, { useState } from 'react';
import { Table, Plus, Download, ExternalLink, RefreshCw, Search } from 'lucide-react';

export default function GoogleSheetsMatrix() {
  const [activeTab, setActiveTab] = useState('characters');
  const [characters, setCharacters] = useState([
    { name: 'Kaelen Vance', role: 'Protagonist', ghost: 'Guilt over sister failure', want: 'Stop meteor impact', need: 'Accept vulnerability', status: 'Active' },
    { name: 'President Vance', role: 'Antagonist / Leader', ghost: 'Political scandal coverup', want: 'Maintain coalition power', need: 'Admit truth of beacon', status: 'Active' },
    { name: 'Lyra Mercer', role: 'Ally / Scholar', ghost: 'Exiled for forbidden research', want: 'Decode magnetic ley lines', need: 'Trust allies over books', status: 'Active' }
  ]);

  const [scenes, setScenes] = useState([
    { id: 'Sc 1', ch: 'Chapter 1', title: 'The Magnetic Distortion', view: 'Kaelen', wordCount: 1420, beat: 'Inciting Incident' },
    { id: 'Sc 2', ch: 'Chapter 1', title: 'Presidential Address', view: 'Vance', wordCount: 1850, beat: 'World Setup' },
    { id: 'Sc 3', ch: 'Chapter 2', title: 'Artifact Beacon Revelation', view: 'Lyra', wordCount: 2100, beat: 'Plot Turn 1' }
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-5 flex items-center justify-between border-emerald-500/20 bg-gradient-to-r from-emerald-950/20 via-slate-900/40 to-cyan-950/20">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30">
            <Table className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">Google Sheets Story Database Matrix</h2>
              <span className="badge badge-emerald font-mono">Live Google Sheets Sync</span>
            </div>
            <p className="text-xs text-slate-300">Spreadsheet view of your character arcs, scene inventory, word counts, and plot thread tracking.</p>
          </div>
        </div>

        <button 
          onClick={() => alert("Exporting current story matrix to Google Sheets...")}
          className="glass-button glass-button-primary text-xs"
        >
          <Download className="w-3.5 h-3.5" />
          Export to Google Sheets
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        <button
          onClick={() => setActiveTab('characters')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'characters' ? 'bg-emerald-600/30 text-emerald-200 border border-emerald-400/40' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Character Matrix ({characters.length})
        </button>
        <button
          onClick={() => setActiveTab('scenes')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'scenes' ? 'bg-emerald-600/30 text-emerald-200 border border-emerald-400/40' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Scene & Beat Outline ({scenes.length})
        </button>
      </div>

      {/* Table Content */}
      <div className="glass-panel p-4 overflow-x-auto border-white/10">
        {activeTab === 'characters' ? (
          <table className="w-full text-left text-xs text-slate-300 border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-emerald-400 uppercase font-mono text-[11px]">
                <th className="p-3">Character Name</th>
                <th className="p-3">Role</th>
                <th className="p-3">Internal Ghost / Wound</th>
                <th className="p-3">External Want</th>
                <th className="p-3">Internal Need</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {characters.map((c, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-slate-900/50">
                  <td className="p-3 font-bold text-white">{c.name}</td>
                  <td className="p-3"><span className="badge badge-purple">{c.role}</span></td>
                  <td className="p-3 text-slate-300">{c.ghost}</td>
                  <td className="p-3 text-cyan-300">{c.want}</td>
                  <td className="p-3 text-emerald-300">{c.need}</td>
                  <td className="p-3"><span className="badge badge-emerald">{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left text-xs text-slate-300 border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-cyan-400 uppercase font-mono text-[11px]">
                <th className="p-3">Scene ID</th>
                <th className="p-3">Chapter</th>
                <th className="p-3">Scene Title</th>
                <th className="p-3">POV Character</th>
                <th className="p-3">Word Goal</th>
                <th className="p-3">Structural Beat</th>
              </tr>
            </thead>
            <tbody>
              {scenes.map((s, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-slate-900/50">
                  <td className="p-3 font-mono text-purple-300">{s.id}</td>
                  <td className="p-3 font-semibold text-white">{s.ch}</td>
                  <td className="p-3 text-slate-200">{s.title}</td>
                  <td className="p-3 text-cyan-300">{s.view}</td>
                  <td className="p-3 font-mono text-emerald-300">{s.wordCount} words</td>
                  <td className="p-3"><span className="badge badge-amber">{s.beat}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
