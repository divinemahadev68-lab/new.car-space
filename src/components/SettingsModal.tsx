import React from 'react';
import { ArrowLeft, Volume2, Monitor, Gamepad2 } from 'lucide-react';
import { GameSettings } from '../types';
import { audioManager } from '../utils/audio';

interface SettingsModalProps {
  settings: GameSettings;
  onUpdateSettings: (settings: GameSettings) => void;
  onBack: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onUpdateSettings,
  onBack
}) => {
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    audioManager.setVolume(val);
    onUpdateSettings({ ...settings, soundVolume: val, musicVolume: val });
  };

  return (
    <div className="relative w-full h-screen bg-slate-950 text-white flex flex-col overflow-hidden select-none font-sans">
      <header className="flex items-center justify-between px-8 py-6 border-b border-white/10 bg-black/40 backdrop-blur-md">
        <button
          onClick={() => {
            audioManager.playClick();
            onBack();
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-white/10 hover:bg-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </button>

        <h1 className="text-xl font-black tracking-wider bg-gradient-to-r from-amber-400 to-blue-400 bg-clip-text text-transparent">
          GAME SETTINGS
        </h1>

        <div className="w-24" />
      </header>

      <main className="flex-1 p-8 overflow-y-auto max-w-2xl mx-auto w-full">
        <div className="bg-slate-900/60 border border-white/10 rounded-3xl p-8 backdrop-blur-md space-y-8">
          {/* Audio Volume */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-300">
                <Volume2 className="w-5 h-5 text-amber-400" /> Sound & Music Volume
              </label>
              <span className="font-mono text-amber-400 font-bold">{Math.round(settings.soundVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.soundVolume}
              onChange={handleVolumeChange}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Graphics Quality */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3">
              <Monitor className="w-5 h-5 text-blue-400" /> Graphics Quality
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['low', 'medium', 'high'] as const).map((qual) => (
                <button
                  key={qual}
                  onClick={() => {
                    audioManager.playClick();
                    onUpdateSettings({ ...settings, graphicsQuality: qual });
                  }}
                  className={`py-3 rounded-xl border font-bold text-sm capitalize transition-all cursor-pointer ${
                    settings.graphicsQuality === qual
                      ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/30'
                      : 'bg-slate-900 border-white/10 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {qual}
                </button>
              ))}
            </div>
          </div>

          {/* Control Scheme */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3">
              <Gamepad2 className="w-5 h-5 text-emerald-400" /> Default Control Scheme
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['keyboard', 'touch'] as const).map((scheme) => (
                <button
                  key={scheme}
                  onClick={() => {
                    audioManager.playClick();
                    onUpdateSettings({ ...settings, controlScheme: scheme });
                  }}
                  className={`py-3 rounded-xl border font-bold text-sm capitalize transition-all cursor-pointer ${
                    settings.controlScheme === scheme
                      ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-600/30'
                      : 'bg-slate-900 border-white/10 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {scheme === 'keyboard' ? 'Keyboard / WASD' : 'Touch Screen Buttons'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
