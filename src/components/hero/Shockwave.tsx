import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ExplosionAnimState } from './useExplosionTimeline';

export const Shockwave: React.FC<{
  animRef: React.MutableRefObject<ExplosionAnimState>;
}> = ({ animRef }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ camera }) => {
    const s = animRef.current;
    if (!meshRef.current) return;

    meshRef.current.scale.setScalar(s.shockwaveScale);
    meshRef.current.quaternion.copy(camera.quaternion);
    const mat = meshRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = s.shockwaveOpacity;
    meshRef.current.visible = s.shockwaveOpacity > 0.01;
  });

  return (
    <mesh ref={meshRef} visible={false}>
      <ringGeometry args={[0.98, 1, 96]} />
      <meshBasicMaterial
        color="#FF4D6D"
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
};
