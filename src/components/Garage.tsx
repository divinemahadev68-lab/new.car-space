import React, { useState } from 'react';
import { ArrowLeft, Check, Lock, Zap, Gauge, Shield, Palette } from 'lucide-react';
import { CarConfig } from '../types';
import { audioManager } from '../utils/audio';

interface GarageProps {
  cars: CarConfig[];
  selectedCarId: string;
  coins: number;
  onSelectCar: (carId: string) => void;
  onUnlockCar: (carId: string, price: number) => void;
  onUpdateCarColor: (carId: string, color: string, primaryColor: number) => void;
  onBack: () => void;
}

export const Garage: React.FC<GarageProps> = ({
  cars,
  selectedCarId,
  coins,
  onSelectCar,
  onUnlockCar,
  onUpdateCarColor,
  onBack
}) => {
  const [activeCarId, setActiveCarId] = useState<string>(selectedCarId);
  const activeCar = cars.find(c => c.id === activeCarId) || cars[0];

  const handleSelect = (car: CarConfig) => {
    audioManager.playClick();
    setActiveCarId(car.id);
    if (car.unlocked) {
      onSelectCar(car.id);
    }
  };

  const handleUnlock = (car: CarConfig) => {
    audioManager.playClick();
    if (coins >= car.price) {
      onUnlockCar(car.id, car.price);
    }
  };

  const handleColorChange = (hexColor: string) => {
    audioManager.playClick();
    const numColor = parseInt(hexColor.replace('#', ''), 16);
    onUpdateCarColor(activeCar.id, hexColor, numColor);
  };

  const colorPresets = [
    { name: 'Racing Red', hex: '#ef4444' },
    { name: 'Electric Blue', hex: '#3b82f6' },
    { name: 'Solar Gold', hex: '#f59e0b' },
    { name: 'Emerald Green', hex: '#10b981' },
    { name: 'Neon Purple', hex: '#8b5cf6' },
    { name: 'Obsidian Black', hex: '#111827' }
  ];

  return (
    <div className="relative w-full h-screen bg-slate-950 text-white flex flex-col overflow-hidden select-none font-sans">
      {/* Header */}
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
          GARAGE & SHOWROOM
        </h1>

        <div className="flex items-center gap-2 bg-slate-900/80 border border-amber-500/30 px-4 py-2 rounded-xl">
          <div className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center text-slate-950 font-bold text-xs">
            ¢
          </div>
          <span className="font-mono font-bold text-amber-400 tabular-nums text-lg">
            {coins.toLocaleString()}
          </span>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {/* Left Column: Car Selector list */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Select Vehicle</h2>
          <div className="flex flex-col gap-3">
            {cars.map((car) => {
              const isSelected = car.id === selectedCarId;
              const isActive = car.id === activeCarId;

              return (
                <div
                  key={car.id}
                  onClick={() => handleSelect(car)}
                  className={`relative p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-slate-900 border-amber-500/80 shadow-lg shadow-amber-500/10'
                      : 'bg-slate-900/40 border-white/10 hover:bg-slate-900/80'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
                      style={{ backgroundColor: car.color }}
                    >
                      <Zap className="w-6 h-6 text-white drop-shadow" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-lg">{car.name}</h3>
                        {isSelected && (
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
                            Equipped
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">{car.type}</p>
                    </div>
                  </div>

                  <div>
                    {car.unlocked ? (
                      <div className="text-slate-400">
                        {isSelected ? <Check className="w-6 h-6 text-emerald-400" /> : <span className="text-xs font-semibold text-blue-400">Select</span>}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold">
                        <Lock className="w-3.5 h-3.5" />
                        {car.price.toLocaleString()} ¢
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Car Inspection & Upgrades */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-slate-900/60 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">{activeCar.type}</span>
                <h2 className="text-3xl font-black text-white">{activeCar.name}</h2>
              </div>
              <div
                className="w-8 h-8 rounded-full border-2 border-white/20 shadow-md"
                style={{ backgroundColor: activeCar.color }}
              />
            </div>

            {/* Stats Bars */}
            <div className="space-y-4 mb-8">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                  <span className="flex items-center gap-1.5"><Gauge className="w-4 h-4 text-amber-400" /> Top Speed</span>
                  <span className="font-mono">{activeCar.speed} / 10</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full" style={{ width: `${(activeCar.speed / 10) * 100}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                  <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-blue-400" /> Acceleration</span>
                  <span className="font-mono">{activeCar.acceleration} / 10</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-blue-300 rounded-full" style={{ width: `${(activeCar.acceleration / 10) * 100}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                  <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-emerald-400" /> Handling</span>
                  <span className="font-mono">{activeCar.handling} / 10</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300 rounded-full" style={{ width: `${(activeCar.handling / 10) * 100}%` }} />
                </div>
              </div>
            </div>

            {/* Color Customizer */}
            {activeCar.unlocked && (
              <div className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-1.5">
                  <Palette className="w-4 h-4 text-purple-400" /> Custom Paint Finish
                </h3>
                <div className="flex items-center gap-3">
                  {colorPresets.map((preset) => (
                    <button
                      key={preset.hex}
                      onClick={() => handleColorChange(preset.hex)}
                      className={`w-10 h-10 rounded-xl border-2 transition-all cursor-pointer ${
                        activeCar.color === preset.hex ? 'border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'
                      }`}
                      style={{ backgroundColor: preset.hex }}
                      title={preset.name}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Button */}
          <div>
            {activeCar.unlocked ? (
              <button
                onClick={() => {
                  audioManager.playClick();
                  onSelectCar(activeCar.id);
                }}
                disabled={selectedCarId === activeCar.id}
                className={`w-full py-4 rounded-2xl font-bold text-base transition-all shadow-lg flex items-center justify-center gap-2 ${
                  selectedCarId === activeCar.id
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30 cursor-pointer active:scale-95'
                }`}
              >
                {selectedCarId === activeCar.id ? 'Equipped & Ready' : 'Equip Vehicle'}
              </button>
            ) : (
              <button
                onClick={() => handleUnlock(activeCar)}
                disabled={coins < activeCar.price}
                className={`w-full py-4 rounded-2xl font-bold text-base transition-all shadow-lg flex items-center justify-center gap-2 ${
                  coins >= activeCar.price
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20 cursor-pointer active:scale-95'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
                }`}
              >
                Unlock Vehicle ({activeCar.price.toLocaleString()} ¢)
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
