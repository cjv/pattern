import { useEffect, useMemo, useState } from 'react';
import { imageRegistry } from '../lib/imageRegistry';
import type { RenderState } from '../lib/render';
import { useStore } from '../store/store';

export function usePatternRenderState() {
  const tileSize = useStore((s) => s.tileSize);
  const background = useStore((s) => s.background);
  const patternScale = useStore((s) => s.patternScale);
  const patternTilt = useStore((s) => s.patternTilt);
  const layers = useStore((s) => s.layers);

  const [registryTick, setRegistryTick] = useState(0);
  useEffect(() => {
    return imageRegistry.subscribe(() => setRegistryTick((t) => t + 1));
  }, []);

  const renderState: RenderState = useMemo(
    () => ({ tileSize, background, patternScale, patternTilt, layers }),
    [tileSize, background, patternScale, patternTilt, layers],
  );

  return { renderState, registryTick };
}
