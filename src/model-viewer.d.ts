// JSX typing for Google's <model-viewer> web component (loaded from a CDN by components/ModelViewer.tsx).
import type { DetailedHTMLProps, HTMLAttributes } from 'react';

type ModelViewerAttributes = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  src?: string;
  alt?: string;
  orientation?: string;
  loading?: 'auto' | 'lazy' | 'eager';
  ar?: string;
  'camera-controls'?: string;
  'auto-rotate'?: string;
  'rotation-per-second'?: string;
  'interaction-prompt'?: 'auto' | 'none';
  'shadow-intensity'?: string;
  'touch-action'?: string;
};

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': ModelViewerAttributes;
    }
  }
}
