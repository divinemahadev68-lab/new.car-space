import React from 'react';
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react';

interface MobileControlsProps {
  onInput: (action: 'left' | 'right' | 'accel' | 'brake' | 'nitro', active: boolean) => void;
}

export const MobileControls: React.FC<MobileControlsProps> = ({ onInput }) => {
  return (
    <div className="absolute inset-0 pointer-events-none flex items-end justify-between p-6 z-20 select-none">
      {/* Left Steer Controls */}
      <div className="flex items-center gap-3 pointer-events-auto">
        <button
          onTouchStart={() => onInput('left', true)}
          onTouchEnd={() => onInput('left', false)}
          onMouseDown={() => onInput('left', true)}
          onMouseUp={() => onInput('left', false)}
          className="w-18 h-18 rounded-2xl bg-black/50 backdrop-blur-md border border-white/20 active:bg-blue-600/60 flex items-center justify-center text-white shadow-xl select-none"
        >
          <ChevronLeft className="w-10 h-10" />
        </button>

        <button
          onTouchStart={() => onInput('right', true)}
          onTouchEnd={() => onInput('right', false)}
          onMouseDown={() => onInput('right', true)}
          onMouseUp={() => onInput('right', false)}
          className="w-18 h-18 rounded-2xl bg-black/50 backdrop-blur-md border border-white/20 active:bg-blue-600/60 flex items-center justify-center text-white shadow-xl select-none"
        >
          <ChevronRight className="w-10 h-10" />
        </button>
      </div>

      {/* Right Pedal & Nitro Controls */}
      <div className="flex items-center gap-3 pointer-events-auto">
        <button
          onTouchStart={() => onInput('nitro', true)}
          onTouchEnd={() => onInput('nitro', false)}
          onMouseDown={() => onInput('nitro', true)}
          onMouseUp={() => onInput('nitro', false)}
          className="w-16 h-16 rounded-2xl bg-blue-600/80 backdrop-blur-md border border-blue-400/50 active:bg-blue-500 flex flex-col items-center justify-center text-white shadow-xl select-none"
        >
          <Zap className="w-6 h-6 fill-current" />
          <span className="text-[10px] font-bold mt-0.5">NITRO</span>
        </button>

        <button
          onTouchStart={() => onInput('brake', true)}
          onTouchEnd={() => onInput('brake', false)}
          onMouseDown={() => onInput('brake', true)}
          onMouseUp={() => onInput('brake', false)}
          className="w-18 h-20 rounded-2xl bg-rose-600/80 backdrop-blur-md border border-rose-400/50 active:bg-rose-500 flex flex-col items-center justify-center text-white shadow-xl select-none"
        >
          <span className="font-bold text-sm">BRAKE</span>
        </button>

        <button
          onTouchStart={() => onInput('accel', true)}
          onTouchEnd={() => onInput('accel', false)}
          onMouseDown={() => onInput('accel', true)}
          onMouseUp={() => onInput('accel', false)}
          className="w-20 h-24 rounded-2xl bg-emerald-600/80 backdrop-blur-md border border-emerald-400/50 active:bg-emerald-500 flex flex-col items-center justify-center text-white shadow-xl select-none"
        >
          <span className="font-black text-base">GAS</span>
        </button>
      </div>
    </div>
  );
};
