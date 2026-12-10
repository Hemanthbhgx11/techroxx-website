import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { SplitHeading } from '@/motion/SplitHeading';
import { RevealList, RevealBulletItem } from '@/motion/Reveal';
import { MagneticButton } from '@/motion/MagneticButton';
import { PlateDivider } from '@/motion/PlateDivider';
import { useReducedMotionSafe } from '@/motion/useReducedMotionSafe';

function createCircuitTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 256);
    ctx.strokeStyle = '#FF4D6D';
    ctx.lineWidth = 2;
    const traces = [
      [
        [32, 32],
        [96, 32],
        [128, 64],
        [200, 64],
      ],
      [
        [48, 128],
        [110, 128],
        [140, 158],
        [220, 158],
      ],
      [
        [32, 210],
        [80, 210],
        [110, 180],
        [180, 180],
      ],
      [
        [128, 24],
        [128, 96],
        [160, 128],
        [160, 224],
      ],
    ];
    traces.forEach((pts) => {
      ctx.beginPath();
      pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();
      const [lx, ly] = pts[pts.length - 1];
      ctx.fillStyle = '#F5B971';
      ctx.beginPath();
      ctx.arc(lx, ly, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  return new THREE.CanvasTexture(canvas);
}

const SingleMetalPlate: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const circuitTex = useMemo(() => createCircuitTexture(), []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.35 * delta;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.28, -0.4, 0.08]}>
      <RoundedBox args={[2.1, 2.1, 0.14]} radius={0.05} smoothness={4}>
        <meshPhysicalMaterial
          color="#2B2B31"
          metalness={0.92}
          roughness={0.32}
          clearcoat={0.6}
          clearcoatRoughness={0.25}
        />
      </RoundedBox>
      <mesh position={[0, 0, 0.075]}>
        <planeGeometry args={[1.85, 1.85]} />
        <meshBasicMaterial map={circuitTex} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, 0, -0.075]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.85, 1.85]} />
        <meshBasicMaterial map={circuitTex} transparent opacity={0.65} />
      </mesh>
    </group>
  );
};

export const RnDLabSection: React.FC = () => {
  const reduced = useReducedMotionSafe();

  return (
    <section className="bg-rx-ink py-20 text-rx-cream sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SplitHeading
              eyebrow="03 — R&D HARDWARE LAB"
              lines={['From KiCad copper', 'to cloud telemetry.']}
              highlightWord="cloud telemetry."
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
            />
            <p className="mt-5 text-base leading-relaxed text-rx-cream/70">
              Our Hyderabad R&amp;D bench builds custom embedded hardware and
              industrial telemetry for startups and corporate partners — with
              students embedded alongside senior engineers.
            </p>
            <RevealList className="mt-6 space-y-3 text-sm text-rx-cream/80">
              <RevealBulletItem>
                Multi-layer PCB layout, impedance control &amp; DFM verification
              </RevealBulletItem>
              <RevealBulletItem>
                ESP32 &amp; STM32 low-power firmware with encrypted MQTT telemetry
              </RevealBulletItem>
              <RevealBulletItem>
                Full hardware–software integration &amp; live fleet dashboards
              </RevealBulletItem>
            </RevealList>
            <div className="mt-8">
              <MagneticButton to="/services" variant="primary">
                Explore R&amp;D Services
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-rx-line bg-rx-wine-deep/40 sm:h-[380px]">
              <div className="pointer-events-none absolute inset-0 rx-lab-grid" />
              {!reduced ? (
                <Canvas
                  dpr={[1, 1.5]}
                  camera={{ position: [0, 0, 4.4], fov: 36 }}
                  gl={{ antialias: true, alpha: true }}
                >
                  <ambientLight intensity={0.35} />
                  <directionalLight position={[-3, 4, 4]} intensity={1.5} color="#F6EFEA" />
                  <pointLight position={[2, -2, 2]} intensity={2} color="#FF4D6D" />
                  <Environment preset="warehouse" />
                  <SingleMetalPlate />
                </Canvas>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <div className="h-40 w-40 rounded-lg border border-rx-ember/40 bg-rx-steel" />
                </div>
              )}
              <span className="rx-micro-label absolute bottom-4 left-4 text-rx-cream/40">
                PLATE SPEC · REV 4.2 · HYD LAB
              </span>
            </div>
          </div>
        </div>
      </div>

      <PlateDivider className="mt-14" />
    </section>
  );
};
