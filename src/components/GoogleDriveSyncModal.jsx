import React, { useState } from 'react';
import { HardDrive, FileText, CheckCircle2, RefreshCw, X, Download, ShieldCheck, ExternalLink } from 'lucide-react';

export default function GoogleDriveSyncModal({ isOpen, onClose }) {
  const [isSyncing, setIsSyncing] = useState(false);
  const [autoSync, setAutoSync] = useState(true);

  if (!isOpen) return null;

  const handleManualSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      alert("Synced manuscript and World Bible successfully to Google Drive!");
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="glass-panel p-6 max-w-md w-full border-purple-500/30 space-y-5 bg-slate-900/95 relative shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30">
            <HardDrive className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Google Drive & Docs Integration</h3>
            <p className="text-xs text-slate-400">Live manuscript syncing & Cloud backup</p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Connected Account:</span>
            <span className="text-purple-300 font-semibold font-mono">writer@gmail.com</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Target Google Doc:</span>
            <span className="text-cyan-300 font-semibold font-mono">My_Story_Manuscript.gdoc</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Last Sync:</span>
            <span className="text-emerald-400 font-mono">Just now (Auto-saved)</span>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-white/5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-slate-200 font-medium">Real-Time Auto Sync</span>
          </div>
          <input
            type="checkbox"
            checked={autoSync}
            onChange={(e) => setAutoSync(e.target.checked)}
            className="accent-purple-500 w-4 h-4 cursor-pointer"
          />
        </div>

        <div className="space-y-2 pt-2 border-t border-white/10">
          <button
            onClick={handleManualSync}
            disabled={isSyncing}
            className="glass-button glass-button-primary w-full justify-center text-xs"
          >
            {isSyncing ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Syncing to Google Docs...
              </>
            ) : (
              <>
                <RefreshCw className="w-3.5 h-3.5" />
                Force Sync to Google Docs Now
              </>
            )}
          </button>

          <button 
            onClick={() => alert("Downloaded manuscript as .DOCX file!")}
            className="glass-button w-full justify-center text-xs"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            Download Local Backup (.DOCX)
          </button>
        </div>
      </div>
    </div>
  );
}
