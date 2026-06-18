import { useEffect, useRef, useState } from 'react';

export function useContainerSize<T extends HTMLElement>(minSize: number) {
  const containerRef = useRef<T>(null);
  const [displaySize, setDisplaySize] = useState(minSize);

  useEffect(() => {
    const update = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const size = Math.min(rect.width, rect.height);
      setDisplaySize(Math.max(minSize, size));
    };
    update();

    const ro = new ResizeObserver(update);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [minSize]);

  return { containerRef, displaySize };
}
