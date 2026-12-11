import React from 'react';
import { ArrowLeft, Trophy, Check, Lock, Play, Star } from 'lucide-react';
import { CareerLevel } from '../types';
import { audioManager } from '../utils/audio';

interface CareerModeProps {
  levels: CareerLevel[];
  onSelectLevel: (level: CareerLevel) => void;
  onBack: () => void;
}

export const CareerMode: React.FC<CareerModeProps> = ({
  levels,
  onSelectLevel,
  onBack
}) => {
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
          CAREER CHAMPIONSHIP
        </h1>

        <div className="w-24" /> {/* Spacer */}
      </header>

      <main className="flex-1 p-8 overflow-y-auto max-w-5xl mx-auto w-full">
        <div className="space-y-4">
          {levels.map((level) => (
            <div
              key={level.id}
              className={`p-6 rounded-3xl border flex items-center justify-between transition-all ${
                level.unlocked
                  ? 'bg-slate-900/60 border-white/10 hover:border-amber-500/50'
                  : 'bg-slate-950/60 border-white/5 opacity-50'
              }`}
            >
              <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-lg ${
                  level.completed
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : level.unlocked
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : 'bg-slate-800 text-slate-500'
                }`}>
                  {level.completed ? <Check className="w-7 h-7" /> : level.unlocked ? level.id : <Lock className="w-6 h-6" />}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-white">{level.title}</h3>
                    {level.completed && (
                      <span className="flex items-center gap-1 text-xs text-amber-400 font-semibold bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
                        <Star className="w-3.5 h-3.5 fill-current" /> Completed
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">
                    Target: Finish 1st against {level.opponentCount} AI opponents · Reward: <span className="text-amber-400 font-mono font-bold">+{level.rewardCoins.toLocaleString()} ¢</span>
                  </p>
                </div>
              </div>

              <div>
                {level.unlocked ? (
                  <button
                    onClick={() => {
                      audioManager.playClick();
                      onSelectLevel(level);
                    }}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold transition-all shadow-lg shadow-amber-500/20 cursor-pointer active:scale-95"
                  >
                    <Play className="w-4 h-4 fill-current" /> Race
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 border border-white/5 text-slate-500 text-xs font-semibold">
                    <Lock className="w-4 h-4" /> Locked
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
