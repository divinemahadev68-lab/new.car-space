import React from 'react';
import { ArrowLeft, MapPin, Check, Lock, Trophy, Flag } from 'lucide-react';
import { TrackConfig } from '../types';
import { audioManager } from '../utils/audio';

interface TrackSelectProps {
  tracks: TrackConfig[];
  selectedTrackId: string;
  onSelectTrack: (trackId: string) => void;
  onBack: () => void;
  onStartRace: () => void;
}

export const TrackSelect: React.FC<TrackSelectProps> = ({
  tracks,
  selectedTrackId,
  onSelectTrack,
  onBack,
  onStartRace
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
          SELECT RACING TRACK
        </h1>

        <button
          onClick={() => {
            audioManager.playClick();
            onStartRace();
          }}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg shadow-blue-600/30 cursor-pointer active:scale-95"
        >
          <Flag className="w-4 h-4" />
          Start Race
        </button>
      </header>

      <main className="flex-1 p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((track) => {
            const isSelected = track.id === selectedTrackId;

            return (
              <div
                key={track.id}
                onClick={() => {
                  if (track.unlocked) {
                    audioManager.playClick();
                    onSelectTrack(track.id);
                  }
                }}
                className={`relative rounded-3xl border p-6 flex flex-col justify-between transition-all cursor-pointer overflow-hidden ${
                  isSelected
                    ? 'bg-slate-900 border-amber-500/80 shadow-xl shadow-amber-500/10 scale-[1.02]'
                    : track.unlocked
                    ? 'bg-slate-900/40 border-white/10 hover:bg-slate-900/80 hover:border-white/30'
                    : 'bg-slate-950/60 border-white/5 opacity-60 cursor-not-allowed'
                }`}
              >
                {/* Background accent glow */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      track.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                      track.difficulty === 'Medium' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' :
                      track.difficulty === 'Hard' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                      'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                    }`}>
                      {track.difficulty}
                    </span>
                    {isSelected && (
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold border border-amber-500/30">
                        <Check className="w-3.5 h-3.5" /> Selected
                      </span>
                    )}
                    {!track.unlocked && (
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 text-xs font-bold">
                        <Lock className="w-3.5 h-3.5" /> Locked
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{track.name}</h3>
                  <p className="text-sm text-slate-400 mb-6">{track.description}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-blue-400" /> {track.laps} Laps</span>
                  {track.bestLapTime ? (
                    <span className="font-mono text-amber-400">Best: {track.bestLapTime.toFixed(2)}s</span>
                  ) : (
                    <span>No Time Set</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};
