export type GameScreen = 
  | 'menu' 
  | 'garage' 
  | 'track_select' 
  | 'career' 
  | 'settings' 
  | 'how_to_play' 
  | 'racing' 
  | 'result';

export type GameMode = 'quick_race' | 'career' | 'time_trial' | 'challenge';

export interface CarConfig {
  id: string;
  name: string;
  type: 'Sports Car' | 'Supercar' | 'Muscle Car' | 'Hypercar' | 'Racing Car';
  speed: number;        // Top speed (1 - 10)
  acceleration: number; // Accel rate (1 - 10)
  handling: number;     // Turn responsiveness (1 - 10)
  price: number;        // Coin price (0 for default)
  unlocked: boolean;
  color: string;        // Hex color
  primaryColor: number;
  secondaryColor: number;
}

export interface TrackConfig {
  id: string;
  name: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  environment: 'city' | 'desert' | 'mountain' | 'night_neon' | 'forest';
  unlocked: boolean;
  laps: number;
  bestLapTime?: number;
}

export interface CareerLevel {
  id: number;
  title: string;
  trackId: string;
  opponentCount: number;
  targetPosition: number; // e.g. 1st, 3rd
  rewardCoins: number;
  unlocked: boolean;
  completed: boolean;
}

export interface GameSettings {
  soundVolume: number;
  musicVolume: number;
  graphicsQuality: 'low' | 'medium' | 'high';
  controlScheme: 'touch' | 'keyboard';
}

export interface PlayerStats {
  coins: number;
  selectedCarId: string;
  selectedTrackId: string;
  unlockedCars: string[];
  unlockedTracks: string[];
  careerLevel: number;
  totalRaces: number;
  wins: number;
}
