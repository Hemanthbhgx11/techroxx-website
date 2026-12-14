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
      const params = new URLSearchParams(window.location.search);
      const forcedTier = params.get('tier');
      if (forcedTier === '3' && hasWebGL) {
        if (!cancelled) setCap({ tier: 3, hasWebGL: true, ready: true });
        return;
      }
      if (forcedTier === '1' || forcedTier === '0') {
        if (!cancelled) setCap({ tier: Number(forcedTier) as DeviceTier, hasWebGL, ready: true });
        return;
      }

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

      // Combine GPU tier with hardwareConcurrency & deviceMemory so "desktop site" on a phone still tiers accurately
      let finalTier: DeviceTier = 2;
      if (gpuTier <= 1 || cores <= 2 || mem <= 2) {
        finalTier = 1;
      } else if (gpuTier >= 3 && cores >= 6 && mem >= 4) {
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
