import 'react';

// Allow CSS custom properties (--name) in style objects.
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
