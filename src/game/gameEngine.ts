import * as THREE from 'three';
import { CarConfig, TrackConfig } from '../types';
import { createCarModel } from './carModels';
import { buildTrackEnvironment, TrackData } from './trackBuilder';
import { audioManager } from '../utils/audio';

export interface GameEngineOptions {
  container: HTMLDivElement;
  car: CarConfig;
  track: TrackConfig;
  opponentCount: number;
  onUpdateHud: (hud: {
    speed: number;
    nitro: number;
    lap: number;
    totalLaps: number;
    position: number;
    lapTime: number;
    bestLapTime: number;
  }) => void;
  onRaceEnd: (won: boolean, position: number, coinsEarned: number, bestLapTime: number) => void;
}

export class GameEngine {
  private container: HTMLDivElement;
  private carConfig: CarConfig;
  private trackConfig: TrackConfig;
  private opponentCount: number;
  private onUpdateHud: GameEngineOptions['onUpdateHud'];
  private onRaceEnd: GameEngineOptions['onRaceEnd'];

  private renderer!: THREE.WebGLRenderer;
  private camera!: THREE.PerspectiveCamera;
  private trackData!: TrackData;
  private playerCar!: THREE.Group;
  private aiCars: { group: THREE.Group; progress: number; speed: number; laneOffset: number }[] = [];

  private animationFrameId: number = 0;
  private clock = new THREE.Clock();

  // Physics state
  private carPosition = new THREE.Vector3(0, 0, 0);
  private carRotation = 0; // Heading angle in radians
  private currentSpeed = 0;
  private maxSpeed = 120;
  private accelerationRate = 15;
  private brakingRate = 30;
  private friction = 0.98;
  private steeringSpeed = 2.2;

  // Nitro state
  private nitroAmount = 100; // 0 to 100
  private isNitroActive = false;

  // Race progression
  private currentLap = 1;
  private totalLaps = 3;
  private trackProgress = 0.0; // 0.0 to 1.0 along curve
  private currentCheckpointIdx = 0;
  private lapStartTime = 0;
  private currentLapTime = 0;
  private bestLapTime = 0;
  private isRaceFinished = false;

  // Input states
  private keys: { [key: string]: boolean } = {};
  private touchInputs = { left: false, right: false, accel: false, brake: false, nitro: false };

  constructor(options: GameEngineOptions) {
    this.container = options.container;
    this.carConfig = options.car;
    this.trackConfig = options.track;
    this.opponentCount = options.opponentCount;
    this.onUpdateHud = options.onUpdateHud;
    this.onRaceEnd = options.onRaceEnd;

    this.totalLaps = options.track.laps || 3;
    this.maxSpeed = 100 + options.car.speed * 18;
    this.accelerationRate = 10 + options.car.acceleration * 2.5;

    this.initScene();
    this.initControls();
  }

  private initScene() {
    // Renderer
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);

    // Camera
    this.camera = new THREE.PerspectiveCamera(65, width / height, 0.5, 1000);

    // Track Environment
    this.trackData = buildTrackEnvironment(this.trackConfig.environment);

    // Spawn Player Car at curve start (t = 0)
    const startPoint = this.trackData.curve.getPointAt(0);
    const startTangent = this.trackData.curve.getTangentAt(0);
    this.carPosition.copy(startPoint);
    this.carRotation = Math.atan2(startTangent.x, startTangent.z);

    this.playerCar = createCarModel(this.carConfig);
    this.playerCar.position.copy(this.carPosition);
    this.playerCar.rotation.y = this.carRotation;
    this.trackData.scene.add(this.playerCar);

    // Spawn AI Cars slightly behind or ahead
    const aiColors = [0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6];
    for (let i = 0; i < this.opponentCount; i++) {
      const aiConfig: CarConfig = {
        ...this.carConfig,
        id: `ai_${i}`,
        name: `AI Opponent ${i + 1}`,
        primaryColor: aiColors[i % aiColors.length]
      };
      const aiGroup = createCarModel(aiConfig);
      const offsetProgress = 0.005 * (i + 1);
      const pt = this.trackData.curve.getPointAt(offsetProgress);
      aiGroup.position.copy(pt);
      this.trackData.scene.add(aiGroup);

      this.aiCars.push({
        group: aiGroup,
        progress: offsetProgress,
        speed: 0.75 + Math.random() * 0.15,
        laneOffset: (i % 2 === 0 ? 1 : -1) * 3
      });
    }

