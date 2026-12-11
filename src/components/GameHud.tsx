import React from 'react';
import { Pause, Zap, Trophy, Clock } from 'lucide-react';

interface GameHudProps {
  speed: number;
  nitro: number;
  lap: number;
  totalLaps: number;
  position: number;
  lapTime: number;
  bestLapTime: number;
  onPause: () => void;
}

export const GameHud: React.FC<GameHudProps> = ({
  speed,
  nitro,
  lap,
  totalLaps,
  position,
  lapTime,
  bestLapTime,
  onPause
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 select-none font-sans z-20">
      {/* Top HUD Row */}
      <div className="flex items-start justify-between">
        {/* Position & Lap info */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/10 px-5 py-3 rounded-2xl shadow-xl pointer-events-auto">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span className="text-2xl font-black text-white font-mono">{position}</span>
            <span className="text-xs text-slate-400 uppercase font-semibold">POS</span>
          </div>

          <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/10 px-5 py-3 rounded-2xl shadow-xl pointer-events-auto">
            <span className="text-sm font-bold text-slate-300">LAP</span>
            <span className="text-2xl font-black text-amber-400 font-mono">{lap}/{totalLaps}</span>
          </div>
        </div>

        {/* Lap Times */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end bg-black/60 backdrop-blur-md border border-white/10 px-5 py-3 rounded-2xl shadow-xl pointer-events-auto">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-0.5">
              <Clock className="w-3.5 h-3.5 text-blue-400" /> Current Lap
            </div>
            <span className="text-xl font-black font-mono text-white tabular-nums">{lapTime.toFixed(2)}s</span>
          </div>

          <button
            onClick={onPause}
            className="w-12 h-12 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 hover:bg-black/80 flex items-center justify-center text-white shadow-xl pointer-events-auto cursor-pointer transition-transform active:scale-95"
            title="Pause Game"
          >
            <Pause className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom HUD Row: Speedometer & Nitro */}
      <div className="flex items-end justify-between">
        {/* Nitro Meter */}
        <div className="flex flex-col gap-2 bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl w-48 pointer-events-auto">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1 text-blue-400"><Zap className="w-4 h-4 fill-current" /> NITRO</span>
            <span className="font-mono text-white">{nitro}%</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-100"
              style={{ width: `${nitro}%` }}
            />
          </div>
        </div>

        {/* Speedometer */}
        <div className="flex flex-col items-center bg-black/60 backdrop-blur-md border border-white/10 px-8 py-5 rounded-3xl shadow-xl pointer-events-auto">
          <div className="text-4xl md:text-5xl font-black text-amber-400 font-mono tracking-wider tabular-nums">
            {speed}
          </div>
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-1">KM / H</div>
        </div>
      </div>
    </div>
  );
};
