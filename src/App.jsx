import React, { useState } from 'react';
import Navbar from './components/Navbar';
import StoryTreeView from './components/StoryTreeView';
import StoryBookCoverBanner from './components/StoryBookCoverBanner';
import FrameworkDiagnosticQuiz from './components/FrameworkDiagnosticQuiz';
import GeminiQuestioner from './components/GeminiQuestioner';
import AutoCritAnalyzer from './components/AutoCritAnalyzer';
import GoblinTaskDecomposer from './components/GoblinTaskDecomposer';
import GoogleDocStudio from './components/GoogleDocStudio';
import NotebookLMContinuity from './components/NotebookLMContinuity';
import WorldBibleTimeline from './components/WorldBibleTimeline';
import GoogleSheetsMatrix from './components/GoogleSheetsMatrix';
import NotecardCorkboardStudio from './components/NotecardCorkboardStudio';
import CharacterRelationshipMatrix from './components/CharacterRelationshipMatrix';
import GoogleDriveSyncModal from './components/GoogleDriveSyncModal';

const INITIAL_MANUSCRIPT = `Chapter 1: The Great Salt Crisis of 2045 had changed everything, but Cindy didn't care. She sat at her kitchen table, gazing lovingly at the glass jar resting on the checkered tablecloth. Inside, floating in seasoned dill brine, was Richard.

"We're going to get married, Richard," Cindy whispered, gently tapping the glass. "No matter what President Vance's Matrimonial Produce Act says."

Her mother dropped a plate in the sink. "Cindy! It's a pickle! You can't marry a dill pickle!"

"He listens to me, Mom," Cindy replied fiercely, her voice trembling with memories of her ex abandoning her at the altar two years ago. "He doesn't lie. He doesn't leave. And he has zero emotional baggage."`;

