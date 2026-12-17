/**
 * Print textures shared by every illustrated plate (hatched shadows, halftone dots).
 * Defined once per page so the 180 plates reference them by id instead of repeating them.
 * The defs inherit the theme ink colour, so textures flip with dark mode.
 */
export function ArtDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="pointer-events-none absolute text-fg" focusable="false">
      <defs>
        <pattern id="sl-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
        </pattern>
        <pattern id="sl-hatch-dense" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="2.6" stroke="currentColor" strokeWidth="1" opacity="0.6" />
        </pattern>
        <pattern id="sl-dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.95" fill="currentColor" opacity="0.5" />
        </pattern>
        <pattern id="sl-cross" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M3 1.5v3M1.5 3h3" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
        </pattern>
      </defs>
    </svg>
  );
}
