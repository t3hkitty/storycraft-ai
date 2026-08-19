import React, { useState } from 'react';
import { LayoutGrid, Edit3, User, Image, Sparkles, AlertCircle, Plus, Check, FlipHorizontal, Trash2, RefreshCw, Wand2, X, BookOpen, Layers } from 'lucide-react';

export default function NotecardCorkboardStudio({ 
  seedIdea, 
  framework, 
  genre, 
  eras, 
  characters, 
  onUpdateCharacters, 
  manuscriptText, 
  onUpdateStoryTitle, 
  storyTitle,
  isLocked,
  onToggleLock
}) {
  const seed = seedIdea || 'Cindy likes pickles and wants to marry them';
  const [title, setTitle] = useState(storyTitle || 'The Obsidian Pickle Crisis');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [activeView, setActiveView] = useState('characters'); // Default to character view

  const [showGenModal, setShowGenModal] = useState(false);
  const [selectedRoleType, setSelectedRoleType] = useState('Antagonist Ex-Lover');
  const [selectedSpecies, setSelectedSpecies] = useState('Hominid / Human');
  const [customSpeciesInput, setCustomSpeciesInput] = useState('');
  const [customRoleInput, setCustomRoleInput] = useState('');
  const [isGeneratingChar, setIsGeneratingChar] = useState(false);

  const speciesOptions = [
    'Hominid / Human',
    'Feline / Cat-kin',
    'Alien / Extraterrestrial',
    'Produce / Living Artifact (Dill Pickle, etc.)',
    'Android / Cybernetic Mech',
    'Draconic / Mythic Beast',
    'Custom Species'
  ];

  const archetypeOptions = [
    'Antagonist Ex-Lover / Bitter Ex',
    'Protagonist / Lead',
    'Primary Antagonist / Authority',
    'Loyal Sidekick / Confidante',
    'Mentor / Ancient Scholar',
    'Foil / Mirror Rival',
    'Comedic Artifact Companion',
    'Custom Archetype'
  ];

  const activeEra = eras && eras.length > 0 ? eras[eras.length - 1] : null;
  const techContext = activeEra?.techTier || 'Mechs Everywhere / Cyberpunk';
  const magicContext = activeEra?.magicLevel || 'Qi Cultivation';

  // Index Notecards pinned to the Corkboard!
  const [cards, setCards] = useState([
    {
      id: 'nc1',
      act: 'Act 1 Scene 1',
      title: 'The Kitchen Announcement',
      pov: 'Cindy Mercer',
      wordGoal: 1500,
      flipped: false,
      synopsis: 'Cindy announces her engagement to Pickle Richard over breakfast. Her mother drops a plate in shock as President Vance’s decree blares on TV.',
      prerequisite: 'Before writing: Must establish Cindy’s seed premise, her mother’s opposition, and World Changeable #1 (President Vance’s ban).'
    },
    {
      id: 'nc2',
      act: 'Act 1 Scene 2',
      title: 'City Hall Injunction',
      pov: 'Cindy Mercer',
      wordGoal: 1800,
      flipped: false,
      synopsis: 'Cindy tries to register her marriage license at City Hall. Chief Officer Miller issues a formal produce marriage injunction.',
      prerequisite: 'Before writing: Must demonstrate the societal rules enforcing the Produce Marriage Act.'
    },
    {
      id: 'nc3',
      act: 'Act 2 Scene 3',
      title: 'The Violet Pulse Discovery',
      pov: 'Lyra (Scholar)',
      wordGoal: 2100,
      flipped: false,
      synopsis: 'Under UV light in Lyra’s lab, Pickle Richard glows with a magnetic pulse. They discover Richard holds encrypted government scandal data.',
      prerequisite: 'Before writing: Flip goal from passive reaction to active attack; reveal Pickle Richard’s secret pulse battery code.'
    }
  ]);

  const toggleFlipCard = (id) => {
    setCards(cards.map(c => c.id === id ? { ...c, flipped: !c.flipped } : c));
  };

  const toggleFlipCharacter = (id) => {
    onUpdateCharacters(characters.map(ch => ch.id === id ? { ...ch, flipped: !ch.flipped } : ch));
  };

  const handleUpdateCharacterField = (id, field, value) => {
    onUpdateCharacters(characters.map(ch => ch.id === id ? { ...ch, [field]: value } : ch));
  };

  const handleDeleteCharacter = (id) => {
    if (confirm("Delete this character index card from your story?")) {
      onUpdateCharacters(characters.filter(ch => ch.id !== id));
    }
  };

  const handleGenerateAICharacter = () => {
    setIsGeneratingChar(true);

    setTimeout(() => {
      const roleName = selectedRoleType === 'Custom Archetype' ? (customRoleInput || 'Rival Ex') : selectedRoleType;
      const speciesName = selectedSpecies === 'Custom Species' ? (customSpeciesInput || 'Hominid') : selectedSpecies;
      const newId = `c-${Date.now()}`;

      let generatedChar = {
        id: newId,
        name: 'Julian Vance-Sterling',
        role: roleName,
        species: speciesName,
        flipped: false,
        avatarBg: 'from-rose-600 to-amber-600',
        ghost: `Abandoned Cindy at the altar 2 years ago to marry into President Vance's inner syndicate; now regrets his choice as Cindy fights for Pickle Richard.`,
        want: `Enforce President Vance's decree to prove his loyalty while secretly trying to win Cindy back.`,
        need: `Confront his cowardice and stand against Vance's corruption.`,
        imageDesc: `Slick 30-year-old corporate lawyer in a tailored cybernetic suit with glowing brass cufflinks.`
      };

      if (roleName.includes('Mentor')) {
        generatedChar = {
          id: newId,
          name: 'Master Elder Chen',
          role: roleName,
          species: speciesName,
          flipped: false,
          avatarBg: 'from-emerald-600 to-teal-700',
          ghost: 'Lost his ancestral Qi cultivation sect during the 2045 Salt Harvest cataclysm.',
          want: 'Guide Cindy to unlock the subterranean magnetic pulse veins inside Pickle Richard.',
          need: 'Pass on his ancient knowledge to the next generation before the System collapses.',
          imageDesc: 'Weathered Qi master with silver hair, wearing high-tech embroidered robes and glowing meridian beads.'
        };
      }

      onUpdateCharacters([...characters, generatedChar]);
      setIsGeneratingChar(false);
      setShowGenModal(false);
    }, 900);
  };

  const handleSaveTitle = () => {
    setIsEditingTitle(false);
    if (onUpdateStoryTitle) onUpdateStoryTitle(title);
  };

  const getSpeciesBadge = (species) => {
    if (!species) return '👤 Hominid';
    if (species.includes('Feline')) return '🐱 Feline';
    if (species.includes('Alien')) return '🛸 Alien';
    if (species.includes('Produce')) return '🥒 Produce Artifact';
    if (species.includes('Android')) return '🤖 Cybernetic Mech';
    if (species.includes('Draconic')) return '🐉 Draconic';
    return `👤 ${species}`;
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Banner */}
      <div className="glass-panel p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-purple-500/30 bg-gradient-to-r from-purple-950/30 via-slate-900/60 to-cyan-950/30 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-600/30 text-purple-300 border border-purple-500/40 shadow-lg shadow-purple-900/40">
            <LayoutGrid className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              {isEditingTitle ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="glass-input text-base font-bold text-white py-1 px-2"
                  />
                  <button onClick={handleSaveTitle} className="glass-button glass-button-primary text-xs py-1 px-2">
                    <Check className="w-3.5 h-3.5" /> Save
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-white">{title}</h2>
                  <button onClick={() => setIsEditingTitle(true)} className="text-slate-400 hover:text-white">
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              )}
              <span className="badge badge-purple font-mono">{framework}</span>
            </div>
            <p className="text-xs text-slate-300">Index-card styled corkboard featuring species graphic avatars (Hominid, Feline, Alien, Produce) to give a face to every name!</p>
          </div>
        </div>

        {/* View Switcher & AI Generator Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveView('characters')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeView === 'characters' ? 'bg-purple-600/30 text-purple-200 border border-purple-400/40 shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-3.5 h-3.5" /> Character Index Cards ({characters.length})
          </button>
          <button
            onClick={() => setActiveView('corkboard')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeView === 'corkboard' ? 'bg-purple-600/30 text-purple-200 border border-purple-400/40 shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" /> Scene Index Cards ({cards.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: CHARACTER INDEX CARDS CORKBOARD */}
      {activeView === 'characters' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <User className="w-4 h-4 text-purple-400" />
              Index-Card Character Corkboard (Styled 3x5 Cards with Species Avatars)
            </h3>
            <button
              onClick={() => setShowGenModal(true)}
              className="glass-button glass-button-primary text-xs font-bold shadow-lg shadow-purple-600/40"
            >
              <Wand2 className="w-3.5 h-3.5" /> Generate Character (Hominid, Feline, Alien, etc.)
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-[#0f1420] border border-white/10 shadow-2xl min-h-[480px] grid grid-cols-1 md:grid-cols-3 gap-6 relative overflow-hidden"
               style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 0)', backgroundSize: '24px 24px' }}>
            
            {characters.map((char) => (
              <div
                key={char.id}
                className={`p-5 rounded-2xl border transition-all duration-300 transform shadow-2xl flex flex-col justify-between relative min-h-[340px] ${
                  char.flipped
                    ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-purple-950/90 border-purple-500/60 ring-2 ring-purple-400/40'
                    : 'bg-gradient-to-br from-slate-900/95 via-slate-950 to-slate-900/95 border-amber-500/30 hover:border-purple-400/60 hover:-translate-y-1'
                }`}
                style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '100% 20px' }}
              >
                {/* Red Pushpin Graphic Accent */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-rose-500 shadow-lg shadow-rose-900/80 border-2 border-white" />

                {!char.flipped ? (
                  /* FRONT OF INDEX CARD */
                  <div className="space-y-4">
                    {/* Index Card Header */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <div className="flex items-center gap-2 flex-1">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${char.avatarBg} text-white flex items-center justify-center font-bold text-sm shadow-md shrink-0 border border-white/20`}>
                          {char.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <input
                            type="text"
                            value={char.name}
                            onChange={(e) => handleUpdateCharacterField(char.id, 'name', e.target.value)}
                            className="glass-input text-xs font-bold text-white py-0.5 px-1.5"
                          />
                          <span className="badge badge-cyan text-[9px] font-mono mt-0.5 block">
                            {getSpeciesBadge(char.species)}
                          </span>
                        </div>
                      </div>

                      <button onClick={() => handleDeleteCharacter(char.id)} className="text-slate-500 hover:text-rose-400 ml-1">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-purple-300 font-semibold uppercase block">Role / Archetype:</label>
                      <input
                        type="text"
                        value={char.role}
                        onChange={(e) => handleUpdateCharacterField(char.id, 'role', e.target.value)}
                        className="glass-input text-xs font-mono text-purple-200 py-1 px-2"
                      />
                    </div>

                    {/* Graphic Portrait Description Concept */}
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-purple-500/20 space-y-1 shadow-inner">
                      <span className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                        <Image className="w-3 h-3 text-amber-400" /> Graphic Portrait Concept:
                      </span>
                      <textarea
                        rows={2}
                        value={char.imageDesc || 'Visual portrait description concept...'}
                        onChange={(e) => handleUpdateCharacterField(char.id, 'imageDesc', e.target.value)}
                        className="glass-input text-xs italic text-slate-200 py-1 px-2 border-0 bg-transparent focus:bg-slate-900"
                      />
                    </div>

                    <div 
                      onClick={() => toggleFlipCharacter(char.id)}
                      className="flex justify-between items-center text-[10px] text-slate-400 font-mono pt-2 border-t border-white/5 cursor-pointer hover:text-purple-300"
                    >
                      <span className="flex items-center gap-1">
                        <FlipHorizontal className="w-3 h-3 text-purple-400" /> Click to Flip Card
                      </span>
                      <span className="text-purple-300 font-bold">Front Side</span>
                    </div>
                  </div>
                ) : (
                  /* BACK OF INDEX CARD: Psychological Arc */
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-purple-500/20 pb-2 text-purple-300 font-bold text-xs uppercase tracking-wider">
                      <span>Psychological Arc & Wound</span>
                      <button onClick={() => toggleFlipCharacter(char.id)} className="text-[10px] text-slate-400 font-mono hover:text-white">Flip Back</button>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="text-[10px] text-amber-400 block font-semibold">Ghost / Internal Wound:</span>
                        <textarea
                          rows={2}
                          value={char.ghost}
                          onChange={(e) => handleUpdateCharacterField(char.id, 'ghost', e.target.value)}
                          className="glass-input text-xs text-slate-200 py-1 px-2"
                        />
                      </div>

                      <div>
                        <span className="text-[10px] text-cyan-400 block font-semibold">External Want:</span>
                        <textarea
                          rows={2}
                          value={char.want}
                          onChange={(e) => handleUpdateCharacterField(char.id, 'want', e.target.value)}
                          className="glass-input text-xs text-slate-200 py-1 px-2"
                        />
                      </div>

                      <div>
                        <span className="text-[10px] text-emerald-400 block font-semibold">Internal Need / Growth Arc:</span>
                        <textarea
                          rows={2}
                          value={char.need}
                          onChange={(e) => handleUpdateCharacterField(char.id, 'need', e.target.value)}
                          className="glass-input text-xs text-slate-200 py-1 px-2"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: SCENE INDEX CARDS CORKBOARD */}
      {activeView === 'corkboard' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Scene Index Corkboard
            </h3>
          </div>

          <div className="p-6 rounded-2xl bg-[#0f1420] border border-white/10 shadow-2xl min-h-[400px] grid grid-cols-1 md:grid-cols-3 gap-4"
               style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 0)', backgroundSize: '24px 24px' }}>
            {cards.map((card) => (
              <div key={card.id} className="p-5 rounded-2xl border bg-slate-900/90 border-white/15 space-y-3 shadow-xl relative"
                   style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '100% 20px' }}>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-rose-500 shadow-md border border-white" />
                <span className="badge badge-purple text-[10px] font-mono">{card.act}</span>
                <h4 className="font-bold text-white text-sm">{card.title}</h4>
                <p className="text-xs text-slate-300">{card.synopsis}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: AI CHARACTER GENERATOR (With Species Dropdown: Hominid, Feline, Alien, Produce) */}
      {showGenModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-panel p-6 max-w-md w-full border-purple-500/30 space-y-4 bg-slate-900/95 relative shadow-2xl">
            <button onClick={() => setShowGenModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30">
                <Wand2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Generate Character Index Card</h3>
                <p className="text-xs text-slate-400">Select Species & Role Archetype</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-cyan-300 block mb-1">Character Species / Graphic Type:</label>
                <select
                  value={selectedSpecies}
                  onChange={(e) => setSelectedSpecies(e.target.value)}
                  className="glass-input text-xs font-semibold text-cyan-200 bg-slate-950"
                >
                  {speciesOptions.map((s) => (
                    <option key={s} value={s} className="bg-slate-900 text-slate-200">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {selectedSpecies === 'Custom Species' && (
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Custom Species Name:</label>
                  <input
                    type="text"
                    placeholder="e.g. Cybernetic Shapeshifter"
                    value={customSpeciesInput}
                    onChange={(e) => setCustomSpeciesInput(e.target.value)}
                    className="glass-input text-xs"
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-purple-300 block mb-1">Character Archetype / Role:</label>
                <select
                  value={selectedRoleType}
                  onChange={(e) => setSelectedRoleType(e.target.value)}
                  className="glass-input text-xs font-semibold text-purple-200 bg-slate-950"
                >
                  {archetypeOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-slate-900 text-slate-200">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setShowGenModal(false)} className="glass-button text-xs">Cancel</button>
              <button
                onClick={handleGenerateAICharacter}
                disabled={isGeneratingChar}
                className="glass-button glass-button-primary text-xs font-bold"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingChar ? 'animate-spin' : ''}`} />
                Generate Index Card
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
