"use client";
import React, { useEffect } from 'react';

const MODEL_VIEWER_SRC = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';

// Load the <model-viewer> web component once, on first use.
function loadModelViewer() {
  if (customElements.get('model-viewer') || document.querySelector(`script[src="${MODEL_VIEWER_SRC}"]`)) return;
  const script = document.createElement('script');
  script.type = 'module';
  script.src = MODEL_VIEWER_SRC;
  document.head.appendChild(script);
}

interface Props {
  src: string;
  alt: string;
  orientation?: string;
  // Full viewer with camera controls and AR, or a slowly turning preview for cards.
  variant?: 'full' | 'preview';
  className?: string;
}

export const ModelViewer: React.FC<Props> = ({ src, alt, orientation, variant = 'full', className = '' }) => {
  useEffect(loadModelViewer, []);

  if (variant === 'preview') {
    return (
      <model-viewer
        src={src}
        alt={alt}
        orientation={orientation}
        loading="lazy"
        auto-rotate=""
        rotation-per-second="20deg"
        interaction-prompt="none"
        shadow-intensity="1"
        className={`block pointer-events-none ${className}`}
      />
    );
  }

  return (
    <model-viewer
      src={src}
      alt={alt}
      orientation={orientation}
      camera-controls=""
      ar=""
      shadow-intensity="1"
      touch-action="pan-y"
      className={`block ${className}`}
    />
  );
};
