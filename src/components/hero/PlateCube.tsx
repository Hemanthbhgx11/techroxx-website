import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { ExplosionAnimState, mulberry32 } from './useExplosionTimeline';
import { PILLARS } from '@/data/siteData';

interface PlateSpec {
  basePos: THREE.Vector3;
  normal: THREE.Vector3;
  tangentA: THREE.Vector3;
  tangentB: THREE.Vector3;
  faceQuat: THREE.Quaternion;
  flyDist: number;
  tangOffsetA: number;
  tangOffsetB: number;
  spinAxis: THREE.Vector3;
  spinAngle: number;
  driftDir: THREE.Vector3;
  stagger: number;
  isCenter: boolean;
  faceIndex: number;
}

const FACES = [
  { normal: new THREE.Vector3(0, 0, 1), up: new THREE.Vector3(0, 1, 0), label: PILLARS[0].faceCode }, // front
  { normal: new THREE.Vector3(1, 0, 0), up: new THREE.Vector3(0, 1, 0), label: PILLARS[1].faceCode }, // right
  { normal: new THREE.Vector3(0, 1, 0), up: new THREE.Vector3(0, 0, -1), label: PILLARS[2].faceCode }, // top
  { normal: new THREE.Vector3(0, 0, -1), up: new THREE.Vector3(0, 1, 0), label: PILLARS[3].faceCode }, // back
  { normal: new THREE.Vector3(-1, 0, 0), up: new THREE.Vector3(0, 1, 0), label: PILLARS[4].faceCode }, // left
  { normal: new THREE.Vector3(0, -1, 0), up: new THREE.Vector3(0, 0, 1), label: PILLARS[5].faceCode }, // bottom
];

function createBrushedNormalMap(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = 'rgb(128,128,255)';
    ctx.fillRect(0, 0, 128, 128);
    const rand = mulberry32(42);
    for (let y = 0; y < 128; y++) {
      const shade = 122 + Math.floor(rand() * 12);
      ctx.fillStyle = `rgb(${shade}, 128, 255)`;
      ctx.fillRect(0, y, 128, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createLogoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 256);
    ctx.save();
    ctx.translate(48, 52);
    ctx.scale(3.3, 3.3);
    const p = new Path2D(
      'M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z'
    );
    ctx.fillStyle = '#FF4D6D';
    ctx.fill(p);
    ctx.restore();
  }
  return new THREE.CanvasTexture(canvas);
}

