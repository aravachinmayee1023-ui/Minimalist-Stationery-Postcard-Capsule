import React from 'react';
import { MaterialCalloutSpec } from '../data/brandSystem';

interface MaterialDiagramProps {
  type: MaterialCalloutSpec['diagramType'];
}

export const MaterialDiagram: React.FC<MaterialDiagramProps> = ({ type }) => {
  switch (type) {
    case 'stock':
      return (
        <svg
          viewBox="0 0 48 32"
          className="h-7 w-11 shrink-0"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="8"
            width="40"
            height="14"
            fill="#E7E0D3"
            stroke="#3D342E"
            strokeWidth="0.9"
          />
          <line x1="4" y1="15" x2="44" y2="15" stroke="#8A8574" strokeWidth="0.6" strokeDasharray="2 2" />
          <line x1="2" y1="8" x2="2" y2="22" stroke="#3D342E" strokeWidth="0.75" />
          <line x1="0" y1="8" x2="4" y2="8" stroke="#3D342E" strokeWidth="0.75" />
          <line x1="0" y1="22" x2="4" y2="22" stroke="#3D342E" strokeWidth="0.75" />
        </svg>
      );
    case 'felt':
      return (
        <svg
          viewBox="0 0 48 32"
          className="h-7 w-11 shrink-0"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="6"
            width="40"
            height="20"
            fill="none"
            stroke="#3D342E"
            strokeWidth="0.9"
          />
          <path
            d="M8 12 Q14 9 20 12 T32 12 T40 12 M8 17 Q14 14 20 17 T32 17 T40 17 M8 22 Q14 19 20 22 T32 22 T40 22"
            fill="none"
            stroke="#8A8574"
            strokeWidth="0.85"
          />
        </svg>
      );
    case 'emboss':
      return (
        <svg
          viewBox="0 0 48 32"
          className="h-7 w-11 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M4 11 L15 11 L18 18 L30 18 L33 11 L44 11"
            fill="none"
            stroke="#3D342E"
            strokeWidth="1"
          />
          <path
            d="M4 22 L44 22"
            fill="none"
            stroke="#8A8574"
            strokeWidth="0.75"
          />
          <line x1="24" y1="4" x2="24" y2="15" stroke="#C48F75" strokeWidth="0.9" />
          <polyline points="21,12 24,15 27,12" fill="none" stroke="#C48F75" strokeWidth="0.9" />
        </svg>
      );
    case 'ink':
      return (
        <svg
          viewBox="0 0 48 32"
          className="h-7 w-11 shrink-0"
          aria-hidden="true"
        >
          <circle cx="19" cy="16" r="8" fill="#3D342E" />
          <circle cx="29" cy="16" r="8" fill="#C48F75" fillOpacity="0.85" />
          <circle cx="24" cy="16" r="12" fill="none" stroke="#8A8574" strokeWidth="0.7" strokeDasharray="1.5 2" />
        </svg>
      );
  }
};
