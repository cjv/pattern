import { useEffect, useRef } from 'react';
import { renderTile } from '../lib/render';
import { imageRegistry } from '../lib/imageRegistry';
import { useContainerSize } from '../hooks/useContainerSize';
import { usePatternRenderState } from '../hooks/usePatternRenderState';

// Renders a 3x3 grid of the tile to verify seamless wrapping. The center
// cell is the "true" tile; surrounding cells are exact copies. If the tile
// is correctly seamless, edges between cells should be invisible.
export function TilePreview() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { containerRef, displaySize } = useContainerSize<HTMLDivElement>(150);
  const { renderState, registryTick } = usePatternRenderState();
  const { tileSize } = renderState;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const offscreen = document.createElement('canvas');
    offscreen.width = tileSize;
    offscreen.height = tileSize;
    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return;

    renderTile(
      offCtx,
      renderState,
      imageRegistry.getMap(),
    );

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        ctx.drawImage(offscreen, col * tileSize, row * tileSize, tileSize, tileSize);
      }
    }
  }, [renderState, registryTick, tileSize]);

  return (
    <div className="tile-preview-wrapper" ref={containerRef}>
      <div className="tile-preview-label">Tiled preview (3 × 3)</div>
      <div className="tile-preview-frame" style={{ width: displaySize, height: displaySize }}>
        <canvas
          ref={canvasRef}
          width={tileSize * 3}
          height={tileSize * 3}
          style={{ width: displaySize, height: displaySize }}
          className="tile-preview-canvas"
        />
      </div>
    </div>
  );
}
