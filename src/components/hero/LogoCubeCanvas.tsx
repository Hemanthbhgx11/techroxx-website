import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { BurstAnimState } from './useBurstTimeline';
import { DeviceTier } from './useDeviceTier';

interface PlateConfig {
  id: string;
  normal: [number, number, number];
  baseRot: [number, number, number];
  color: string;
  sepDist: number;
  targetSpin: [number, number, number];
  driftPhase: number;
  hasWordmark?: boolean;
}

// 6 solid plates — one per face, no subdivisions
// Start rotation [0.46, 0.65, 0] shows Top (+Y, #521830), Left-Front (-X, #3B1021), Right-Front (+Z, #270915)
const PLATES: PlateConfig[] = [
  {
    id: 'right-front',
    normal: [0, 0, 1],
    baseRot: [0, 0, 0],
    color: '#270915',
    sepDist: 2.6,
    targetSpin: [0.35, 0.85, 0.25],
    driftPhase: 0.0,
    hasWordmark: true,
  },
  {
    id: 'left-front',
    normal: [-1, 0, 0],
    baseRot: [0, -Math.PI / 2, 0],
    color: '#3B1021',
    sepDist: 2.8,
    targetSpin: [-0.45, 0.6, -0.35],
    driftPhase: 1.1,
  },
  {
    id: 'top',
    normal: [0, 1, 0],
    baseRot: [-Math.PI / 2, 0, 0],
    color: '#521830',
    sepDist: 2.4,
    targetSpin: [0.55, -0.4, 0.45],
    driftPhase: 2.2,
  },
  {
    id: 'back-left',
    normal: [0, 0, -1],
    baseRot: [0, Math.PI, 0],
    color: '#3B1021',
    sepDist: 3.0,
    targetSpin: [-0.5, -0.7, 0.3],
    driftPhase: 3.3,
  },
  {
    id: 'back-right',
    normal: [1, 0, 0],
    baseRot: [0, Math.PI / 2, 0],
    color: '#270915',
    sepDist: 2.9,
    targetSpin: [0.4, -0.8, -0.4],
    driftPhase: 4.4,
  },
  {
    id: 'bottom',
    normal: [0, -1, 0],
    baseRot: [Math.PI / 2, 0, 0],
    color: '#270915',
    sepDist: 2.5,
    targetSpin: [-0.6, 0.45, -0.3],
    driftPhase: 5.5,
  },
];

function createWordmarkTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 1024, 1024);
    ctx.fillStyle = '#F4EFF2';
    ctx.font = '700 184px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Tech', 512, 415);
    ctx.fillText('Roxx', 512, 615);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

