import { useEffect, useState } from 'react';

/**
 * True only for devices with a real pointer, which is the gate for the custom
 * cursor, magnetic buttons and hover-to-flip. Touch devices get taps instead.
 */
export default function usePointerCapability() {
  const query = '(hover: hover) and (pointer: fine)';
  const [hasPointer, setHasPointer] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e) => setHasPointer(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return hasPointer;
}
