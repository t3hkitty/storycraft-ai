import React, { useState } from 'react';
import { Globe, Calendar, Crown, Zap, Shield, Plus, Edit2, Check, AlertTriangle, Trash2, X, Sparkles, TrendingUp, HelpCircle, RefreshCw, MessageSquare } from 'lucide-react';

export default function WorldBibleTimeline({ trajectory, eras, onUpdateEras, onNextStep }) {
  const magicSystemOptions = [
    { label: 'Harry Potter-esque Incantation Magic (Wand/Spell-based, Magical Academies)', value: 'Harry Potter-esque Incantation Magic' },
    { label: 'Xianxia / Qi Cultivation (Dantian, Meridian Channels, Realm Ascension)', value: 'Xianxia / Qi Cultivation' },
    { label: 'LitRPG / System-Governed (Status Screens, Skill Trees, Level-Ups, Classes)', value: 'LitRPG / System-Governed' },
    { label: 'Hard Magic / Elemental Laws (Thermodynamics, Alchemy, Equivalent Exchange)', value: 'Hard Magic / Elemental Laws' },
    { label: 'Cybernetic / Technological Augmentation (Neural Implants, Nano-Augs)', value: 'Cybernetic / Tech Augmentation' },
    { label: 'Dormant / Low Magic Realism (Subtle Miracles, Forgotten Ancient Relics)', value: 'Dormant / Low Magic Realism' },
    { label: 'Custom Power System', value: 'Custom Power System' }
  ];

  const techTierOptions = [
    'Primitive & Stone Age (Teepees, Mud/Stone Huts, Bone Tools, Fire Pits)',
    'Bronze & Iron Age (Walled Castles, Blacksmithing, Siege Engines)',
    'Steampunk & Clockwork (Coal Power, Airships, Mechanical Automata)',
    'Industrial & Electrical Age (Railroads, Factories, Telegraphs)',
    'Modern & Digital Era (Smartphones, Global Internet, Nuclear Power)',
    'Cyberpunk & Mech Era (Mechs Everywhere, Neural Implants, Holograms)',
    'Post-Scarcity Space Era (Dyson Spheres, Starships, Matter Synthesizers)'
  ];

  const socialStructureOptions = [
    'Tribal Encampments & Nomadic Clans',
    'Feudal Monarchy & Dynastic Empires',
    'Corporate Megacorps & Oligarchy',
    'Military Junta & Martial Dictatorship',
    'AI-Governed Technocracy',
    'Democratic Republic & Council Representative'
  ];

  const devStageOptions = [
    'Primordial / Pre-Civilization',
    'Early Agrarian & Dynastic Unification',
    'Industrial Steam & Mechanical Age',
    'Transition Era: Awakening of Qi / Mana',
    'Peak Qi Cultivation / High Magical Realm',
    'System Awakening: LitRPG Status Integration',
    'Post-Cataclysm Reconstruction & Space Age'
  ];

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEraId, setEditingEraId] = useState(null);
  const [activeTransitionTab, setActiveTransitionTab] = useState(0);

  // Socratic Epoch Transition Questions State!
  const [transitionQuestions, setTransitionQuestions] = useState([
    {
      id: 'tq1',
      fromEra: 'Pre-Impact Mesozoic Epoch',
      toEra: 'Age of Kings & Qi Cultivation Dynasties',
      question: 'What macro cataclysm or subterranean discovery triggered the shift from primordial dinosaurs to Qi cultivation dynasties?',
      options: [
        'Option A: The Chicxulub meteor strike embedded dense magnetic mana veins into the crust, which medieval alchemists later unearthed.',
        'Option B: Ancient dinosaur dragons possessed primitive dantian cores that crystallized into underground cultivation crystals.',
        'Option C: A secret order of steam engineers accidentally tapped into volcanic ley lines, unlocking ambient Qi.'
      ],
      selectedOption: 0,
      customAnswer: 'The Chicxulub meteor strike embedded dense magnetic mana veins into the crust, which medieval alchemists later unearthed.'
    },
    {
      id: 'tq2',
      fromEra: 'Age of Kings & Qi Cultivation Dynasties',
      toEra: 'Modern System-Governed Crisis Era',
      question: 'How did President Vance and corporate megacorps industrialize Qi cultivation into a System-Governed LitRPG state with Mechs Everywhere?',
      options: [
        'Option A: President Vance passed the Produce & Status Act, converting natural Qi meridians into regulated digital status screens and mech fuel.',
        'Option B: A secondary meteor alignment disrupted natural dantian cultivation, forcing citizens to rely on cybernetic neural implants.',
        'Option C: The Great Fermentation Crisis blighted natural crops, giving rise to corporate produce monopolies.'
      ],
      selectedOption: 0,
      customAnswer: 'President Vance passed the Produce & Status Act, converting natural Qi meridians into regulated digital status screens and mech fuel.'
    }
  ]);

  const [newEra, setNewEra] = useState({
    name: '',
    timeframe: '',
    ruler: '',
    cataclysm: '',
    techTier: 'Primitive & Stone Age (Teepees, Mud/Stone Huts, Bone Tools, Fire Pits)',
    socialStructure: 'Tribal Encampments & Nomadic Clans',
    magicLevel: 'Harry Potter-esque Incantation Magic',
    devStage: 'Transition Era: Awakening of Qi / Mana',
    transitionVector: '',
    notes: ''
  });

  const [editFormData, setEditFormData] = useState({
    name: '',
    timeframe: '',
    ruler: '',
    cataclysm: '',
    techTier: 'Primitive & Stone Age (Teepees, Mud/Stone Huts, Bone Tools, Fire Pits)',
    socialStructure: 'Tribal Encampments & Nomadic Clans',
    magicLevel: 'Harry Potter-esque Incantation Magic',
    devStage: 'Transition Era: Awakening of Qi / Mana',
    transitionVector: '',
    notes: ''
  });

  const handleAddEraSubmit = (e) => {
    e.preventDefault();
    if (!newEra.name.trim()) return;

    const created = {
      ...newEra,
      id: `e-${Date.now()}`
    };

    onUpdateEras([...eras, created]);
    setNewEra({
      name: '',
      timeframe: '',
      ruler: '',
      cataclysm: '',
      techTier: 'Primitive & Stone Age (Teepees, Mud/Stone Huts, Bone Tools, Fire Pits)',
      socialStructure: 'Tribal Encampments & Nomadic Clans',
      magicLevel: 'Harry Potter-esque Incantation Magic',
      devStage: 'Transition Era: Awakening of Qi / Mana',
      transitionVector: '',
      notes: ''
    });
    setShowAddForm(false);
  };

  const handleStartEdit = (era) => {
    setEditingEraId(era.id);
    setEditFormData({ ...era });
  };

  const handleSaveEdit = (id) => {
    onUpdateEras(eras.map(e => e.id === id ? { ...editFormData, id } : e));
    setEditingEraId(null);
  };

  const handleDeleteEra = (id) => {
    if (confirm("Are you sure you want to delete this historical epoch?")) {
      onUpdateEras(eras.filter(e => e.id !== id));
    }
  };

  const handleSelectTransitionOption = (idx, optIdx) => {
    setTransitionQuestions(transitionQuestions.map((tq, i) => {
      if (i === idx) {
        return {
          ...tq,
          selectedOption: optIdx,
          customAnswer: tq.options[optIdx]
        };
      }
      return tq;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-purple-500/20 bg-gradient-to-r from-purple-950/20 via-slate-900/40 to-amber-950/20 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30">
            <Globe className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">Dynamic World Bible: Eras & Guided Epoch Transitions</h2>
              <span className="badge badge-amber font-mono">Trajectory: {trajectory || 'Pivotal Cataclysm'}</span>
            </div>
            <p className="text-xs text-slate-300">Guided Socratic transition questions ensure smooth shifts between primitive, Qi cultivation, and mech eras.</p>
          </div>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="glass-button glass-button-primary text-xs font-bold shrink-0"
        >
          <Plus className="w-4 h-4" />
          {showAddForm ? 'Close Add Form' : 'Add Historical Epoch'}
        </button>
      </div>

      {/* SECTION: GUIDED SOCRATIC EPOCH TRANSITION WIZARD */}
      <div className="glass-panel p-5 space-y-4 border-purple-500/30 bg-slate-900/80 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-purple-400" />
            <h3 className="text-sm font-bold text-white">Guided Socratic Epoch Transition Journey</h3>
          </div>
          <span className="badge badge-cyan font-mono text-xs">Smooth Transition Pipeline</span>
        </div>

        {/* Transition Question Tabs */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          {transitionQuestions.map((tq, i) => (
            <button
              key={tq.id}
              onClick={() => setActiveTransitionTab(i)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTransitionTab === i
                  ? 'bg-purple-600/30 text-purple-200 border border-purple-400/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
              Transition #{i + 1}: {tq.fromEra.substring(0, 15)}... → {tq.toEra.substring(0, 15)}...
            </button>
          ))}
        </div>

        {/* Active Transition Question Details */}
        {transitionQuestions[activeTransitionTab] && (
          <div className="space-y-4 bg-slate-950/60 p-4 rounded-xl border border-purple-500/20">
            <div className="space-y-1">
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">
                Guided Socratic Transition Question:
              </span>
              <p className="text-xs font-semibold text-white leading-relaxed">
                "{transitionQuestions[activeTransitionTab].question}"
              </p>
            </div>

            {/* 3 AI Generated Options */}
            <div className="space-y-2">
              <span className="text-[11px] text-slate-300 font-semibold block">Select an AI-Generated Transition Path (or Edit Inline):</span>
              {transitionQuestions[activeTransitionTab].options.map((opt, optIdx) => (
                <button
                  key={optIdx}
                  onClick={() => handleSelectTransitionOption(activeTransitionTab, optIdx)}
                  className={`w-full p-3 rounded-xl border text-xs font-medium text-left transition-all flex items-start gap-2.5 ${
                    transitionQuestions[activeTransitionTab].selectedOption === optIdx
                      ? 'bg-purple-600/30 text-purple-200 border-purple-400 shadow-md ring-1 ring-purple-400/30'
                      : 'bg-slate-900/60 text-slate-400 border-white/10 hover:border-white/20'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                    transitionQuestions[activeTransitionTab].selectedOption === optIdx ? 'bg-purple-500 border-white text-white' : 'border-slate-500 text-slate-400'
                  }`}>
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="leading-relaxed">{opt}</span>
                </button>
              ))}
            </div>

            {/* Editable Custom Transition Output */}
            <div>
              <label className="text-[11px] font-semibold text-purple-300 block mb-1">
                Active Transition Narrative (Fully Editable):
              </label>
              <textarea
                rows={2}
                value={transitionQuestions[activeTransitionTab].customAnswer}
                onChange={(e) => {
                  const val = e.target.value;
                  setTransitionQuestions(transitionQuestions.map((tq, i) => i === activeTransitionTab ? { ...tq, customAnswer: val } : tq));
                }}
                className="glass-input text-xs leading-relaxed"
              />
            </div>
          </div>
        )}
      </div>

      {/* Add New Era Form */}
      {showAddForm && (
        <form onSubmit={handleAddEraSubmit} className="glass-panel p-5 space-y-4 border-purple-500/40 bg-slate-900/90 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-purple-400" />
              Create New Historical Epoch / Era
            </h3>
            <button type="button" onClick={() => setShowAddForm(false)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Epoch Name *</label>
              <input
                type="text"
                placeholder="e.g. Post-Impact Renaissance"
                value={newEra.name}
                onChange={(e) => setNewEra({ ...newEra, name: e.target.value })}
                className="glass-input text-xs"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Timeframe</label>
              <input
                type="text"
                placeholder="e.g. 2050 CE - 2100 CE"
                value={newEra.timeframe}
                onChange={(e) => setNewEra({ ...newEra, timeframe: e.target.value })}
                className="glass-input text-xs"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-cyan-300 block mb-1">Technology Tier & Infrastructure</label>
              <select
                value={newEra.techTier}
                onChange={(e) => setNewEra({ ...newEra, techTier: e.target.value })}
                className="glass-input text-xs font-medium text-cyan-200 bg-slate-950"
              >
                {techTierOptions.map((t) => (
                  <option key={t} value={t} className="bg-slate-900 text-slate-200">
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-purple-300 block mb-1">Social & Governance Structure</label>
              <select
                value={newEra.socialStructure}
                onChange={(e) => setNewEra({ ...newEra, socialStructure: e.target.value })}
                className="glass-input text-xs font-medium text-purple-200 bg-slate-950"
              >
                {socialStructureOptions.map((s) => (
                  <option key={s} value={s} className="bg-slate-900 text-slate-200">
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-purple-300 block mb-1">Magic / Power System</label>
              <select
                value={newEra.magicLevel}
                onChange={(e) => setNewEra({ ...newEra, magicLevel: e.target.value })}
                className="glass-input text-xs font-medium text-purple-200 bg-slate-950"
              >
                {magicSystemOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-slate-900 text-slate-200">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-300 block mb-1">Ruling President / Leader</label>
              <input
                type="text"
                placeholder="e.g. President Vance"
                value={newEra.ruler}
                onChange={(e) => setNewEra({ ...newEra, ruler: e.target.value })}
                className="glass-input text-xs"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowAddForm(false)} className="glass-button text-xs">
              Cancel
            </button>
            <button type="submit" className="glass-button glass-button-primary text-xs font-bold">
              Save Era to World Bible
            </button>
          </div>
        </form>
      )}

      {/* Epochs Timeline List */}
      <div className="space-y-4">
        {eras.map((era, index) => {
          const isEditing = editingEraId === era.id;

          return (
            <div key={era.id} className="glass-panel p-5 space-y-3 border-white/10 hover:border-purple-500/30 transition-all bg-slate-900/60">
              {isEditing ? (
                <div className="space-y-3 border-l-2 border-purple-500 pl-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-sm">Edit Era: {era.name}</h4>
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleSaveEdit(era.id)} className="glass-button glass-button-primary text-xs font-bold">
                        <Check className="w-3.5 h-3.5" /> Save Changes
                      </button>
                      <button onClick={() => setEditingEraId(null)} className="glass-button text-xs">
                        Cancel
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={editFormData.name}
                      onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                      className="glass-input text-xs"
                    />
                    <select
                      value={editFormData.techTier}
                      onChange={(e) => setEditFormData({ ...editFormData, techTier: e.target.value })}
                      className="glass-input text-xs bg-slate-950 font-medium text-cyan-200"
                    >
                      {techTierOptions.map((t) => (
                        <option key={t} value={t} className="bg-slate-900 text-slate-200">{t}</option>
                      ))}
                    </select>
                    <select
                      value={editFormData.magicLevel}
                      onChange={(e) => setEditFormData({ ...editFormData, magicLevel: e.target.value })}
                      className="glass-input text-xs bg-slate-950 font-medium text-purple-200"
                    >
                      {magicSystemOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-slate-900 text-slate-200">{opt.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-purple-600/30 border border-purple-500/40 text-purple-300 font-mono text-xs flex items-center justify-center font-bold">
                        {index + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-white">{era.name}</h3>
                          <span className="badge badge-cyan text-[10px] font-mono">{era.socialStructure}</span>
                        </div>
                        <span className="text-xs text-purple-300 font-mono flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {era.timeframe}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button onClick={() => handleStartEdit(era)} className="glass-button text-xs py-1 px-2.5">
                        <Edit2 className="w-3 h-3 text-purple-300" /> Edit
                      </button>
                      <button onClick={() => handleDeleteEra(era.id)} className="glass-button text-xs py-1 px-2 text-rose-400 hover:border-rose-400">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-1 text-xs">
                    <div className="bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
                      <span className="text-[10px] text-cyan-300 font-semibold block">Technology Tier:</span>
                      <span className="text-slate-200 font-medium">{era.techTier || era.techLevel}</span>
                    </div>

                    <div className="bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
                      <span className="text-[10px] text-amber-300 font-semibold block">Ruler & Governance:</span>
                      <span className="text-slate-200 font-medium">{era.ruler} ({era.socialStructure})</span>
                    </div>

                    <div className="bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
                      <span className="text-[10px] text-rose-300 font-semibold block">Cataclysm Event:</span>
                      <span className="text-slate-200 font-medium">{era.cataclysm}</span>
                    </div>

                    <div className="bg-slate-950/50 p-2.5 rounded-xl border border-white/5">
                      <span className="text-[10px] text-purple-300 font-semibold block">Magic / Power System:</span>
                      <span className="text-purple-200 font-medium">{era.magicLevel}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Prominent Next Step Action Card */}
      <div className="glass-panel p-5 bg-gradient-to-r from-purple-900/40 via-slate-900/60 to-indigo-900/40 border-purple-500/40 flex items-center justify-between shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Check className="w-4 h-4" /> Layer 2 Guided Epoch Transitions Configured
          </div>
          <p className="text-sm font-semibold text-white">Ready to generate grounded Socratic questions for your story?</p>
        </div>

        {onNextStep && (
          <button
            onClick={onNextStep}
            className="glass-button glass-button-primary text-sm px-5 py-2.5 shadow-lg shadow-purple-600/50 font-bold"
          >
            Next Step: Layer 3 Gemini Socratic Guide →
          </button>
        )}
      </div>
    </div>
  );
}
