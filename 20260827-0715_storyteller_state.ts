import { useState, useEffect } from 'react';

// Explicit LocalStorage Key for Settings Persistence
const STORYTELLER_SETTINGS_KEY = '@storyteller/settings-config-v3';

export interface StorytellerConfig {
  themePalette: 'bubblegum' | 'lavender' | 'mint' | 'cream';
  pillMode: boolean;          // Toggle between 32px and 9999px pill rounding
  zenMode: boolean;           // Zero-Belt isolation mode
  homophoneGuard: boolean;    // Resolve mountain/mounted lion ambiguities
  folkloreMode: boolean;      // HE-4000 folklore mythic distortion
  avatarMascot: 'cat' | 'avatar';
}

const DEFAULT_CONFIG: StorytellerConfig = {
  themePalette: 'bubblegum',
  pillMode: false,
  zenMode: false,
  homophoneGuard: true,
  folkloreMode: false,
  avatarMascot: 'cat'
};

export const useStorytellerState = () => {
  const [config, setConfigState] = useState<StorytellerConfig>(() => {
    try {
      const stored = localStorage.getItem(STORYTELLER_SETTINGS_KEY);
      return stored ? { ...DEFAULT_CONFIG, ...JSON.parse(stored) } : DEFAULT_CONFIG;
    } catch (e) {
      console.warn("StorytellerState: Failed to load, falling back to defaults.", e);
      return DEFAULT_CONFIG;
    }
  });

  const setConfig = (updates: Partial<StorytellerConfig>) => {
    setConfigState(prev => {
      const updated = { ...prev, ...updates };
      localStorage.setItem(STORYTELLER_SETTINGS_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  // Cross-tab synchronization listener
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORYTELLER_SETTINGS_KEY && e.newValue) {
        setConfigState(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return { config, setConfig };
};
