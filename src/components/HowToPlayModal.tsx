import React from 'react';
import { ArrowLeft, Gamepad2, Smartphone, Monitor } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface HowToPlayModalProps {
  onBack: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ onBack }) => {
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
          HOW TO PLAY
        </h1>

        <div className="w-24" />
      </header>

      <main className="flex-1 p-8 overflow-y-auto max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Desktop Controls */}
          <div className="bg-slate-900/60 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h2 className="flex items-center gap-2 text-lg font-bold text-amber-400 mb-6">
              <Monitor className="w-5 h-5" /> Desktop Controls
            </h2>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-white/5">
                <span>Accelerate</span>
                <span className="font-mono bg-slate-800 px-3 py-1 rounded text-amber-400 font-bold">W / Up Arrow</span>
              </li>
              <li className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-white/5">
                <span>Steer Left / Right</span>
                <span className="font-mono bg-slate-800 px-3 py-1 rounded text-amber-400 font-bold">A / D or Left / Right</span>
              </li>
              <li className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-white/5">
                <span>Brake / Reverse</span>
                <span className="font-mono bg-slate-800 px-3 py-1 rounded text-amber-400 font-bold">S / Down Arrow</span>
              </li>
              <li className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-white/5">
                <span>Nitro Boost</span>
                <span className="font-mono bg-slate-800 px-3 py-1 rounded text-blue-400 font-bold">Shift</span>
              </li>
            </ul>
          </div>

          {/* Mobile Controls */}
          <div className="bg-slate-900/60 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h2 className="flex items-center gap-2 text-lg font-bold text-blue-400 mb-6">
              <Smartphone className="w-5 h-5" /> Mobile & Touch Controls
            </h2>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-white/5">
                <span>Steering</span>
                <span className="font-semibold text-blue-400">On-screen Left / Right buttons</span>
              </li>
              <li className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-white/5">
                <span>Acceleration</span>
                <span className="font-semibold text-amber-400">Gas pedal button</span>
              </li>
              <li className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-white/5">
                <span>Braking</span>
                <span className="font-semibold text-rose-400">Brake pedal button</span>
              </li>
              <li className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-white/5">
                <span>Nitro Boost</span>
                <span className="font-semibold text-blue-400">Nitro button</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};
