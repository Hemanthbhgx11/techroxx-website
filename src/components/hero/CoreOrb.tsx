import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ExplosionAnimState } from './useExplosionTimeline';

function createHaloTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
    grad.addColorStop(0, 'rgba(255, 77, 109, 0.95)');
    grad.addColorStop(0.35, 'rgba(245, 185, 113, 0.45)');
    grad.addColorStop(1, 'rgba(255, 77, 109, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

export const CoreOrb: React.FC<{
  animRef: React.MutableRefObject<ExplosionAnimState>;
}> = ({ animRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const haloTex = useMemo(() => createHaloTexture(), []);

  useFrame((state) => {
    const s = animRef.current;
    if (!groupRef.current) return;

    const pulse = s.ambientActive
      ? 1 + Math.sin(state.clock.elapsedTime * 2) * 0.06
      : 1;
    const finalScale = s.coreScale * s.scrollCoreScale * pulse;
    groupRef.current.scale.setScalar(Math.max(0, finalScale));
    groupRef.current.visible = finalScale > 0.005;
  });

  return (
    <group ref={groupRef} scale={0}>
      <mesh>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshBasicMaterial color="#FF4D6D" />
      </mesh>
      <sprite scale={[2.4, 2.4, 1]}>
        <spriteMaterial
          map={haloTex}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>
    </group>
  );
};