interface PlateCubeProps {
  animRef: React.MutableRefObject<ExplosionAnimState>;
  isMobile: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

export const PlateCube: React.FC<PlateCubeProps> = ({ animRef, isMobile, mouseRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const wineBackingRef = useRef<THREE.InstancedMesh>(null);
  const seamMeshRef = useRef<THREE.Mesh>(null);
  const scanMeshRef = useRef<THREE.Mesh>(null);
  const logoMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const gridCount = isMobile ? 2 : 3;
  const plateSize = isMobile ? 1.14 : 0.76;
  const step = isMobile ? 1.2 : 0.8;
  const halfCube = 1.2; // 2.4 / 2

  const normalMap = useMemo(() => createBrushedNormalMap(), []);
  const logoTexture = useMemo(() => createLogoTexture(), []);

  const plateGeom = useMemo(
    () => new RoundedBoxGeometry(plateSize, plateSize, 0.06, 3, 0.02),
    [plateSize]
  );

  const backingGeom = useMemo(
    () => new RoundedBoxGeometry(plateSize + 0.025, plateSize + 0.025, 0.04, 2, 0.015),
    [plateSize]
  );

  const plates = useMemo<PlateSpec[]>(() => {
    const rand = mulberry32(2026);
    const list: PlateSpec[] = [];
    const offsetIndex = (gridCount - 1) / 2;

    FACES.forEach((face, faceIndex) => {
      const n = face.normal.clone().normalize();
      const tA = new THREE.Vector3().crossVectors(face.up, n).normalize();
      const tB = new THREE.Vector3().crossVectors(n, tA).normalize();
      const rotMatrix = new THREE.Matrix4().makeBasis(tA, tB, n);
      const faceQuat = new THREE.Quaternion().setFromRotationMatrix(rotMatrix);

      for (let row = 0; row < gridCount; row++) {
        for (let col = 0; col < gridCount; col++) {
          const u = (col - offsetIndex) * step;
          const v = (row - offsetIndex) * step;
          const basePos = n
            .clone()
            .multiplyScalar(halfCube)
            .addScaledVector(tA, u)
            .addScaledVector(tB, v);

          const distFromCenter = Math.hypot(col - offsetIndex, row - offsetIndex);
          const maxDist = Math.hypot(offsetIndex, offsetIndex) || 1;
          const isCenter = !isMobile && row === 1 && col === 1;

          const spinAxis = new THREE.Vector3(
            rand() * 2 - 1,
            rand() * 2 - 1,
            rand() * 2 - 1
          ).normalize();

          const driftDir = new THREE.Vector3(
            rand() * 2 - 1,
            rand() * 2 - 1,
            rand() * 2 - 1
          ).normalize();

          list.push({
            basePos,
            normal: n,
            tangentA: tA,
            tangentB: tB,
            faceQuat,
            flyDist: 2.5 + rand() * 3.0,
            tangOffsetA: (rand() * 2 - 1) * 1.2,
            tangOffsetB: (rand() * 2 - 1) * 1.2,
            spinAxis,
            spinAngle: (1.5 + rand() * 2.5) * Math.PI,
            driftDir,
            stagger: (distFromCenter / maxDist) * 0.12,
            isCenter,
            faceIndex,
          });
        }
      }
    });

    return list;
  }, [gridCount, step, isMobile]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const spinQuat = useMemo(() => new THREE.Quaternion(), []);
  const tempPos = useMemo(() => new THREE.Vector3(), []);
  const smoothParallax = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const s = animRef.current;
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.scale.setScalar(s.cubeScale);

      if (s.detachProgress < 0.05) {
        groupRef.current.rotation.y += s.rotSpeed * delta;
        groupRef.current.position.y = Math.sin(t * 1.2) * 0.06;
      } else {
        // Gentle slow rotation once exploded
        groupRef.current.rotation.y += 0.02 * delta;
      }
    }

    // Parallax when ambient
    const targetPx = s.ambientActive ? -mouseRef.current.x * 0.25 : 0;
    const targetPy = s.ambientActive ? -mouseRef.current.y * 0.25 : 0;
    smoothParallax.current.x += (targetPx - smoothParallax.current.x) * 0.05;
    smoothParallax.current.y += (targetPy - smoothParallax.current.y) * 0.05;

    // Seam glow
    if (seamMeshRef.current) {
      const mat = seamMeshRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = s.seamGlow;
      seamMeshRef.current.visible = s.seamGlow > 0.01;
    }

    // Scan line
    if (scanMeshRef.current) {
      scanMeshRef.current.position.y = s.scanY;
      const mat = scanMeshRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = s.scanOpacity;
      scanMeshRef.current.visible = s.scanOpacity > 0.01;
    }

    // Logo emissive
    if (logoMatRef.current) {
      logoMatRef.current.emissiveIntensity = s.logoEmissive;
      logoMatRef.current.opacity = s.detachProgress > 0.1 ? Math.max(0, 1 - s.detachProgress * 3) : s.cubeOpacity;
    }

    // Update all instanced plates
    if (instancedRef.current && wineBackingRef.current) {
      for (let i = 0; i < plates.length; i++) {
        const p = plates[i];
        const localDetach = Math.max(0, Math.min(1, (s.detachProgress - p.stagger) / (1 - p.stagger)));

        tempPos.copy(p.basePos);

        // Charge jitter along normal
        if (s.jitter > 0) {
          const j = Math.sin(t * 40 + i * 7.1) * s.jitter;
          tempPos.addScaledVector(p.normal, j);
        }

        // Detach flight
        if (localDetach > 0) {
          tempPos.addScaledVector(p.normal, p.flyDist * localDetach);
          tempPos.addScaledVector(p.tangentA, p.tangOffsetA * localDetach);
          tempPos.addScaledVector(p.tangentB, p.tangOffsetB * localDetach);
        }

        // Ambient drift + scroll push + mouse parallax
        if (s.ambientActive) {
          const driftTime = Math.max(0, t - 4.4);
          tempPos.addScaledVector(p.driftDir, Math.sin(driftTime * 0.15 + i) * 0.18);
          tempPos.x += smoothParallax.current.x;
          tempPos.y += smoothParallax.current.y;
          tempPos.z -= s.scrollPushZ;
        }

        dummy.position.copy(tempPos);

        // Orientation + spin
        dummy.quaternion.copy(p.faceQuat);
        if (localDetach > 0) {
          const ambientTumble = s.ambientActive ? t * 0.08 : 0;
          spinQuat.setFromAxisAngle(p.spinAxis, p.spinAngle * localDetach + ambientTumble);
          dummy.quaternion.multiply(spinQuat);
        }

        const scaleFactor = s.scrollPushZ > 0.1 ? Math.max(0, 1 - s.scrollPushZ / 6) : 1;
        dummy.scale.setScalar(scaleFactor);
        dummy.updateMatrix();

        instancedRef.current.setMatrixAt(i, dummy.matrix);

        // Backing slightly behind plate along its local -Z
        dummy.translateZ(-0.015);
        dummy.updateMatrix();
        wineBackingRef.current.setMatrixAt(i, dummy.matrix);
      }

      instancedRef.current.instanceMatrix.needsUpdate = true;
      wineBackingRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} rotation={[-0.45, 0.62, 0]}>
      {/* Inner glowing seam core cube */}
      <mesh ref={seamMeshRef}>
        <boxGeometry args={[2.3, 2.3, 2.3]} />
        <meshBasicMaterial color="#FF4D6D" transparent opacity={0.15} />
      </mesh>

      {/* Horizontal scan line */}
      <mesh ref={scanMeshRef} position={[0, 1.35, 0]}>
        <boxGeometry args={[2.52, 0.025, 2.52]} />
        <meshBasicMaterial color="#FF4D6D" transparent opacity={0} />
      </mesh>

      {/* Steel plates (InstancedMesh) */}
      <instancedMesh
        ref={instancedRef}
        args={[plateGeom, undefined, plates.length]}
        frustumCulled={false}
      >
        <meshPhysicalMaterial
          color="#2B2B31"
          metalness={0.92}
          roughness={0.32}
          clearcoat={0.6}
          clearcoatRoughness={0.25}
          envMapIntensity={1.2}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(0.08, 0.08)}
        />
      </instancedMesh>

      {/* Thin wine backing rim */}
      <instancedMesh
        ref={wineBackingRef}
        args={[backingGeom, undefined, plates.length]}
        frustumCulled={false}
      >
        <meshStandardMaterial color="#3B1021" metalness={0.6} roughness={0.5} />
      </instancedMesh>

      {/* Front-face centre plate engraved logo */}
      <mesh position={[0, 0, halfCube + 0.036]}>
        <planeGeometry args={[0.38, 0.38]} />
        <meshStandardMaterial
          ref={logoMatRef}
          map={logoTexture}
          transparent
          color="#FF4D6D"
          emissive="#FF4D6D"
          emissiveIntensity={0}
          roughness={0.3}
        />
      </mesh>

      {/* Face pillar mono labels etched on centre plates (visible before detonation) */}
      {FACES.map((face, idx) => {
        const pos = face.normal.clone().multiplyScalar(halfCube + 0.038);
        const tA = new THREE.Vector3().crossVectors(face.up, face.normal).normalize();
        const tB = new THREE.Vector3().crossVectors(face.normal, tA).normalize();
        const rotMat = new THREE.Matrix4().makeBasis(tA, tB, face.normal);
        const euler = new THREE.Euler().setFromRotationMatrix(rotMat);
        // Offset slightly below logo on front face
        const labelOffset = idx === 0 ? new THREE.Vector3(0, -0.26, 0) : new THREE.Vector3(0, 0, 0);
        pos.add(labelOffset.applyEuler(euler));

        return (
          <Text
            key={face.label}
            position={pos}
            rotation={euler}
            fontSize={0.07}
            color="#F6EFEA"
            fillOpacity={0.4}
            anchorX="center"
            anchorY="middle"
          >
            {face.label}
          </Text>
        );
      })}
    </group>
  );
};
