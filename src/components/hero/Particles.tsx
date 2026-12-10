import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ExplosionAnimState, mulberry32 } from './useExplosionTimeline';

interface ParticlesProps {
  animRef: React.MutableRefObject<ExplosionAnimState>;
  isMobile: boolean;
}

export const Particles: React.FC<ParticlesProps> = ({ animRef, isMobile }) => {
  const count = isMobile ? 250 : 700;
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors, startDirs, burstSpeeds } = useMemo(() => {
    const rand = mulberry32(2026);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const dirs = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    const ember = new THREE.Color('#FF4D6D');
    const gold = new THREE.Color('#F5B971');

    for (let i = 0; i < count; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const dx = Math.sin(phi) * Math.cos(theta);
      const dy = Math.sin(phi) * Math.sin(theta);
      const dz = Math.cos(phi);

      dirs[i * 3] = dx;
      dirs[i * 3 + 1] = dy;
      dirs[i * 3 + 2] = dz;

      // Initial sphere radius 3
      pos[i * 3] = dx * 3;
      pos[i * 3 + 1] = dy * 3;
      pos[i * 3 + 2] = dz * 3;

      speeds[i] = 2 + rand() * 4;

      const c = ember.clone().lerp(gold, rand());
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col, startDirs: dirs, burstSpeeds: speeds };
  }, [count]);

  useFrame(() => {
    const s = animRef.current;
    if (!pointsRef.current) return;

    const geom = pointsRef.current.geometry;
    const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const mat = pointsRef.current.material as THREE.PointsMaterial;
    mat.opacity = s.particleOpacity;
    pointsRef.current.visible = s.particleOpacity > 0.01;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const dx = startDirs[ix];
      const dy = startDirs[ix + 1];
      const dz = startDirs[ix + 2];

      let radius = 3;
      if (s.burstProgress > 0) {
        radius = s.burstProgress * burstSpeeds[i];
      } else {
        // Implode from 3 -> 0.4 during charge
        radius = 3 - s.implodeProgress * 2.6;
      }

      arr[ix] = dx * radius;
      arr[ix + 1] = dy * radius;
      arr[ix + 2] = dz * radius;
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};
