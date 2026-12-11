import { CarConfig, GameSettings, PlayerStats, TrackConfig, CareerLevel } from '../types';

export const DEFAULT_CARS: CarConfig[] = [
  {
    id: 'sports_car',
    name: 'Vortex GT',
    type: 'Sports Car',
    speed: 6,
    acceleration: 7,
    handling: 8,
    price: 0,
    unlocked: true,
    color: '#ef4444',
    primaryColor: 0xef4444,
    secondaryColor: 0x111827
  },
  {
    id: 'muscle_car',
    name: 'Thunderbolt V8',
    type: 'Muscle Car',
    speed: 7,
    acceleration: 8,
    handling: 5,
    price: 2500,
    unlocked: false,
    color: '#f59e0b',
    primaryColor: 0xf59e0b,
    secondaryColor: 0x1f2937
  },
  {
    id: 'supercar',
    name: 'Apex Viper',
    type: 'Supercar',
    speed: 8,
    acceleration: 8,
    handling: 8,
    price: 6000,
    unlocked: false,
    color: '#3b82f6',
    primaryColor: 0x3b82f6,
    secondaryColor: 0x0f172a
  },
  {
    id: 'hypercar',
    name: 'Eclipse X',
    type: 'Hypercar',
    speed: 10,
    acceleration: 9,
    handling: 9,
    price: 15000,
    unlocked: false,
    color: '#8b5cf6',
    primaryColor: 0x8b5cf6,
    secondaryColor: 0x030712
  },
  {
    id: 'racing_car',
    name: 'Formula Apex',
    type: 'Racing Car',
    speed: 9,
    acceleration: 10,
    handling: 10,
    price: 25000,
    unlocked: false,
    color: '#10b981',
    primaryColor: 0x10b981,
    secondaryColor: 0x064e3b
  }
];

export const DEFAULT_TRACKS: TrackConfig[] = [
  {
    id: 'city',
    name: 'Metro City Circuit',
    description: 'High-speed urban racing through towering skyscrapers and neon avenues.',
    difficulty: 'Easy',
    environment: 'city',
    unlocked: true,
    laps: 3
  },
  {
    id: 'desert',
    name: 'Sahara Highway',
    description: 'Blistering desert straightaways and sweeping sun-baked dunes.',
    difficulty: 'Medium',
    environment: 'desert',
    unlocked: true,
    laps: 3
  },
  {
    id: 'mountain',
    name: 'Alpine Pass',
    description: 'Treacherous mountain hairpin turns and steep elevation drops.',
    difficulty: 'Hard',
    environment: 'mountain',
    unlocked: false,
    laps: 3
  },
  {
    id: 'night_neon',
    name: 'Cyber Neon Speedway',
    description: 'Futuristic glowing neon circuit with futuristic lighting and high-speed chicanes.',
    difficulty: 'Hard',
    environment: 'night_neon',
    unlocked: false,
    laps: 3
  },
  {
    id: 'forest',
    name: 'Redwood Valley',
    description: 'Dappled sunlight through ancient towering redwoods and winding river roads.',
    difficulty: 'Expert',
    environment: 'forest',
    unlocked: false,
    laps: 4
  }
];

export const DEFAULT_CAREER_LEVELS: CareerLevel[] = [
  { id: 1, title: 'Rookie Circuit', trackId: 'city', opponentCount: 2, targetPosition: 1, rewardCoins: 1000, unlocked: true, completed: false },
  { id: 2, title: 'Desert Sprint', trackId: 'desert', opponentCount: 3, targetPosition: 1, rewardCoins: 2000, unlocked: false, completed: false },
  { id: 3, title: 'Mountain Climb', trackId: 'mountain', opponentCount: 3, targetPosition: 1, rewardCoins: 3500, unlocked: false, completed: false },
  { id: 4, title: 'Cyber GP Night', trackId: 'night_neon', opponentCount: 4, targetPosition: 1, rewardCoins: 5000, unlocked: false, completed: false },
  { id: 5, title: 'Redwood Championship', trackId: 'forest', opponentCount: 4, targetPosition: 1, rewardCoins: 10000, unlocked: false, completed: false },
];

export const STORAGE_KEYS = {
  STATS: 'speed_legends_stats',
  CARS: 'speed_legends_cars',
  TRACKS: 'speed_legends_tracks',
  CAREER: 'speed_legends_career',
  SETTINGS: 'speed_legends_settings'
};

export function loadPlayerStats(): PlayerStats {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.STATS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(e);
  }
  return {
    coins: 3500, // Starter coins
    selectedCarId: 'sports_car',
    selectedTrackId: 'city',
    unlockedCars: ['sports_car'],
    unlockedTracks: ['city', 'desert'],
    careerLevel: 1,
    totalRaces: 0,
    wins: 0
  };
}

export function savePlayerStats(stats: PlayerStats) {
  try {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  } catch (e) {
    console.error(e);
  }
}

export function loadCars(): CarConfig[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CARS);
    if (data) {
      const saved: CarConfig[] = JSON.parse(data);
      return DEFAULT_CARS.map(def => {
        const found = saved.find(s => s.id === def.id);
        return found ? { ...def, unlocked: found.unlocked, color: found.color } : def;
      });
    }
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_CARS;
}

export function saveCars(cars: CarConfig[]) {
  try {
    localStorage.setItem(STORAGE_KEYS.CARS, JSON.stringify(cars));
  } catch (e) {
    console.error(e);
  }
}

export function loadTracks(): TrackConfig[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TRACKS);
    if (data) {
      const saved: TrackConfig[] = JSON.parse(data);
      return DEFAULT_TRACKS.map(def => {
        const found = saved.find(s => s.id === def.id);
        return found ? { ...def, unlocked: found.unlocked, bestLapTime: found.bestLapTime } : def;
      });
    }
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_TRACKS;
}

export function saveTracks(tracks: TrackConfig[]) {
  try {
    localStorage.setItem(STORAGE_KEYS.TRACKS, JSON.stringify(tracks));
  } catch (e) {
    console.error(e);
  }
}

export function loadCareerLevels(): CareerLevel[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CAREER);
    if (data) {
      const saved: CareerLevel[] = JSON.parse(data);
      return DEFAULT_CAREER_LEVELS.map(def => {
        const found = saved.find(s => s.id === def.id);
        return found ? { ...def, unlocked: found.unlocked, completed: found.completed } : def;
      });
    }
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_CAREER_LEVELS;
}

export function saveCareerLevels(levels: CareerLevel[]) {
  try {
    localStorage.setItem(STORAGE_KEYS.CAREER, JSON.stringify(levels));
  } catch (e) {
    console.error(e);
  }
}

export function loadSettings(): GameSettings {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(e);
  }
  return {
    soundVolume: 0.8,
    musicVolume: 0.6,
    graphicsQuality: 'high',
    controlScheme: 'keyboard'
  };
}

export function saveSettings(settings: GameSettings) {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error(e);
  }
}
