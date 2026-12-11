import * as THREE from 'three';
import { CarConfig } from '../types';

export function createCarModel(config: CarConfig): THREE.Group {
  const carGroup = new THREE.Group();
  carGroup.name = `car_${config.id}`;

  // Materials
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: config.primaryColor,
    metalness: 0.85,
    roughness: 0.15,
    envMapIntensity: 1.5
  });

  const secondaryMaterial = new THREE.MeshStandardMaterial({
    color: config.secondaryColor,
    metalness: 0.5,
    roughness: 0.4
  });

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x111827,
    metalness: 0.1,
    roughness: 0.1,
    transmission: 0.9,
    transparent: true,
    opacity: 0.8,
    ior: 1.5
  });

  const wheelMaterial = new THREE.MeshStandardMaterial({
    color: 0x1f2937,
    metalness: 0.2,
    roughness: 0.8
  });

  const rimMaterial = new THREE.MeshStandardMaterial({
    color: 0xd1d5db,
    metalness: 0.9,
    roughness: 0.2
  });

  const headlightMaterial = new THREE.MeshBasicMaterial({
    color: 0xfef08a
  });

  const taillightMaterial = new THREE.MeshBasicMaterial({
    color: 0xef4444
  });

  // 1. Main Chassis Hull (Part 1)
  const chassisGeom = new THREE.BoxGeometry(1.8, 0.5, 4.2);
  chassisGeom.translate(0, 0.4, 0);
  const chassis = new THREE.Mesh(chassisGeom, bodyMaterial);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  carGroup.add(chassis);

  // 2. Cabin / Canopy (Part 2)
  const cabinGeom = new THREE.BoxGeometry(1.5, 0.6, 2.0);
  cabinGeom.translate(0, 0.85, -0.2);
  const cabin = new THREE.Mesh(cabinGeom, glassMaterial);
  cabin.castShadow = true;
  carGroup.add(cabin);

  // 3. Engine Hood scoop / Front bumper lip (Part 3)
  const hoodGeom = new THREE.BoxGeometry(1.7, 0.2, 1.2);
  hoodGeom.translate(0, 0.55, 1.2);
  const hood = new THREE.Mesh(hoodGeom, bodyMaterial);
  carGroup.add(hood);

  // 4. Rear Spoiler (Part 4)
  const spoilerBaseGeom = new THREE.BoxGeometry(1.7, 0.1, 0.6);
  spoilerBaseGeom.translate(0, 1.1, -1.8);
  const spoiler = new THREE.Mesh(spoilerBaseGeom, secondaryMaterial);
  carGroup.add(spoiler);

  const pillar1Geom = new THREE.BoxGeometry(0.1, 0.4, 0.1);
  pillar1Geom.translate(-0.7, 0.9, -1.8);
  const pillar1 = new THREE.Mesh(pillar1Geom, secondaryMaterial);
  carGroup.add(pillar1);

  const pillar2Geom = new THREE.BoxGeometry(0.1, 0.4, 0.1);
  pillar2Geom.translate(0.7, 0.9, -1.8);
  const pillar2 = new THREE.Mesh(pillar2Geom, secondaryMaterial);
  carGroup.add(pillar2);

  // 5. Headlights (Part 5)
  const lightGeom = new THREE.BoxGeometry(0.4, 0.15, 0.1);
  const leftLight = new THREE.Mesh(lightGeom, headlightMaterial);
  leftLight.position.set(-0.6, 0.45, 2.11);
  carGroup.add(leftLight);

  const rightLight = new THREE.Mesh(lightGeom, headlightMaterial);
  rightLight.position.set(0.6, 0.45, 2.11);
  carGroup.add(rightLight);

  // 6. Taillights (Part 6)
  const tailGeom = new THREE.BoxGeometry(1.4, 0.12, 0.1);
  const tailLight = new THREE.Mesh(tailGeom, taillightMaterial);
  tailLight.position.set(0, 0.45, -2.11);
  carGroup.add(tailLight);

  // 7. Wheels (Parts 7, 8, 9, 10)
  const wheelGeom = new THREE.CylinderGeometry(0.38, 0.38, 0.35, 24);
  wheelGeom.rotateZ(Math.PI / 2);

  const wheelPositions = [
    [-1.0, 0.38, 1.3],   // Front Left
    [1.0, 0.38, 1.3],    // Front Right
    [-1.0, 0.38, -1.3],  // Rear Left
    [1.0, 0.38, -1.3]    // Rear Right
  ];

  const wheelsGroup = new THREE.Group();
  wheelsGroup.name = 'wheels';

  wheelPositions.forEach((pos) => {
    const wheel = new THREE.Mesh(wheelGeom, wheelMaterial);
    wheel.position.set(pos[0], pos[1], pos[2]);
    wheel.castShadow = true;
    wheelsGroup.add(wheel);

    // Rim hubcap
    const rimGeom = new THREE.CylinderGeometry(0.2, 0.2, 0.37, 12);
    rimGeom.rotateZ(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeom, rimMaterial);
    rim.position.set(pos[0] + (pos[0] > 0 ? 0.02 : -0.02), pos[1], pos[2]);
    wheelsGroup.add(rim);
  });

  carGroup.add(wheelsGroup);

  // Ground pivot correction
  carGroup.position.y = 0;
  return carGroup;
}