export default function App() {
  const [activeTab, setActiveTab] = useState('quiz');
  const [unlockedLayer, setUnlockedLayer] = useState(1);

  // Global Story State
  const [framework, setFramework] = useState('Absurdist / High-Concept Escalation');
  const [genreBlend, setGenreBlend] = useState('Absurdist Satire + Sci-Fi Cyberpunk');
  const [seedIdea, setSeedIdea] = useState('Cindy likes pickles and wants to marry them');
  const [storyTitle, setStoryTitle] = useState('The Obsidian Pickle Crisis');
  const [diagnosticResult, setDiagnosticResult] = useState(null);
  const [manuscriptText, setManuscriptText] = useState(INITIAL_MANUSCRIPT);

  // Section Lock & Synced for Regen Map
  const [lockedSections, setLockedSections] = useState({
    premise: true,
    world: true,
    socratic: true,
    characters: true,
    goblin: false,
    docstudio: false
  });

  const toggleLockSection = (secKey) => {
    setLockedSections(prev => ({
      ...prev,
      [secKey]: !prev[secKey]
    }));
  };

  // World Eras State
  const [eras, setEras] = useState([
    {
      id: 'e1',
      name: 'Pre-Impact Mesozoic Epoch',
      timeframe: '66.5M BCE - 66.0M BCE',
      ruler: 'N/A (Pre-Civilization / Dinosaur Supremacy)',
      cataclysm: 'Chicxulub Meteor Impact (Mass Extinction)',
      techTier: 'Primitive & Stone Age (Teepees, Mud/Stone Huts, Bone Tools, Fire Pits)',
      socialStructure: 'Tribal Encampments & Nomadic Clans',
      magicLevel: 'Dormant / Low Magic Realism',
      devStage: 'Primordial / Pre-Civilization',
      transitionVector: 'Extinction event embeds magnetic ley lines into planetary mantle.'
    },
    {
      id: 'e2',
      name: 'Age of Kings & Qi Cultivation Dynasties',
      timeframe: '1200 CE - 1920 CE',
      ruler: 'Emperor Valerius III & House of Sun',
      cataclysm: 'Great Northern Famine of 1740',
      techTier: 'Bronze & Iron Age (Walled Castles, Blacksmithing, Siege Engines)',
      socialStructure: 'Feudal Monarchy & Dynastic Empires',
      magicLevel: 'Xianxia / Qi Cultivation',
      devStage: 'Transition Era: Awakening of Qi / Mana',
      transitionVector: 'Transitioning from Iron Age Castles to a Qi Cultivation Realm as subterranean meridians open.'
    },
    {
      id: 'e3',
      name: 'Modern System-Governed Crisis Era',
      timeframe: '2042 CE - Present Day',
      ruler: 'President Vance (Northern Coalition)',
      cataclysm: 'Impending Secondary Meteor Alignment',
      techTier: 'Cyberpunk & Mech Era (Mechs Everywhere, Neural Implants, Holograms)',
      socialStructure: 'Corporate Megacorps & Oligarchy',
      magicLevel: 'LitRPG / System-Governed',
      devStage: 'System Awakening: LitRPG Status Integration',
      transitionVector: 'Transitioning from Qi Cultivation to a System-Governed LitRPG world with Mechs Everywhere.'
    }
  ]);

  // Character Cards State (With Species Avatar Tags!)
  const [characters, setCharacters] = useState([
    {
      id: 'c1',
      name: 'Cindy Mercer',
      role: 'Protagonist',
      species: 'Hominid / Human',
      flipped: false,
      avatarBg: 'from-purple-600 to-indigo-600',
      ghost: 'Abandoned at the altar two years prior; fears human vulnerability.',
      want: 'Marry Pickle Richard and achieve legal civil recognition.',
      need: 'Accept human imperfection and open her heart to real vulnerability.',
      imageDesc: 'Anxious woman in her late 20s wearing a yellow vintage cardigan.'
    },
    {
      id: 'c2',
      name: 'Pickle Richard',
      role: 'Fiancé / Artifact',
      species: 'Produce / Living Artifact',
      flipped: false,
      avatarBg: 'from-emerald-600 to-teal-600',
      ghost: 'Manufactured during the 2045 harvest crisis.',
      want: 'Remain submerged in dill brine; carry government pulse data.',
      need: 'Serve as the catalyst for Cindy’s emotional breakthrough.',
      imageDesc: 'A glowing dill pickle resting inside an ornate glass mason jar.'
    },
    {
      id: 'c3',
      name: 'President Vance',
      role: 'Antagonist / Ruler',
      species: 'Hominid / Human',
      flipped: false,
      avatarBg: 'from-amber-600 to-rose-600',
      ghost: 'Covering up the 2045 Great Salt Harvest scandal.',
      want: 'Enforce the Matrimonial Produce Act to suppress evidence.',
      need: 'Admit public fault and dismantle corporate produce monopolies.',
      imageDesc: 'Stern silver-haired politician in a tailored navy suit.'
    }
  ]);

  // Socratic Answers State
  const [socraticAnswers, setSocraticAnswers] = useState({
    world_trajectory: `In a world governed by strict Matrimonial Produce Acts, President Vance outlawed non-human marriages following the Great Salt Harvest Crisis.`,
    world_changeables: `Active Leader: President Vance. Key Changeable: The 2045 Matrimonial Produce Amendment prohibiting brine-based civil unions.`,
    character_wound: `Cindy fears emotional betrayal from humans after her ex-fiancé left her stranded at the altar, seeking unconditional safety in a pickle.`,
    overarching_lesson: `Love cannot be preserved in vinegar—true intimacy requires accepting the rot, sweetness, and messiness of human mortality.`,
    midpoint_reversal: `Cindy discovers her fiancé Pickle Richard is actually a synthetic government spy device carrying leaked presidential data.`
  });

  const [isDriveModalOpen, setIsDriveModalOpen] = useState(false);

  const wordCount = manuscriptText.trim().split(/\s+/).filter(Boolean).length;

  const layers = [
    { id: 'quiz', num: 1, name: 'Layer 1: Seed & Diagnostic', icon: '🎯' },
    { id: 'bible', num: 2, name: 'Layer 2: World Bible & Eras', icon: '🌍' },
    { id: 'socratic', num: 3, name: 'Layer 3: Gemini Socratic Guide', icon: '🤖' },
    { id: 'relmatrix', num: 4, name: 'Layer 4: Character Relationships', icon: '👥' },
    { id: 'goblin', num: 5, name: 'Layer 5: Story Goblin Micro-Tasks', icon: '👺' },
    { id: 'corkboard', num: 6, name: 'Layer 6: Corkboard & Character Cards', icon: '🗂️' },
    { id: 'docstudio', num: 7, name: 'Layer 7: Google Doc Studio', icon: '📄' },
    { id: 'notebooklm', num: 8, name: 'Layer 8: NotebookLM Continuity Audit', icon: '📚' },
    { id: 'editor', num: 9, name: 'Layer 9: AutoCrit Manuscript Editor', icon: '📝' },
    { id: 'sheets', num: 10, name: 'Layer 10: Google Sheets Story Matrix', icon: '📊' },
  ];

  const currentLayerObj = layers.find(l => l.id === activeTab) || layers[0];
  const currentLayerNum = currentLayerObj.num;
  const totalLayers = layers.length;
  const completionPct = Math.round((unlockedLayer / totalLayers) * 100);

  const handleDiagnosticComplete = (result) => {
    setFramework(result.framework);
    if (result.genreBlend) setGenreBlend(result.genreBlend);
    if (result.seedIdea) setSeedIdea(result.seedIdea);
    setDiagnosticResult(result);
    setUnlockedLayer(Math.max(unlockedLayer, 2));
    setActiveTab('bible');
  };

  const proceedToNextLayer = (nextLayerId, layerNum) => {
    setUnlockedLayer(Math.max(unlockedLayer, layerNum));
    setActiveTab(nextLayerId);
  };

  const handleNextLayer = () => {
    if (currentLayerNum < totalLayers) {
      const nextObj = layers.find(l => l.num === currentLayerNum + 1);
      if (nextObj) {
        setUnlockedLayer(Math.max(unlockedLayer, nextObj.num));
        setActiveTab(nextObj.id);
      }
    }
  };

  const handlePrevLayer = () => {
    if (currentLayerNum > 1) {
      const prevObj = layers.find(l => l.num === currentLayerNum - 1);
      if (prevObj) {
        setActiveTab(prevObj.id);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        framework={framework}
        genre={genreBlend}
        wordCount={wordCount}
        unlockedLayer={unlockedLayer}
        completionPct={completionPct}
        currentLayerNum={currentLayerNum}
        totalLayers={totalLayers}
        currentLayerName={currentLayerObj.name}
        onNextLayer={handleNextLayer}
        onPrevLayer={handlePrevLayer}
        onOpenDriveModal={() => setIsDriveModalOpen(false)}
        seedIdea={seedIdea}
        storyTitle={storyTitle}
        manuscriptText={manuscriptText}
      />

      {/* Main Workspace Area: 2-Column Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Story Tree View Sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          <StoryTreeView
            seedIdea={seedIdea}
            genre={genreBlend}
            framework={framework}
            eras={eras}
            characters={characters}
            socraticAnswers={socraticAnswers}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            lockedSections={lockedSections}
            onToggleLockSection={toggleLockSection}
          />
        </aside>

        {/* Right Column: Active Module Panel with Book Cover Banner at Top */}
        <section className="lg:col-span-8 space-y-6">
          {/* Pre-Generated Visual Book Cover Banner */}
          <StoryBookCoverBanner
            storyTitle={storyTitle}
            seedIdea={seedIdea}
            genre={genreBlend}
            framework={framework}
          />

          {activeTab === 'quiz' && (
            <FrameworkDiagnosticQuiz
              currentFramework={framework}
              seedIdea={seedIdea}
              onUpdateSeedIdea={setSeedIdea}
              onComplete={handleDiagnosticComplete}
              isLocked={lockedSections.premise}
              onToggleLock={() => toggleLockSection('premise')}
            />
          )}

          {activeTab === 'bible' && (
            <WorldBibleTimeline
              eras={eras}
              onUpdateEras={setEras}
              trajectory={diagnosticResult?.answers?.trajectory}
              onNextStep={() => proceedToNextLayer('socratic', 3)}
              isLocked={lockedSections.world}
              onToggleLock={() => toggleLockSection('world')}
            />
          )}

          {activeTab === 'socratic' && (
            <GeminiQuestioner
              framework={framework}
              seedIdea={seedIdea}
              genre={genreBlend}
              eras={eras}
              characters={characters}
              socraticAnswers={socraticAnswers}
              onUpdateSocraticAnswers={setSocraticAnswers}
              onNextStep={() => proceedToNextLayer('relmatrix', 4)}
              isLocked={lockedSections.socratic}
              onToggleLock={() => toggleLockSection('socratic')}
            />
          )}

          {activeTab === 'relmatrix' && (
            <div className="space-y-4">
              <CharacterRelationshipMatrix
                seedIdea={seedIdea}
                characters={characters}
              />
              <div className="flex justify-end pt-4 border-t border-white/10">
                <button
                  onClick={() => proceedToNextLayer('goblin', 5)}
                  className="glass-button glass-button-primary text-xs font-bold"
                >
                  Proceed to Layer 5: Story Goblin Micro-Tasks →
                </button>
              </div>
            </div>
          )}

          {activeTab === 'goblin' && (
            <GoblinTaskDecomposer
              framework={framework}
              seedIdea={seedIdea}
              genre={genreBlend}
              eras={eras}
              characters={characters}
              socraticAnswers={socraticAnswers}
              onNextStep={() => proceedToNextLayer('corkboard', 6)}
              isLocked={lockedSections.goblin}
              onToggleLock={() => toggleLockSection('goblin')}
            />
          )}

          {activeTab === 'corkboard' && (
            <div className="space-y-4">
              <NotecardCorkboardStudio
                seedIdea={seedIdea}
                framework={framework}
                genre={genreBlend}
                eras={eras}
                characters={characters}
                onUpdateCharacters={setCharacters}
                manuscriptText={manuscriptText}
                storyTitle={storyTitle}
                onUpdateStoryTitle={setStoryTitle}
                isLocked={lockedSections.characters}
                onToggleLock={() => toggleLockSection('characters')}
              />
              <div className="flex justify-end pt-4 border-t border-white/10">
                <button
                  onClick={() => proceedToNextLayer('docstudio', 7)}
                  className="glass-button glass-button-primary text-xs font-bold"
                >
                  Proceed to Layer 7: Google Doc Studio →
                </button>
              </div>
            </div>
          )}

          {activeTab === 'docstudio' && (
            <GoogleDocStudio
              seedIdea={seedIdea}
              framework={framework}
              genre={genreBlend}
              eras={eras}
              characters={characters}
              socraticAnswers={socraticAnswers}
              manuscriptText={manuscriptText}
              onChangeManuscriptText={setManuscriptText}
              onNextStep={() => proceedToNextLayer('notebooklm', 8)}
              isLocked={lockedSections.docstudio}
              onToggleLock={() => toggleLockSection('docstudio')}
            />
          )}

          {activeTab === 'notebooklm' && (
            <NotebookLMContinuity
              manuscriptText={manuscriptText}
              eras={eras}
              characters={characters}
              onNextStep={() => proceedToNextLayer('editor', 9)}
            />
          )}

          {activeTab === 'editor' && (
            <AutoCritAnalyzer
              text={manuscriptText}
              onChangeText={setManuscriptText}
              onNextStep={() => proceedToNextLayer('sheets', 10)}
            />
          )}

          {activeTab === 'sheets' && (
            <GoogleSheetsMatrix />
          )}
        </section>
      </main>

      {/* Google Drive Sync Modal */}
      <GoogleDriveSyncModal
        isOpen={isDriveModalOpen}
        onClose={() => setIsDriveModalOpen(false)}
      />

      {/* Footer */}
      <footer className="border-t border-white/5 py-4 px-6 text-center text-xs text-slate-500 font-mono">
        StoryCraft AI • {storyTitle} • {genreBlend} • {completionPct}% Pipeline Complete
      </footer>
    </div>
  );
}
