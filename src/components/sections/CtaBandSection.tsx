import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { SplitHeading } from '@/motion/SplitHeading';
import { MagneticButton } from '@/motion/MagneticButton';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

const MiniStaticCube: React.FC = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += 0.25 * delta;
      ref.current.rotation.x += 0.1 * delta;
    }
  });

  const offsets = [-0.48, 0.48];
  const plates: { pos: [number, number, number]; rot: [number, number, number] }[] = [];

  offsets.forEach((u) => {
    offsets.forEach((v) => {
      plates.push({ pos: [u, v, 0.96], rot: [0, 0, 0] });
      plates.push({ pos: [u, v, -0.96], rot: [0, Math.PI, 0] });
      plates.push({ pos: [0.96, u, v], rot: [0, Math.PI / 2, 0] });
      plates.push({ pos: [-0.96, u, v], rot: [0, -Math.PI / 2, 0] });
      plates.push({ pos: [u, 0.96, v], rot: [-Math.PI / 2, 0, 0] });
      plates.push({ pos: [u, -0.96, v], rot: [Math.PI / 2, 0, 0] });
    });
  });

  return (
    <group ref={ref} rotation={[-0.4, 0.6, 0]}>
      <mesh>
        <boxGeometry args={[1.82, 1.82, 1.82]} />
        <meshBasicMaterial color="#FF4D6D" />
      </mesh>
      {plates.map((p, i) => (
        <RoundedBox
          key={i}
          args={[0.88, 0.88, 0.06]}
          radius={0.02}
          smoothness={2}
          position={p.pos}
          rotation={p.rot}
        >
          <meshPhysicalMaterial
            color="#2B2B31"
            metalness={0.9}
            roughness={0.32}
            clearcoat={0.5}
          />
        </RoundedBox>
      ))}
    </group>
  );
};

export const CtaBandSection: React.FC = () => {
  const reduced = useReducedMotionSafe();

  return (
    <section className="bg-rx-ink py-20 text-rx-cream sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-14">
        <div className="grid items-center gap-10 rounded-2xl border border-rx-line bg-rx-wine-deep/40 p-8 sm:p-12 lg:grid-cols-12">
          <div className="h-[220px] w-full lg:col-span-4">
            {!reduced ? (
              <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [0, 0, 4.6], fov: 35 }}
                gl={{ antialias: true, alpha: true }}
              >
                <ambientLight intensity={0.3} />
                <directionalLight position={[-3, 4, 4]} intensity={1.5} color="#F6EFEA" />
                <pointLight position={[2, -2, -2]} intensity={2} color="#FF4D6D" />
                <Environment preset="warehouse" />
                <MiniStaticCube />
              </Canvas>
            ) : (
              <div className="flex h-full items-center justify-center">
                <div className="h-28 w-28 rounded-lg border border-rx-ember/40 bg-rx-steel" />
              </div>
            )}
          </div>

          <div className="lg:col-span-8">
            <SplitHeading
              eyebrow="07 — JOIN THE ECOSYSTEM"
              lines={['Ready to build inside', 'the Techroxx lab?']}
              highlightWord="Techroxx lab?"
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-rx-cream/70">
              Whether you are a student applying for an engineering track, a college
              hosting an Ignite AI bootcamp, or a company commissioning an R&amp;D
              prototype — let’s talk.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <MagneticButton to="/contact" variant="primary">
                Join the Ecosystem
              </MagneticButton>
              <MagneticButton to="/about" variant="secondary" showArrow={false}>
                About Techroxx
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