const LocalEnvironment: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  const { gl, scene } = useThree();

  useEffect(() => {
    if (!enabled) {
      scene.environment = null;
      return;
    }
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;

    return () => {
      scene.environment = null;
      envRT.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [enabled, gl, scene]);

  return null;
};

interface CubeSceneProps {
  animRef: React.MutableRefObject<BurstAnimState>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  enableParallax: boolean;
}

const CubeScene: React.FC<CubeSceneProps> = ({
  animRef,
  mouseRef,
  enableParallax,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const plateRefs = useRef<(THREE.Group | null)[]>([]);
  const edgeMatRefs = useRef<(THREE.LineBasicMaterial | null)[]>([]);
  const coreRef = useRef<THREE.Mesh>(null);

  const plateGeom = useMemo(() => new RoundedBoxGeometry(2, 2, 0.08, 2, 0.12), []);
  const edgeGeom = useMemo(() => new THREE.EdgesGeometry(plateGeom, 18), [plateGeom]);
  const wordmarkTex = useMemo(() => createWordmarkTexture(), []);

  const accentColor = useMemo(() => new THREE.Color('#C9B6C0'), []);
  const brightColor = useMemo(() => new THREE.Color('#F4EFF2'), []);
  const tempColor = useMemo(() => new THREE.Color(), []);
  const smoothParallax = useRef({ x: 0, y: 0 });

  useEffect(() => {
    return () => {
      plateGeom.dispose();
      edgeGeom.dispose();
      wordmarkTex.dispose();
    };
  }, [plateGeom, edgeGeom, wordmarkTex]);

  useFrame((state, delta) => {
    const s = animRef.current;
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.scale.setScalar(s.cubeScale);

      if (s.separateProgress < 0.02) {
        groupRef.current.rotation.y += s.rotSpeed * delta;
        groupRef.current.position.y = Math.sin(t * 1.4) * 0.05;
      } else {
        groupRef.current.position.y = 0;
      }
    }

    const targetPx = enableParallax && s.ambientActive ? -mouseRef.current.x * 0.1 : 0;
    const targetPy = enableParallax && s.ambientActive ? -mouseRef.current.y * 0.1 : 0;
    smoothParallax.current.x += (targetPx - smoothParallax.current.x) * 0.06;
    smoothParallax.current.y += (targetPy - smoothParallax.current.y) * 0.06;

    tempColor.copy(accentColor).lerp(brightColor, s.edgeBright);

    for (let i = 0; i < PLATES.length; i++) {
      const cfg = PLATES[i];
      const plateGroup = plateRefs.current[i];
      const edgeMat = edgeMatRefs.current[i];

      if (edgeMat) {
        edgeMat.color.copy(tempColor);
        edgeMat.opacity = s.edgeOpacity;
      }

      if (plateGroup) {
        const dist =
          1 +
          s.chargeOffset +
          cfg.sepDist * s.separateProgress +
          (s.ambientActive ? Math.sin(t * 0.65 + cfg.driftPhase) * 0.08 : 0);

        plateGroup.position.set(
          cfg.normal[0] * dist + smoothParallax.current.x,
          cfg.normal[1] * dist + smoothParallax.current.y,
          cfg.normal[2] * dist - s.scrollPushZ
        );

        plateGroup.rotation.set(
          cfg.baseRot[0] + cfg.targetSpin[0] * s.separateProgress,
          cfg.baseRot[1] + cfg.targetSpin[1] * s.separateProgress,
          cfg.baseRot[2] + cfg.targetSpin[2] * s.separateProgress
        );
      }
    }

    if (coreRef.current) {
      const scale = s.coreScale * s.scrollCoreScale;
      coreRef.current.scale.setScalar(Math.max(0.001, scale));
      coreRef.current.visible = scale > 0.01;
      const mat = coreRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = s.coreIntensity;
    }
  });

  return (
    <>
      <group ref={groupRef} rotation={[0.46, -0.65, 0]}>
        {/* Core sphere inside the cube (#C9B6C0) */}
        <mesh ref={coreRef} visible={false}>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshStandardMaterial
            color="#C9B6C0"
            emissive="#C9B6C0"
            emissiveIntensity={0.4}
            roughness={0.3}
          />
        </mesh>

        {/* Exactly 6 plates */}
        {PLATES.map((cfg, idx) => (
          <group
            key={cfg.id}
            ref={(el) => {
              plateRefs.current[idx] = el;
            }}
            position={cfg.normal}
            rotation={cfg.baseRot}
          >
            <mesh geometry={plateGeom}>
              <meshStandardMaterial
                color={cfg.color}
                metalness={0.8}
                roughness={0.4}
              />
            </mesh>

            <lineSegments geometry={edgeGeom}>
              <lineBasicMaterial
                ref={(el) => {
                  edgeMatRefs.current[idx] = el;
                }}
                color="#C9B6C0"
                transparent
                opacity={0.6}
              />
            </lineSegments>

            {cfg.hasWordmark && (
              <mesh position={[0, 0, 0.044]}>
                <planeGeometry args={[1.55, 1.55]} />
                <meshBasicMaterial map={wordmarkTex} transparent />
              </mesh>
            )}
          </group>
        ))}
      </group>
    </>
  );
};

interface LogoCubeCanvasProps {
  animRef: React.MutableRefObject<BurstAnimState>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  tier: DeviceTier;
  inView: boolean;
  dprCapped: boolean;
  enableParallax: boolean;
  onDecline: () => void;
  onFallback: () => void;
}

const LogoCubeCanvas: React.FC<LogoCubeCanvasProps> = ({
  animRef,
  mouseRef,
  tier,
  inView,
  dprCapped,
  enableParallax,
  onDecline,
  onFallback,
}) => {
  const maxDpr = tier === 3 && !dprCapped ? 1.5 : 1;

  return (
    <Canvas
      dpr={[1, maxDpr]}
      camera={{ position: [0, 0, 7.2], fov: 35 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
      frameloop={inView ? 'always' : 'never'}
      className="h-full w-full"
    >
      <PerformanceMonitor
        bounds={() => [30, 50]}
        onDecline={onDecline}
        onFallback={onFallback}
      />

      <ambientLight intensity={0.4} />
      <directionalLight position={[-4, 5, 4]} intensity={1.4} color="#F4EFF2" />
      <pointLight position={[0, 0, -2.5]} intensity={1.2} color="#C9B6C0" />

      <LocalEnvironment enabled={tier === 3 && !dprCapped} />

      <CubeScene
        animRef={animRef}
        mouseRef={mouseRef}
        enableParallax={enableParallax}
      />
    </Canvas>
  );
};

export default LogoCubeCanvas;
