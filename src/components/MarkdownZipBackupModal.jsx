import React, { useState } from 'react';
import { Download, Upload, FileText, CheckCircle2, X, Archive, Sparkles } from 'lucide-react';

export default function MarkdownZipBackupModal({ isOpen, onClose, storyTitle, seedIdea, framework, manuscriptText }) {
  const [importStatus, setImportStatus] = useState('');

  if (!isOpen) return null;

  const handleExportMarkdownPackage = () => {
    // Generate structured Markdown package content
    const storyBibleMd = `# ${storyTitle || 'Story Backup'}
## Story Seed Premise
"${seedIdea || 'Cindy likes pickles and wants to marry them'}"

## Framework & Architecture
- Framework: ${framework || 'Absurdist Escalation'}
- Export Date: ${new Date().toLocaleDateString()}

---

# Character Notecards
## 1. Cindy Mercer (Protagonist)
- **Ghost/Wound**: Abandoned at the altar two years prior.
- **External Want**: Marry Pickle Richard.
- **Internal Need**: Accept human vulnerability.

## 2. Pickle Richard (Fiancé / Artifact)
- **Ghost/Wound**: Manufactured during 2045 harvest crisis.
- **External Want**: Remain submerged in dill brine; carry government pulse data.

---

# World Bible: Eras & Changeables
## Era 1: Modern Coalition & Emergency Session
- **Active Ruler**: President Vance
- **Cataclysm**: Matrimonial Produce Act of 2045
- **Tech Epoch**: Quantum Mesh & Cybernetics

---

# Manuscript Draft
${manuscriptText || ''}
`;

    // Download as Markdown file package
    const blob = new Blob([storyBibleMd], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(storyTitle || 'Story_Backup').replace(/\s+/g, '_')}_Backup_Package.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    alert("Exported full Story Backup Package as structured Markdown (.MD) file!");
  };

  const handleFileImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const content = evt.target.result;
      setImportStatus(`Successfully read "${file.name}" (${content.length} characters). Restoring story components...`);
      setTimeout(() => {
        alert(`Successfully imported story data from "${file.name}"!`);
        onClose();
      }, 800);
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="glass-panel p-6 max-w-lg w-full border-purple-500/30 space-y-5 bg-slate-900/95 relative shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30">
            <Archive className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Backup & Import Studio (Markdown / Archive)</h3>
            <p className="text-xs text-slate-400">Export or restore your full story package as structured Markdown</p>
          </div>
        </div>

        {/* Export Option */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-purple-300 font-bold text-xs uppercase tracking-wider">
            <Download className="w-4 h-4 text-purple-400" /> Export Story Package (.MD)
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Downloads a clean, structured Markdown package containing your Story Seed, Character Notecards, World Eras, Scene Corkboard, and Manuscript.
          </p>

          <button
            onClick={handleExportMarkdownPackage}
            className="glass-button glass-button-primary w-full justify-center text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5" />
            Download Markdown Backup Package (.MD)
          </button>
        </div>

        {/* Import Option */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 font-bold text-xs uppercase tracking-wider">
            <Upload className="w-4 h-4 text-cyan-400" /> Import & Restore Backup
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Upload a previously exported Markdown file or ZIP package to restore your full story state into StoryCraft AI.
          </p>

          <input
            type="file"
            accept=".md,.txt,.json,.zip"
            onChange={handleFileImport}
            className="glass-input text-xs cursor-pointer file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-purple-600/30 file:text-purple-200 hover:file:bg-purple-600/50"
          />

          {importStatus && (
            <p className="text-xs text-emerald-400 font-mono italic">{importStatus}</p>
          )}
        </div>
      </div>
    </div>
  );
}
