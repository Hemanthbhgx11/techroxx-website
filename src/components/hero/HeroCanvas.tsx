import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { PlateCube } from './PlateCube';
import { CoreOrb } from './CoreOrb';
import { Particles } from './Particles';
import { Shockwave } from './Shockwave';
import { ExplosionAnimState } from './useExplosionTimeline';

interface HeroCanvasProps {
  animRef: React.MutableRefObject<ExplosionAnimState>;
  isMobile: boolean;
  inView: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

const CameraRig: React.FC<{ animRef: React.MutableRefObject<ExplosionAnimState> }> = ({
  animRef,
}) => {
  useFrame((state) => {
    const shake = animRef.current.shakeAmount;
    if (shake > 0.001) {
      const t = state.clock.elapsedTime * 60;
      state.camera.position.x = Math.sin(t * 1.7) * shake;
      state.camera.position.y = Math.cos(t * 2.3) * shake;
    } else {
      state.camera.position.x = 0;
      state.camera.position.y = 0;
    }
  });
  return null;
};

const BloomRig: React.FC<{ animRef: React.MutableRefObject<ExplosionAnimState> }> = ({
  animRef,
}) => {
  const bloomRef = useRef<{ intensity: number } | null>(null);
  useFrame(() => {
    if (bloomRef.current) {
      bloomRef.current.intensity = animRef.current.bloomIntensity;
    }
  });

  return (
    <EffectComposer>
      <Bloom
        ref={bloomRef as never}
        luminanceThreshold={0.2}
        intensity={0.6}
        mipmapBlur
      />
      <Vignette darkness={0.6} />
      <Noise opacity={0.04} />
    </EffectComposer>
  );
};

const HeroCanvas: React.FC<HeroCanvasProps> = ({
  animRef,
  isMobile,
  inView,
  mouseRef,
}) => {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={inView ? 'always' : 'demand'}
      className="h-full w-full"
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[-4, 5, 4]} color="#F6EFEA" intensity={1.6} />
      <pointLight position={[0, 0, -3]} color="#FF4D6D" intensity={3} />
      <pointLight position={[3, -3, 2]} color="#F5B971" intensity={1} />

      <Environment preset="warehouse" />

      <CameraRig animRef={animRef} />
      <PlateCube animRef={animRef} isMobile={isMobile} mouseRef={mouseRef} />
      <CoreOrb animRef={animRef} />
      <Particles animRef={animRef} isMobile={isMobile} />
      <Shockwave animRef={animRef} />

      {!isMobile && <BloomRig animRef={animRef} />}
    </Canvas>
  );
};

export default HeroCanvas;
