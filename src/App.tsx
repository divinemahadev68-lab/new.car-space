import React, { useState, useEffect, useRef } from 'react';
import {
  GameScreen,
  GameMode,
  CarConfig,
  TrackConfig,
  CareerLevel,
  GameSettings,
  PlayerStats
} from './types';
import {
  loadPlayerStats,
  savePlayerStats,
  loadCars,
  saveCars,
  loadTracks,
  saveTracks,
  loadCareerLevels,
  saveCareerLevels,
  loadSettings,
  saveSettings
} from './utils/storage';
import { MainMenu } from './components/MainMenu';
import { Garage } from './components/Garage';
import { TrackSelect } from './components/TrackSelect';
import { CareerMode } from './components/CareerMode';
import { SettingsModal } from './components/SettingsModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { GameHud } from './components/GameHud';
import { MobileControls } from './components/MobileControls';
import { RaceResultModal } from './components/RaceResultModal';
import { GameEngine } from './game/gameEngine';
import { audioManager } from './utils/audio';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('menu');
  const [gameMode, setGameMode] = useState<GameMode>('quick_race');
  const [activeCareerLevel, setActiveCareerLevel] = useState<CareerLevel | null>(null);

  // Persistent storage state
  const [stats, setStats] = useState<PlayerStats>(loadPlayerStats);
  const [cars, setCars] = useState<CarConfig[]>(loadCars);
  const [tracks, setTracks] = useState<TrackConfig[]>(loadTracks);
  const [careerLevels, setCareerLevels] = useState<CareerLevel[]>(loadCareerLevels);
  const [settings, setSettings] = useState<GameSettings>(loadSettings);

  // In-game HUD state
  const [hudState, setHudState] = useState({
    speed: 0,
    nitro: 100,
    lap: 1,
    totalLaps: 3,
    position: 1,
    lapTime: 0,
    bestLapTime: 0
  });

  const [raceResult, setRaceResult] = useState<{
    won: boolean;
    position: number;
    coinsEarned: number;
    bestLapTime: number;
  } | null>(null);

  const [isPaused, setIsPaused] = useState(false);

  // Game Engine ref
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<GameEngine | null>(null);

  // Sync settings volume
  useEffect(() => {
    audioManager.setVolume(settings.soundVolume);
  }, [settings]);

  // Start Race handler
  const handleStartRace = (mode: GameMode, careerLevel?: CareerLevel) => {
    setGameMode(mode);
    if (careerLevel) {
      setActiveCareerLevel(careerLevel);
    }
    setScreen('racing');
    setRaceResult(null);
    setIsPaused(false);
  };

  // Mount Game Engine when screen is 'racing'
  useEffect(() => {
    if (screen === 'racing' && canvasContainerRef.current) {
      const selectedCar = cars.find(c => c.id === stats.selectedCarId) || cars[0];
      const trackId = activeCareerLevel
        ? activeCareerLevel.trackId
        : stats.selectedTrackId;
      const selectedTrack = tracks.find(t => t.id === trackId) || tracks[0];
      const opponentCount = activeCareerLevel ? activeCareerLevel.opponentCount : 3;

      const engine = new GameEngine({
        container: canvasContainerRef.current,
        car: selectedCar,
        track: selectedTrack,
        opponentCount,
        onUpdateHud: (hud) => {
          setHudState(hud);
        },
        onRaceEnd: (won, position, coinsEarned, bestLapTime) => {
          setRaceResult({ won, position, coinsEarned, bestLapTime });
          setScreen('result');

          // Update stats & coins
          const newCoins = stats.coins + coinsEarned;
          const newTotalRaces = stats.totalRaces + 1;
          const newWins = stats.wins + (won ? 1 : 0);

          let newCareerLevel = stats.careerLevel;
          if (gameMode === 'career' && won && activeCareerLevel) {
            // Unlock next career level
            const nextLevelId = activeCareerLevel.id + 1;
            const updatedLevels = careerLevels.map(lvl => {
              if (lvl.id === activeCareerLevel.id) return { ...lvl, completed: true };
              if (lvl.id === nextLevelId) return { ...lvl, unlocked: true };
              return lvl;
            });
            setCareerLevels(updatedLevels);
            saveCareerLevels(updatedLevels);
            newCareerLevel = Math.max(newCareerLevel, nextLevelId);
          }

          // Update best lap time on track
          const updatedTracks = tracks.map(t => {
            if (t.id === selectedTrack.id) {
              const currentBest = t.bestLapTime || Infinity;
              if (bestLapTime < currentBest) {
                return { ...t, bestLapTime };
              }
            }
            return t;
          });
          setTracks(updatedTracks);
          saveTracks(updatedTracks);

          const updatedStats: PlayerStats = {
            ...stats,
            coins: newCoins,
            totalRaces: newTotalRaces,
            wins: newWins,
            careerLevel: newCareerLevel
          };
          setStats(updatedStats);
          savePlayerStats(updatedStats);
        }
      });

      engineRef.current = engine;

      return () => {
        engine.destroy();
        engineRef.current = null;
      };
    }
  }, [screen, activeCareerLevel]);

  // Handle Touch Inputs
  const handleTouchInput = (action: 'left' | 'right' | 'accel' | 'brake' | 'nitro', active: boolean) => {
    if (engineRef.current) {
      engineRef.current.setTouchInput(action, active);
    }
  };

  return (
    <div className="w-full h-screen bg-slate-950 text-white overflow-hidden select-none font-sans">
      {screen === 'menu' && (
        <MainMenu
          coins={stats.coins}
          onNavigate={(s) => setScreen(s)}
          onStartQuickRace={() => handleStartRace('quick_race')}
          onStartCareer={() => handleStartRace('career', careerLevels[0])}
          onStartTimeTrial={() => handleStartRace('time_trial')}
        />
      )}

      {screen === 'garage' && (
        <Garage
          cars={cars}
          selectedCarId={stats.selectedCarId}
          coins={stats.coins}
          onSelectCar={(carId) => {
            const updated = { ...stats, selectedCarId: carId };
            setStats(updated);
            savePlayerStats(updated);
          }}
          onUnlockCar={(carId, price) => {
            const newCoins = stats.coins - price;
            const updatedCars = cars.map(c => c.id === carId ? { ...c, unlocked: true } : c);
            const updatedUnlockedCars = [...stats.unlockedCars, carId];
            const updatedStats = { ...stats, coins: newCoins, unlockedCars: updatedUnlockedCars, selectedCarId: carId };

            setCars(updatedCars);
            setStats(updatedStats);
            saveCars(updatedCars);
            savePlayerStats(updatedStats);
          }}
          onUpdateCarColor={(carId, color, primaryColor) => {
            const updatedCars = cars.map(c => c.id === carId ? { ...c, color, primaryColor } : c);
            setCars(updatedCars);
            saveCars(updatedCars);
          }}
          onBack={() => setScreen('menu')}
        />
      )}

      {screen === 'track_select' && (
        <TrackSelect
          tracks={tracks}
          selectedTrackId={stats.selectedTrackId}
          onSelectTrack={(trackId) => {
            const updated = { ...stats, selectedTrackId: trackId };
            setStats(updated);
            savePlayerStats(updated);
          }}
          onBack={() => setScreen('menu')}
          onStartRace={() => handleStartRace('quick_race')}
        />
      )}

      {screen === 'career' && (
        <CareerMode
          levels={careerLevels}
          onSelectLevel={(level) => handleStartRace('career', level)}
          onBack={() => setScreen('menu')}
        />
      )}

      {screen === 'settings' && (
        <SettingsModal
          settings={settings}
          onUpdateSettings={(newSet) => {
            setSettings(newSet);
            saveSettings(newSet);
          }}
          onBack={() => setScreen('menu')}
        />
      )}

      {screen === 'how_to_play' && (
        <HowToPlayModal onBack={() => setScreen('menu')} />
      )}

      {screen === 'racing' && (
        <div className="relative w-full h-screen">
          {/* Three.js Canvas Container */}
          <div ref={canvasContainerRef} className="absolute inset-0 w-full h-full" />

          {/* HUD Overlay */}
          <GameHud
            speed={hudState.speed}
            nitro={hudState.nitro}
            lap={hudState.lap}
            totalLaps={hudState.totalLaps}
            position={hudState.position}
            lapTime={hudState.lapTime}
            bestLapTime={hudState.bestLapTime}
            onPause={() => setIsPaused(true)}
          />

          {/* Mobile Touch Controls */}
          <MobileControls onInput={handleTouchInput} />

          {/* Pause Modal */}
          {isPaused && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-6 z-50">
              <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl space-y-4">
                <h2 className="text-2xl font-black text-white">GAME PAUSED</h2>
                <button
                  onClick={() => setIsPaused(false)}
                  className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg shadow-blue-600/30 cursor-pointer"
                >
                  Resume Race
                </button>
                <button
                  onClick={() => {
                    if (engineRef.current) engineRef.current.destroy();
                    setScreen('menu');
                  }}
                  className="w-full py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all cursor-pointer"
                >
                  Quit to Menu
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {screen === 'result' && raceResult && (
        <RaceResultModal
          won={raceResult.won}
          position={raceResult.position}
          coinsEarned={raceResult.coinsEarned}
          bestLapTime={raceResult.bestLapTime}
          onRestart={() => handleStartRace(gameMode, activeCareerLevel || undefined)}
          onMenu={() => setScreen('menu')}
        />
      )}
    </div>
  );
}
