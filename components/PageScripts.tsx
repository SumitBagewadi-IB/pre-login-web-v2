'use client';
import { useEffect } from 'react';

interface Queue { seen: Set<string>; chain: Promise<void> }
declare global {
  interface Window { __ibq?: Queue }
}

function load(src: string): Promise<void> {
  return new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => resolve();
    document.body.appendChild(s);
  });
}

/** Loads the design system's behaviour script (menus, tabs, calculators, charts, rates) after React has hydrated,
 *  in the order the page lists them. The script enhances the server-rendered markup and runs once per page load. */
export function PageScripts({ srcs }: { srcs: string[] }) {
  useEffect(() => {
    const q = (window.__ibq = window.__ibq || { seen: new Set<string>(), chain: Promise.resolve() });
    for (const src of srcs) {
      if (q.seen.has(src)) continue;
      q.seen.add(src);
      q.chain = q.chain.then(() => load(src));
    }
  }, [srcs]);
  return null;
}
