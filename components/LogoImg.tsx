'use client';
import { useEffect, useRef, useState } from 'react';
import type { ImgHTMLAttributes } from 'react';

/** Company logo that shows its first letter if the image cannot load (the preview did this with an inline onerror handler). */
export function LogoImg({ fallback, ...props }: ImgHTMLAttributes<HTMLImageElement> & { fallback: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);   // failed before React attached the handler
  }, []);
  if (failed) return <>{fallback}</>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} alt="" {...props} onError={() => setFailed(true)} />;
}
