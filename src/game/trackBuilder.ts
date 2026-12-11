import * as THREE from 'three';

export interface TrackData {
  scene: THREE.Scene;
  curve: THREE.CatmullRomCurve3;
  checkpoints: THREE.Vector3[];
  trackLength: number;
}

export function buildTrackEnvironment(envType: 'city' | 'desert' | 'mountain' | 'night_neon' | 'forest'): TrackData {
  const scene = new THREE.Scene();

  // Fog & background color based on environment
  let fogColor = 0x111827;
  let skyColor = 0x1f2937;
  let groundColor = 0x374151;

  if (envType === 'city') {
    fogColor = 0x0f172a;
    skyColor = 0x1e293b;
    groundColor = 0x334155;
  } else if (envType === 'desert') {
    fogColor = 0xfef3c7;
    skyColor = 0xfde68a;
    groundColor = 0xd97706;
  } else if (envType === 'mountain') {
    fogColor = 0xe2e8f0;
    skyColor = 0xcfd8dc;
    groundColor = 0x64748b;
  } else if (envType === 'night_neon') {
    fogColor = 0x030712;
    skyColor = 0x090d16;
    groundColor = 0x111827;
  } else if (envType === 'forest') {
    fogColor = 0xecfdf5;
    skyColor = 0xd1fae5;
    groundColor = 0x065f46;
  }

  scene.background = new THREE.Color(skyColor);
  scene.fog = new THREE.FogExp2(fogColor, 0.0035);

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0xffffff, groundColor, 0.7);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
  dirLight.position.set(50, 100, 50);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 2048;
  dirLight.shadow.mapSize.height = 2048;
  dirLight.shadow.camera.near = 10;
  dirLight.shadow.camera.far = 500;
  const d = 150;
  dirLight.shadow.camera.left = -d;
  dirLight.shadow.camera.right = d;
  dirLight.shadow.camera.top = d;
  dirLight.shadow.camera.bottom = -d;
  scene.add(dirLight);

  // Ground plane
  const groundGeom = new THREE.PlaneGeometry(3000, 3000);
  const groundMat = new THREE.MeshStandardMaterial({
    color: groundColor,
    roughness: 0.9,
    metalness: 0.1
  });
  const ground = new THREE.Mesh(groundGeom, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  ground.receiveShadow = true;
  scene.add(ground);

  // Define Circuit Path (CatmullRomCurve3)
  const points = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0, -120),
    new THREE.Vector3(80, 0, -220),
    new THREE.Vector3(200, 0, -200),
    new THREE.Vector3(280, 0, -80),
    new THREE.Vector3(240, 0, 80),
    new THREE.Vector3(120, 0, 180),
    new THREE.Vector3(-60, 0, 180),
    new THREE.Vector3(-200, 0, 120),
    new THREE.Vector3(-260, 0, -50),
    new THREE.Vector3(-180, 0, -180),
    new THREE.Vector3(-100, 0, -120)
  ];

  const curve = new THREE.CatmullRomCurve3(points, true, 'centripetal', 0.05);
  const trackLength = curve.getLength();

  // Create Road Mesh using TubeGeometry or Extrude
  const roadWidth = 16;
  const roadGeom = new THREE.TubeGeometry(curve, 300, roadWidth / 2, 4, false);
  // Flatten tube geometry slightly to make it flat road
  const posAttr = roadGeom.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    let y = posAttr.getY(i);
    // Flatten Y closer to ground
    posAttr.setY(i, y * 0.05);
  }
  roadGeom.computeVertexNormals();

  const roadMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.8,
    metalness: 0.2
  });
  const roadMesh = new THREE.Mesh(roadGeom, roadMat);
  roadMesh.receiveShadow = true;
  scene.add(roadMesh);

  // Add Scenery along the curve
  const sampleCount = 120;
  const checkpoints: THREE.Vector3[] = [];

  for (let i = 0; i < sampleCount; i++) {
    const t = i / sampleCount;
    const pt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);

    checkpoints.push(pt.clone());

    // Perpendicular vector for roadside placement
    const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

    // Place scenery on left and right sides
    if (i % 2 === 0) {
      const offsetDist = 14 + Math.random() * 20;
      const side = i % 4 === 0 ? 1 : -1;
      const spawnPos = pt.clone().add(normal.clone().multiplyScalar(offsetDist * side));

      if (envType === 'city') {
        // Skyscraper building
        const height = 30 + Math.random() * 50;
        const bldGeom = new THREE.BoxGeometry(10 + Math.random() * 10, height, 10 + Math.random() * 10);
        const bldMat = new THREE.MeshStandardMaterial({
          color: 0x334155,
          metalness: 0.8,
          roughness: 0.2
        });
        const bld = new THREE.Mesh(bldGeom, bldMat);
        bld.position.set(spawnPos.x, height / 2, spawnPos.z);
        bld.castShadow = true;
        bld.receiveShadow = true;
        scene.add(bld);
      } else if (envType === 'forest' || envType === 'mountain') {
        // Pine tree / Redwood
        const treeGroup = new THREE.Group();
        const trunkGeom = new THREE.CylinderGeometry(0.8, 1.2, 8, 6);
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
        const trunk = new THREE.Mesh(trunkGeom, trunkMat);
        trunk.position.y = 4;
        treeGroup.add(trunk);

        const leavesGeom = new THREE.ConeGeometry(4, 14, 7);
        const leavesMat = new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.8 });
        const leaves = new THREE.Mesh(leavesGeom, leavesMat);
        leaves.position.y = 12;
        treeGroup.add(leaves);

        treeGroup.position.set(spawnPos.x, 0, spawnPos.z);
        scene.add(treeGroup);
      } else if (envType === 'desert') {
        // Rock formation / Cactus
        const rockGeom = new THREE.DodecahedronGeometry(3 + Math.random() * 4);
        const rockMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.9 });
        const rock = new THREE.Mesh(rockGeom, rockMat);
        rock.position.set(spawnPos.x, 2, spawnPos.z);
        rock.castShadow = true;
        scene.add(rock);
      } else if (envType === 'night_neon') {
        // Glowing neon pillar
        const pillarGeom = new THREE.CylinderGeometry(0.5, 0.5, 12, 8);
        const pillarMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
        const pillar = new THREE.Mesh(pillarGeom, pillarMat);
        pillar.position.set(spawnPos.x, 6, spawnPos.z);
        scene.add(pillar);
      }
    }
  }

  // Start / Finish Line Arch at t = 0
  const startPt = curve.getPointAt(0);
  const startTangent = curve.getTangentAt(0);
  const archGroup = new THREE.Group();

  const postGeom = new THREE.CylinderGeometry(0.4, 0.4, 10, 8);
  const postMat = new THREE.MeshStandardMaterial({ color: 0xf3f4f6, metalness: 0.5 });
  
  const leftPost = new THREE.Mesh(postGeom, postMat);
  leftPost.position.set(-9, 5, 0);
  archGroup.add(leftPost);

  const rightPost = new THREE.Mesh(postGeom, postMat);
  rightPost.position.set(9, 5, 0);
  archGroup.add(rightPost);

  const bannerGeom = new THREE.BoxGeometry(18, 2, 0.5);
  const bannerMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const banner = new THREE.Mesh(bannerGeom, bannerMat);
  banner.position.set(0, 10, 0);
  archGroup.add(banner);

  archGroup.position.copy(startPt);
  // Orient arch along tangent
  const angle = Math.atan2(startTangent.x, startTangent.z);
  archGroup.rotation.y = angle;
  scene.add(archGroup);

  return {
    scene,
    curve,
    checkpoints,
    trackLength
  };
}