    // Start engine sound
    audioManager.startEngine(0);
    this.lapStartTime = performance.now();

    // Handle resize
    window.addEventListener('resize', this.onWindowResize);

    // Start loop
    this.animate();
  }

  private initControls() {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
  }

  private handleKeyDown = (e: KeyboardEvent) => {
    this.keys[e.key.toLowerCase()] = true;
    if (e.key === ' ' || e.key === 'Shift') {
      e.preventDefault();
    }
  };

  private handleKeyUp = (e: KeyboardEvent) => {
    this.keys[e.key.toLowerCase()] = false;
  };

  public setTouchInput(action: 'left' | 'right' | 'accel' | 'brake' | 'nitro', active: boolean) {
    this.touchInputs[action] = active;
  }

  private onWindowResize = () => {
    if (!this.container) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  private animate = () => {
    if (this.isRaceFinished) return;
    this.animationFrameId = requestAnimationFrame(this.animate);

    const dt = Math.min(this.clock.getDelta(), 0.1);
    this.updatePhysics(dt);
    this.updateAI(dt);
    this.updateCamera();

    this.renderer.render(this.trackData.scene, this.camera);
  };

  private updatePhysics(dt: number) {
    const isForward = this.keys['arrowup'] || this.keys['w'] || this.touchInputs.accel;
    const isBackward = this.keys['arrowdown'] || this.keys['s'] || this.touchInputs.brake;
    const isLeft = this.keys['arrowleft'] || this.keys['a'] || this.touchInputs.left;
    const isRight = this.keys['arrowright'] || this.keys['d'] || this.touchInputs.right;
    const isNitroKey = this.keys['shift'] || this.touchInputs.nitro;

    // Nitro handling
    if (isNitroKey && this.nitroAmount > 5) {
      this.isNitroActive = true;
      this.nitroAmount = Math.max(0, this.nitroAmount - dt * 35);
      if (Math.random() < 0.2) audioManager.playNitro();
    } else {
      this.isNitroActive = false;
      if (!isNitroKey && this.nitroAmount < 100) {
        this.nitroAmount = Math.min(100, this.nitroAmount + dt * 10); // recharge
      }
    }

    const effectiveMaxSpeed = this.maxSpeed * (this.isNitroActive ? 1.4 : 1.0);
    const handlingMultiplier = 0.6 + (this.carConfig.handling / 10) * 0.4;

    // Steering
    if (isLeft && Math.abs(this.currentSpeed) > 2) {
      this.carRotation += this.steeringSpeed * handlingMultiplier * dt * (this.currentSpeed / this.maxSpeed);
    }
    if (isRight && Math.abs(this.currentSpeed) > 2) {
      this.carRotation -= this.steeringSpeed * handlingMultiplier * dt * (this.currentSpeed / this.maxSpeed);
    }

    // Acceleration & Braking
    if (isForward) {
      this.currentSpeed += this.accelerationRate * (this.isNitroActive ? 1.6 : 1.0) * dt;
    } else if (isBackward) {
      this.currentSpeed -= this.brakingRate * dt;
    } else {
      // Natural friction
      this.currentSpeed *= Math.pow(this.friction, dt * 60);
    }

    this.currentSpeed = Math.max(-20, Math.min(effectiveMaxSpeed, this.currentSpeed));

    // Move car forward along heading angle
    const moveDir = new THREE.Vector3(Math.sin(this.carRotation), 0, Math.cos(this.carRotation));
    this.carPosition.addScaledVector(moveDir, this.currentSpeed * dt);
    this.playerCar.position.copy(this.carPosition);
    this.playerCar.rotation.y = this.carRotation;

    // Road boundary collision check (distance to track curve)
    const closestPointInfo = this.getClosestCurvePoint(this.carPosition);
    const distToRoad = this.carPosition.distanceTo(closestPointInfo.point);
    if (distToRoad > 12) {
      // Slow down off-road
      this.currentSpeed *= 0.95;
    }

    // Update audio engine
    audioManager.updateEngine(Math.abs(this.currentSpeed) / this.maxSpeed, this.isNitroActive);

    // Track progression & checkpoints
    this.trackProgress = closestPointInfo.t;
    this.checkLapProgress(closestPointInfo.t);

    // Update HUD
    this.currentLapTime = (performance.now() - this.lapStartTime) / 1000;
    const playerRank = this.calculatePlayerRank();

    this.onUpdateHud({
      speed: Math.round(Math.abs(this.currentSpeed) * 2.2), // km/h or mph display
      nitro: Math.round(this.nitroAmount),
      lap: this.currentLap,
      totalLaps: this.totalLaps,
      position: playerRank,
      lapTime: this.currentLapTime,
      bestLapTime: this.bestLapTime
    });
  }

  private getClosestCurvePoint(pos: THREE.Vector3) {
    // Approximate closest t on curve
    let closestT = 0;
    let minDist = Infinity;
    const samples = 200;
    let closestPoint = new THREE.Vector3();

    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const pt = this.trackData.curve.getPointAt(t);
      const d = pos.distanceToSquared(pt);
      if (d < minDist) {
        minDist = d;
        closestT = t;
        closestPoint = pt;
      }
    }
    return { t: closestT, point: closestPoint };
  }

  private updateAI(dt: number) {
    this.aiCars.forEach((ai) => {
      ai.progress = (ai.progress + ai.speed * 0.008 * dt) % 1.0;
      const pt = this.trackData.curve.getPointAt(ai.progress);
      const tangent = this.trackData.curve.getTangentAt(ai.progress);
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      const targetPos = pt.clone().add(normal.multiplyScalar(ai.laneOffset));
      ai.group.position.copy(targetPos);
      const angle = Math.atan2(tangent.x, tangent.z);
      ai.group.rotation.y = angle;
    });
  }

  private updateCamera() {
    const idealOffset = new THREE.Vector3(
      -Math.sin(this.carRotation) * 6,
      3.5,
      -Math.cos(this.carRotation) * 8
    );
    const idealLookAt = this.carPosition.clone().add(new THREE.Vector3(0, 1, 0));

    const targetCamPos = this.carPosition.clone().add(idealOffset);
    this.camera.position.lerp(targetCamPos, 0.15);
    this.camera.lookAt(idealLookAt);
  }

  private checkLapProgress(t: number) {
    // If player crosses t=0.99 -> 0.01
    if (t < 0.1 && this.trackProgress > 0.9) {
      if (this.currentLap < this.totalLaps) {
        this.completeLap();
      } else {
        this.finishRace();
      }
    }
  }

  private completeLap() {
    if (this.currentLapTime < this.bestLapTime || this.bestLapTime === 0) {
      this.bestLapTime = this.currentLapTime;
    }
    this.currentLap++;
    this.lapStartTime = performance.now();
  }

  private calculatePlayerRank(): number {
    let rank = 1 + this.aiCars.filter(ai => ai.progress > this.trackProgress).length;
    return rank;
  }

  private finishRace() {
    if (this.isRaceFinished) return;
    this.isRaceFinished = true;
    cancelAnimationFrame(this.animationFrameId);
    audioManager.stopEngine();

    const finalPosition = this.calculatePlayerRank();
    const won = finalPosition === 1;
    const coinsEarned = won ? 2500 : 500;

    if (won) {
      audioManager.playVictory();
    }

    if (this.currentLapTime < this.bestLapTime || this.bestLapTime === 0) {
      this.bestLapTime = this.currentLapTime;
    }

    this.onRaceEnd(won, finalPosition, coinsEarned, this.bestLapTime);
  }

  public destroy() {
    cancelAnimationFrame(this.animationFrameId);
    audioManager.stopEngine();
    window.removeEventListener('resize', this.onWindowResize);
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    if (this.renderer && this.renderer.domElement) {
      this.renderer.domElement.remove();
      this.renderer.dispose();
    }
  }
}
