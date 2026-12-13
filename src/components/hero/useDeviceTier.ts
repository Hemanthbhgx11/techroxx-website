import { useEffect, useState } from 'react';
import { getGPUTier } from 'detect-gpu';

export type DeviceTier = 0 | 1 | 2 | 3;

export interface DeviceCapability {
  tier: DeviceTier;
  hasWebGL: boolean;
  ready: boolean;
}

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useDeviceTier(reducedMotion: boolean): DeviceCapability {
  const [cap, setCap] = useState<DeviceCapability>({
    tier: 2,
    hasWebGL: true,
    ready: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function detect() {
      const hasWebGL = checkWebGL();
      if (reducedMotion || !hasWebGL) {
        if (!cancelled) {
          setCap({ tier: 0, hasWebGL, ready: true });
        }
        return;
      }

      const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
      const mem =
        typeof navigator !== 'undefined' && 'deviceMemory' in navigator
          ? Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4)
          : 4;

      let gpuTier = 2;
      try {
        const result = await getGPUTier();
        gpuTier = result.tier;
      } catch {
        gpuTier = cores >= 6 ? 3 : 2;
      }

      if (cancelled) return;

      // Use the same 3D 6-plate WebGL cube on all WebGL-capable devices (mobile & desktop)
      // Tier 3 allows up to 1.5 DPR + mouse parallax; Tier 2 caps DPR at 1 for smooth 60fps on lighter GPUs.
      let finalTier: DeviceTier = 2;
      if (gpuTier >= 3 && cores >= 6 && mem >= 4) {
        finalTier = 3;
      } else {
        finalTier = 2;
      }

      setCap({ tier: finalTier, hasWebGL: true, ready: true });
    }

    detect();
    return () => {
      cancelled = true;
    };
  }, [reducedMotion]);

  return cap;
}
