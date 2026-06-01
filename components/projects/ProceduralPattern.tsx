'use client';

interface ProceduralPatternProps {
  type: 'grid' | 'lines' | 'circles' | 'mesh';
  color: string;
}

export function ProceduralPattern({ type, color }: ProceduralPatternProps) {
  const svgColor = color.replace('#', '%23');

  const patterns = {
    grid: (
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={`#${svgColor}`} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid)`} />
      </svg>
    ),
    lines: (
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="lines" width="20" height="20" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="20" stroke={`#${svgColor}`} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#lines)`} />
      </svg>
    ),
    circles: (
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="circles" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="8" fill="none" stroke={`#${svgColor}`} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#circles)`} />
      </svg>
    ),
    mesh: (
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="mesh" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 0 0 L 60 60 M 60 0 L 0 60"
              fill="none"
              stroke={`#${svgColor}`}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#mesh)`} />
      </svg>
    ),
  };

  return patterns[type];
}
