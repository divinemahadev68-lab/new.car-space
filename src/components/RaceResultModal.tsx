import React from 'react';
import { Trophy, RotateCcw, Home, Star } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface RaceResultModalProps {
  won: boolean;
  position: number;
  coinsEarned: number;
  bestLapTime: number;
  onRestart: () => void;
  onMenu: () => void;
}

export const RaceResultModal: React.FC<RaceResultModalProps> = ({
  won,
  position,
  coinsEarned,
  bestLapTime,
  onRestart,
  onMenu
}) => {
  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-6 z-50 select-none font-sans">
      <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl relative overflow-hidden">
        {/* Glow accent */}
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full blur-3xl pointer-events-none ${
          won ? 'bg-amber-500/20' : 'bg-blue-600/20'
        }`} />

        <div className="relative z-10">
          <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg ${
            won ? 'bg-amber-500 text-slate-950 shadow-amber-500/30' : 'bg-slate-800 text-slate-300'
          }`}>
            <Trophy className="w-8 h-8" />
          </div>

          <h2 className="text-3xl font-black text-white mb-1">
            {won ? 'VICTORY!' : 'RACE FINISHED'}
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            {won ? 'You dominated the competition!' : 'Great effort! Keep practicing to claim 1st place.'}
          </p>

          <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-4 space-y-3 mb-8">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Final Position</span>
              <span className="font-bold font-mono text-white text-lg">#{position}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Best Lap Time</span>
              <span className="font-mono text-amber-400 font-bold">{bestLapTime.toFixed(2)}s</span>
            </div>
            <div className="flex items-center justify-between text-sm pt-2 border-t border-white/5">
              <span className="text-slate-400">Coins Earned</span>
              <span className="font-mono text-amber-400 font-bold text-lg">+{coinsEarned.toLocaleString()} ¢</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                audioManager.playClick();
                onRestart();
              }}
              className="flex-1 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <RotateCcw className="w-4 h-4" /> Restart
            </button>

            <button
              onClick={() => {
                audioManager.playClick();
                onMenu();
              }}
              className="flex-1 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Home className="w-4 h-4" /> Main Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
