import React from 'react';
import { Play, Trophy, Zap, Clock, Wrench, MapPin, Settings as SettingsIcon, HelpCircle, ShieldAlert } from 'lucide-react';
import { GameScreen, GameMode } from '../types';

interface MainMenuProps {
  coins: number;
  onNavigate: (screen: GameScreen) => void;
  onStartQuickRace: () => void;
  onStartCareer: () => void;
  onStartTimeTrial: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  coins,
  onNavigate,
  onStartQuickRace,
  onStartCareer,
  onStartTimeTrial
}) => {
  return (
    <div className="relative w-full h-screen bg-slate-950 text-white flex flex-col justify-between overflow-hidden select-none font-sans">
      {/* Background cinematic radial glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-blue-600/20 via-amber-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 bg-black/40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
            <Trophy className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-wider bg-gradient-to-r from-amber-400 via-amber-200 to-blue-400 bg-clip-text text-transparent">
              SPEED LEGENDS 3D
            </h1>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Ultimate Racing Championship</p>
          </div>
        </div>

        {/* Coins Badge */}
        <div className="flex items-center gap-2 bg-slate-900/80 border border-amber-500/30 px-4 py-2 rounded-xl shadow-inner">
          <div className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center text-slate-950 font-bold text-xs">
            ¢
          </div>
          <span className="font-mono font-bold text-amber-400 tabular-nums text-lg">
            {coins.toLocaleString()}
          </span>
        </div>
      </header>

      {/* Center Hero & Menu Actions */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-4">
            Next-Gen WebGL Racing
          </span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-3">
            DOMINATE THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">ASPHALT</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Experience high-octane 3D racing with custom supercars, dynamic tracks, competitive AI opponents, and full nitro boost mechanics.
          </p>
        </div>

        {/* Action Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
          <button
            onClick={onStartQuickRace}
            className="group relative flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-b from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white shadow-xl shadow-blue-600/30 border border-blue-400/30 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Play className="w-6 h-6 fill-current text-white" />
            </div>
            <span className="font-bold text-base tracking-wide">QUICK RACE</span>
            <span className="text-xs text-blue-200 mt-1">Jump right in</span>
          </button>

          <button
            onClick={() => {
              onStartCareer();
              onNavigate('career');
            }}
            className="group relative flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-white border border-white/10 hover:border-amber-500/50 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Trophy className="w-6 h-6 text-amber-400" />
            </div>
            <span className="font-bold text-base tracking-wide">CAREER MODE</span>
            <span className="text-xs text-slate-400 mt-1">Conquer championships</span>
          </button>

          <button
            onClick={onStartTimeTrial}
            className="group relative flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-white border border-white/10 hover:border-blue-500/50 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6 text-blue-400" />
            </div>
            <span className="font-bold text-base tracking-wide">TIME TRIAL</span>
            <span className="text-xs text-slate-400 mt-1">Beat the clock</span>
          </button>

          <button
            onClick={() => onNavigate('garage')}
            className="group relative flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-white border border-white/10 hover:border-purple-500/50 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Wrench className="w-6 h-6 text-purple-400" />
            </div>
            <span className="font-bold text-base tracking-wide">GARAGE</span>
            <span className="text-xs text-slate-400 mt-1">Upgrade & customize</span>
          </button>
        </div>

        {/* Secondary Menu Strip */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            onClick={() => onNavigate('track_select')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white transition-all text-sm font-medium cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-amber-400" />
            Track Select
          </button>

          <button
            onClick={() => onNavigate('settings')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white transition-all text-sm font-medium cursor-pointer"
          >
            <SettingsIcon className="w-4 h-4 text-blue-400" />
            Settings
          </button>

          <button
            onClick={() => onNavigate('how_to_play')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white transition-all text-sm font-medium cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            How To Play
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-4 text-center border-t border-white/5 text-xs text-slate-500">
        SPEED LEGENDS 3D · Powered by React, Three.js & WebGL · Offline PWA Supported
      </footer>
    </div>
  );
};
