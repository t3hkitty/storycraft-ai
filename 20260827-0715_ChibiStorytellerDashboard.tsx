import React, { useState, useEffect, useRef } from 'react';
import { useStorytellerState, StorytellerConfig } from '../state/storytellerState';
import { LoreCompiler, CharacterEntity, LoreTimeline } from '../engine/LoreCompiler';

export const ChibiStorytellerDashboard: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const { config, setConfig } = useStorytellerState();
  const [activeTab, setActiveTab] = useState<'editor' | 'bible' | 'audio' | 'faq' | 'changelog'>('editor');
  
  // Status feedback toast
  const [toast, setToast] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // State elements
  const [characters, setCharacters] = useState<CharacterEntity[]>([
    { id: '1', name: 'Fabi', role: 'PROTAG', hairStyle: 'fluffy pink curls', eyeColor: 'sakura violet', keyTrait: 'unapologetic tea-brewer' },
    { id: '2', name: 'Loki', role: 'DEUTER', hairStyle: 'messy jet black', eyeColor: 'bramble amber', keyTrait: 'grumpy map-maker' },
    { id: '3', name: 'Vance', role: 'ANTAG', hairStyle: 'sterile silver pompadour', eyeColor: 'cold iron', keyTrait: 'corporate produce czar' }
  ]);

  const [timelines, setTimeline] = useState<LoreTimeline[]>([
    { epochName: 'Mesozoic Dinosaurs', timeframe: 'Pre-Impact Era', rulingLeader: 'None', magicSystem: 'low-magic', developmentLevel: 'Primordial', transitionVector: 'Awakening of subterranean Qi as a giant meteor hits' },
    { epochName: 'Qi Cultivation Dynasty', timeframe: '1200 CE – 1800 CE', rulingLeader: 'Emperor Chen', magicSystem: 'cultivation', developmentLevel: 'Peak Qi Cultivation', transitionVector: 'Subterranean leylines tapped by steam engines' },
    { epochName: 'Quantum Mechs Age', timeframe: '2026 CE', rulingLeader: 'President Vance', magicSystem: 'system', developmentLevel: 'System Awakening: LitRPG', transitionVector: 'Corporate consolidation of power system' }
  ]);

  // Editor prose state
  const [rawProse, setRawProse] = useState<string>(
    "The rain was falling heavily in Mapleberry. @PROTAG:hair whipped around her face, her @PROTAG:eyes locked onto @DEUTER. " +
    "He stood there with his @DEUTER:hair dripping wet. 'Vance literally unleashed a mountain lion in the sector,' he warned. " +
    "She deflected with a joke and threw the relic away."
  );
  
  const [compiledProse, setCompiledProse] = useState<string>('');
  const [remakeResult, setRemakeResult] = useState<{ original: string; remade: string; variableFlipped: string } | null>(null);

  // Audio Loops mixer status
  const [bpm, setBpm] = useState<number>(90);
  const [stemsActive, setStemsActive] = useState({ track1: true, track2: true, track3: false, track4: true });

  // Escape key & Click Outside Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Run initial compilation
  useEffect(() => {
    runCompilation();
  }, [rawProse, characters, config.folkloreMode, config.homophoneGuard]);

  const runCompilation = () => {
    const compiler = new LoreCompiler(characters, timelines);
    const compiled = compiler.compileManuscript(rawProse, {
      folkloreMode: config.folkloreMode,
      oneShadeOff: false,
      homophoneGuard: config.homophoneGuard
    });
    setCompiledProse(compiled);
  };

  const handleOneShadeOffTrigger = () => {
    const compiler = new LoreCompiler(characters, timelines);
    // Pin first to make the shade output look fully resolved
    const pinnedText = compiler.pinRoleTokens(rawProse);
    const cleanText = config.homophoneGuard ? compiler.resolvePhoneticGuard(pinnedText) : pinnedText;
    const result = compiler.remakeOneShadeOff(cleanText);
    setRemakeResult(result);
    triggerToast("Parallel multiverse shade generated! 🌀");
  };

  // Guided socratic character generator
  const generateRandomCharacter = (archetype: string) => {
    const names = ['Barnaby', 'Cleo', 'Bartholomew', 'Suki', 'Gaston'];
    const eyes = ['bioluminescent cyan', 'glowing gold', 'warm hazel', 'cloudy slate'];
    const hairs = ['asymmetric neon spikes', 'silky braided locks', 'curly mohawk', 'bedhead fuzz'];
    const traits = ['secret pastry thief', 'over-cautious chronomancer', 'ex-cultist librarian', 'anxious blacksmith'];
    
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomEyes = eyes[Math.floor(Math.random() * eyes.length)];
    const randomHair = hairs[Math.floor(Math.random() * hairs.length)];
    const randomTrait = traits[Math.floor(Math.random() * traits.length)];

    const newChar: CharacterEntity = {
      id: String(characters.length + 1),
      name: `${randomName} (${archetype})`,
      role: 'EXTRA',
      hairStyle: randomHair,
      eyeColor: randomEyes,
      keyTrait: randomTrait
    };

    setCharacters([...characters, newChar]);
    triggerToast(`Co-op Extra generated: ${randomName}! 🐾`);
  };

  // Palette style specs
  const palette = {
    bubblegum: { bg: 'bg-[#FFF5F7]', text: 'text-[#611A24]', accent: 'bg-[#FF69B4]', border: 'border-[#FFB7C5]', hover: 'hover:bg-[#FFF0F2]', textAccent: 'text-[#FF69B4]' },
    lavender: { bg: 'bg-[#F9F5FF]', text: 'text-[#3B154D]', accent: 'bg-[#9333EA]', border: 'border-[#D8B4F8]', hover: 'hover:bg-[#F3E8FF]', textAccent: 'text-[#9333EA]' },
    mint: { bg: 'bg-[#F2FCF7]', text: 'text-[#143D2A]', accent: 'bg-[#10B981]', border: 'border-[#A8E6CF]', hover: 'hover:bg-[#ECFDF5]', textAccent: 'text-[#10B981]' },
    cream: { bg: 'bg-[#FFFDF5]', text: 'text-[#4A3B18]', accent: 'bg-[#E76F51]', border: 'border-[#E9C46A]', hover: 'hover:bg-[#FDF8E2]', textAccent: 'text-[#E76F51]' }
  }[config.themePalette];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#15102A]/40 backdrop-blur-sm p-4 transition-opacity">
      {/* Dynamic Chibi-Style Rounded Plumpitude Container */}
      <div 
        ref={modalRef}
        className={`relative w-full max-w-5xl flex flex-col transition-all duration-300 ${palette.bg} ${palette.text}`}
        style={{
          borderRadius: config.pillMode ? '9999px' : '32px',
          border: '5px solid #FFD1D9',
          boxShadow: '0 20px 50px rgba(255, 105, 180, 0.15)'
        }}
      >
        {/* Soft Header */}
        {!config.zenMode && (
          <div className={`flex justify-between items-center p-6 border-b-2 ${palette.border} bg-white/40`}>
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌸</span>
              <div>
                <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
                  The Narrative Loom
                  <span className="text-xs px-2 py-1 rounded-full bg-[#E6E6FA] text-[#7e22ce]">v3.0.0-KAWAII</span>
                </h2>
                <p className="text-xs opacity-60">Empathetic transmedia compiler & low-threat playground (=^･ω･^=)</p>
              </div>
            </div>

            {/* Manila Hanging Folder Mode Selector Tabs */}
            <div className="flex gap-2 bg-[#FAF8F5]/80 p-2 rounded-full border border-pink-100 shadow-sm">
              <button 
                onClick={() => { setActiveTab('editor'); triggerToast("Active Editor View mounted! ✏️"); }}
                className={`px-4 py-2 text-xs font-black rounded-full transition-all ${activeTab === 'editor' ? 'bg-[#FF69B4] text-white' : 'text-slate-600 hover:bg-pink-50'}`}
              >
                📖 Books Mode
              </button>
              <button 
                onClick={() => { setActiveTab('bible'); triggerToast("Lore timelines mounted! 🌍"); }}
                className={`px-4 py-2 text-xs font-black rounded-full transition-all ${activeTab === 'bible' ? 'bg-[#9333EA] text-white' : 'text-slate-600 hover:bg-purple-50'}`}
              >
                🗺️ Blueprints
              </button>
              <button 
                onClick={() => { setActiveTab('audio'); triggerToast("BPM Stems active! 🎶"); }}
                className={`px-4 py-2 text-xs font-black rounded-full transition-all ${activeTab === 'audio' ? 'bg-[#10B981] text-white' : 'text-slate-600 hover:bg-emerald-50'}`}
              >
                🎵 Sandboxes
              </button>
            </div>

            {/* Profile Avatar / Mascot Switcher */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  setConfig({ avatarMascot: config.avatarMascot === 'cat' ? 'avatar' : 'cat' });
                  triggerToast(config.avatarMascot === 'cat' ? "Identity: KawaiiNeko Operator 👑" : "Identity: Cat-Orb ( o.o ) 🐾");
                }}
                className="w-12 h-12 rounded-full border-2 border-pink-300 bg-white flex items-center justify-center text-xl hover:scale-105 transition-transform"
                title="Toggle Active Identity"
              >
                {config.avatarMascot === 'cat' ? '(=^.^=)' : '👑'}
              </button>
              <button 
                onClick={onClose}
                className="px-5 py-2 text-xs font-black text-white bg-pink-500 rounded-full hover:bg-pink-600 transition-colors shadow-md shadow-pink-100"
              >
                Close ✕
              </button>
            </div>
          </div>
        )}

        {/* Top Center Active Task Anchor */}
        {!config.zenMode && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 bg-[#2E1A47] text-[#FFB7C5] text-xs font-bold px-4 py-1.5 rounded-full shadow-md flex items-center gap-2 border border-[#FF69B4]/30 z-20">
            <span className="animate-pulse">🟢</span>
            Active Task: <span className="font-mono text-white">@lorik/storyteller-ai-suite</span>
          </div>
        )}

        {/* Floating Tool-Icon Restore Dock (Zen Focus Mode) */}
        {config.zenMode && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg border border-pink-200 z-50">
            <button 
              onClick={() => { setConfig({ zenMode: false }); triggerToast("Zen Focus Mode deactivated!"); }}
              className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center text-lg hover:scale-110 transition-transform"
              title="Deactivate Zen Mode"
            >
              🌸
            </button>
            <span className="text-xs text-[#2E1A47] font-black mr-2">Focus Shield Engaged</span>
            <button onClick={() => setActiveTab('editor')} className="text-xl hover:scale-110 transition-transform">✏️</button>
            <button onClick={() => setActiveTab('bible')} className="text-xl hover:scale-110 transition-transform">🗺️</button>
            <button onClick={() => setActiveTab('audio')} className="text-xl hover:scale-110 transition-transform">🎵</button>
          </div>
        )}

        {/* Main Content desk */}
        <div className="flex-1 p-8 overflow-y-auto max-h-[60vh] flex flex-col gap-6">
          
          {activeTab === 'editor' && (
            <div className="flex flex-col md:flex-row gap-6">
              {/* Left Pane - Writing desk */}
              <div className="flex-1 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-black flex items-center gap-2">
                    ✍️ Core Written Manuscript 
                  </h3>
                  <button 
                    onClick={() => { setConfig({ zenMode: true }); triggerToast("Zen Focus engaged! Press ESC to unlock."); }}
                    className="text-xs px-3 py-1 bg-pink-100 text-pink-600 rounded-full hover:bg-pink-200 transition-colors font-bold"
                  >
                    ✨ Focus Shield
                  </button>
                </div>
                <textarea
                  value={rawProse}
                  onChange={(e) => setRawProse(e.target.value)}
                  className="w-full h-44 p-4 border-2 border-pink-200 rounded-[20px] bg-white/70 text-slate-800 font-mono text-sm leading-relaxed focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 resize-none transition-all"
                  placeholder="Draft your story with role based shortcodes like @PROTAG and @DEUTER..."
                />

                {/* Cognitive Controls */}
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => setConfig({ homophoneGuard: !config.homophoneGuard })}
                    className={`px-4 py-2 text-xs font-bold rounded-full border transition-all ${config.homophoneGuard ? 'bg-purple-500 text-white border-purple-500' : 'bg-white text-purple-500 border-purple-200 hover:bg-purple-50'}`}
                  >
                    🛡️ Homophone Guard {config.homophoneGuard ? 'ON' : 'OFF'}
                  </button>
                  <button 
                    onClick={() => setConfig({ folkloreMode: !config.folkloreMode })}
                    className={`px-4 py-2 text-xs font-bold rounded-full border transition-all ${config.folkloreMode ? 'bg-[#FF69B4] text-white border-[#FF69B4]' : 'bg-white text-[#FF69B4] border-pink-200 hover:bg-pink-50'}`}
                  >
                    🎭 Folklore Hallucination {config.folkloreMode ? 'ON' : 'OFF'}
                  </button>
                  <button 
                    onClick={handleOneShadeOffTrigger}
                    className="px-4 py-2 text-xs font-bold rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition-colors border border-indigo-500 shadow-md shadow-indigo-100"
                  >
                    🌀 "One Shade Off" Remake
                  </button>
                </div>
              </div>

              {/* Right Pane - AST Compiler Output */}
              <div className="flex-1 flex flex-col gap-4 bg-white/50 p-6 rounded-[24px] border-2 border-pink-100">
                <h3 className="text-lg font-black flex items-center gap-2 text-purple-700">
                  ⚙️ Monospace Compiler Output
                </h3>
                <div className="flex-1 min-h-[150px] p-4 bg-[#1E1E2E] text-pink-200 font-mono text-xs leading-relaxed rounded-[16px] overflow-y-auto whitespace-pre-wrap border border-slate-800">
                  {compiledProse}
                </div>

                {/* "One Shade Off" Side-By-Side Result Drawer */}
                {remakeResult && (
                  <div className="mt-4 p-4 bg-yellow-50/80 border-2 border-yellow-200 rounded-[16px] text-xs">
                    <p className="font-bold text-yellow-800 mb-1">🌀 Parallel Decision Axis: {remakeResult.variableFlipped}</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-bold opacity-50 underline">Original Context:</p>
                        <p className="text-slate-600 italic">"...She deflected with a joke and threw the relic away."</p>
                      </div>
                      <div>
                        <p className="font-bold text-indigo-600 underline">Flipped Outcome:</p>
                        <p className="text-indigo-800 font-semibold italic">"...{remakeResult.remade.split('\n\n')[0].split('. ').pop()}"</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'bible' && (
            <div className="flex flex-col gap-6">
              {/* Socratic Character Forge */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-black">👥 Character Resonance Corkboard</h3>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => generateRandomCharacter('Antagonist Ex-Lover')} 
                      className="px-4 py-2 text-xs font-bold bg-pink-100 text-pink-600 rounded-full hover:bg-pink-200 transition-colors"
                    >
                      + Gen Antagonist Ex
                    </button>
                    <button 
                      onClick={() => generateRandomCharacter('Comedic Companion')} 
                      className="px-4 py-2 text-xs font-bold bg-purple-100 text-purple-600 rounded-full hover:bg-purple-200 transition-colors"
                    >
                      + Gen Comic Sidekick
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {characters.map(char => (
                    <div key={char.id} className="p-5 bg-white border-2 border-pink-200 rounded-[20px] shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-center">
                        <span className="font-black text-md text-[#2E1A47]">{char.name}</span>
                        <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-pink-100 text-pink-600 font-bold">{char.role}</span>
                      </div>
                      <p className="text-xs"><strong className="opacity-60">💇 Hair:</strong> {char.hairStyle}</p>
                      <p className="text-xs"><strong className="opacity-60">👁️ Eyes:</strong> {char.eyeColor}</p>
                      <p className="text-xs"><strong className="opacity-60">🌀 Core Trait:</strong> {char.keyTrait}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trajectory Timeline */}
              <div>
                <h3 className="text-xl font-black mb-4">🌍 World Bible Timeline & Changeables</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {timelines.map((era, index) => (
                    <div key={index} className="p-5 bg-[#FAF8F5] border-2 border-indigo-200 rounded-[24px]">
                      <h4 className="font-black text-indigo-900 mb-2">{era.epochName} ({era.timeframe})</h4>
                      <p className="text-xs mb-1">👑 <strong>Ruler:</strong> {era.rulingLeader}</p>
                      <p className="text-xs mb-1">🪄 <strong>System Preset:</strong> {era.magicSystem}</p>
                      <p className="text-xs mb-2">📈 <strong>Tech Stage:</strong> {era.developmentLevel}</p>
                      <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-[14px] text-xs italic">
                        🔄 <strong>Transition Vector:</strong> {era.transitionVector}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audio' && (
            <div className="flex flex-col items-center justify-center p-8 bg-emerald-50/50 rounded-[32px] border border-emerald-100 text-center gap-6">
              <span className="text-6xl animate-bounce">🎶</span>
              <h3 className="text-2xl font-black text-emerald-900">Narrative Loop Station (NLS-7000)</h3>
              <p className="max-w-md text-xs text-emerald-800 leading-relaxed">
                Stamps rhythmic, looping prose background stems directly to your writing cadence.
                Typing characters procedurally generates low-threat retro FM-synth MIDI sequences.
              </p>

              {/* Loop Controls */}
              <div className="flex gap-4 items-center">
                <button 
                  onClick={() => setBpm(Math.max(60, bpm - 5))}
                  className="w-10 h-10 rounded-full bg-white text-emerald-600 font-bold border-2 border-emerald-200 hover:bg-emerald-100 transition-colors"
                >A-</button>
                <div className="px-6 py-2 bg-[#10B981] text-white rounded-full font-black text-lg">
                  Tempo: {bpm} BPM
                </div>
                <button 
                  onClick={() => setBpm(Math.min(180, bpm + 5))}
                  className="w-10 h-10 rounded-full bg-white text-emerald-600 font-bold border-2 border-emerald-200 hover:bg-emerald-100 transition-colors"
                >A+</button>
              </div>

              {/* Track Mixer */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-lg">
                {[
                  { key: 'track1', label: '🥁 Track 1: Sensory Rain' },
                  { key: 'track2', label: '🎸 Track 2: Idle Ticks' },
                  { key: 'track3', label: '🎹 Track 3: Dialogue Banter' },
                  { key: 'track4', label: '🎻 Track 4: Lead Solo' }
                ].map((track) => (
                  <button
                    key={track.key}
                    onClick={() => {
                      setStemsActive({ ...stemsActive, [track.key]: !stemsActive[track.key as keyof typeof stemsActive] });
                      triggerToast(`${track.label} toggled!`);
                    }}
                    className={`p-4 rounded-[20px] font-black text-xs transition-all border-2 ${stemsActive[track.key as keyof typeof stemsActive] ? 'bg-emerald-500 text-white border-emerald-500 shadow-md' : 'bg-white text-emerald-600 border-emerald-200'}`}
                  >
                    {track.label}
                    <div className="mt-2 text-[10px] opacity-70">
                      {stemsActive[track.key as keyof typeof stemsActive] ? 'ACTIVE 🔊' : 'MUTED 💤'}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Tab-driven status widgets */}
        {!config.zenMode && (
          <div className={`p-4 bg-white/60 border-t-2 ${palette.border} rounded-b-[32px] flex justify-between items-center text-xs opacity-80`}>
            <div>
              <span>🐾 Active theme: <strong className="capitalize">{config.themePalette}</strong></span>
              <span className="mx-2">|</span>
              <span>Memory buffer: <strong className="font-mono text-pink-600">1MB Safe VRAM</strong></span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  const nextTheme = { bubblegum: 'lavender', lavender: 'mint', mint: 'cream', cream: 'bubblegum' }[config.themePalette];
                  setConfig({ themePalette: nextTheme });
                  triggerToast(`Aesthetic shifted to ${nextTheme}! 🎀`);
                }}
                className="px-3 py-1 bg-[#FAF8F5] border border-pink-200 rounded-full hover:bg-pink-50 transition-colors font-bold"
              >
                🎨 Next Theme
              </button>
              <button 
                onClick={() => {
                  setConfig({ pillMode: !config.pillMode });
                  triggerToast(config.pillMode ? "Switched to 32px Plumpitude! 🐾" : "Switched to Max Pill Rounding! 💊");
                }}
                className="px-3 py-1 bg-[#FAF8F5] border border-pink-200 rounded-full hover:bg-pink-50 transition-colors font-bold"
              >
                💊 Toggle Shape
              </button>
            </div>
          </div>
        )}

        {/* Tactile Status Toast */}
        {toast && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 px-6 py-3 bg-[#10b981] text-white font-bold rounded-full shadow-lg z-50 flex items-center gap-2 animate-bounce">
            <span>✨</span> {toast}
          </div>
        )}
      </div>
    </div>
  );
};
