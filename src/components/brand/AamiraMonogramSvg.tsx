import { useId } from "react";

interface AamiraMonogramSvgProps {
  className?: string;
  animate?: boolean;
}

/**
 * Inline vector trace of public/brand/monogram.png split into four semantic groups:
 * 1. #windows (4 gold square windows)
 * 2. #towers  (3 stepped navy towers + lower right navy stem)
 * 3. #letter-a (gold A body)
 * 4. #swoosh  (gold sweeping crescent)
 */
export function AamiraMonogramSvg({
  className,
  animate = false,
}: AamiraMonogramSvgProps) {
  const uid = useId().replace(/:/g, "");
  const goldGradId = `aamira-gold-${uid}`;
  const swooshGradId = `aamira-swoosh-${uid}`;
  const navyGradId = `aamira-navy-${uid}`;

  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Aamira Infraventure monogram"
      role="img"
    >
      <defs>
        <linearGradient id={goldGradId} x1="80" y1="180" x2="320" y2="456" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f0d379" />
          <stop offset="48%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#b08319" />
        </linearGradient>
        <linearGradient id={swooshGradId} x1="115" y1="435" x2="440" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c99b26" />
          <stop offset="55%" stopColor="#e6c86b" />
          <stop offset="100%" stopColor="#d4af37" />
        </linearGradient>
        <linearGradient id={navyGradId} x1="250" y1="54" x2="405" y2="456" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f2f5f" />
          <stop offset="100%" stopColor="#06142b" />
        </linearGradient>
      </defs>

      {/* Group 1: Three Navy Towers + Right Architectural Stem */}
      <g
        id="towers"
        className={animate ? "intro-towers" : undefined}
        fill={`url(#${navyGradId})`}
      >
        <path d="M249 150 L284 118 L284 248 L249 178 Z" />
        <path d="M293 54 L345 97 L345 294 L312 294 L293 256 Z" />
        <path d="M354 153 L379 176 L379 296 L354 296 Z" />
        <path d="M386 205 L405 222 L405 299 L386 299 Z" />
        <path d="M354 153 L358 157 L358 296 L354 296 Z" fill="#d4af37" opacity="0.85" />
        <path d="M386 205 L388 207 L388 299 L386 299 Z" fill="#d4af37" opacity="0.75" />
        <path d="M244 328 L314 316 L359 401 L359 317 L405 317 L405 456 L324 456 Z" />
      </g>

      {/* Group 2: Four Gold Windows */}
      <g
        id="windows"
        className={animate ? "intro-windows" : undefined}
        fill={`url(#${goldGradId})`}
      >
        <rect x="224" y="399" width="16" height="16" rx="1.5" />
        <rect x="249" y="399" width="16" height="16" rx="1.5" />
        <rect x="224" y="424" width="16" height="16" rx="1.5" />
        <rect x="249" y="424" width="16" height="16" rx="1.5" />
      </g>

      {/* Group 3: Gold A */}
      <g
        id="letter-a"
        className={animate ? "intro-letter-a" : undefined}
        fill={`url(#${goldGradId})`}
      >
        <path d="M204 183 L253 183 L309 295 L264 307 L229 242 L182 341 L144 456 L76 456 Z" />
      </g>

      {/* Group 4: Gold Swoosh */}
      <g
        id="swoosh"
        className={animate ? "intro-swoosh" : undefined}
        fill={`url(#${swooshGradId})`}
      >
        <path d="M108 446 C158 346, 256 290, 439 314 C324 315, 222 346, 144 456 C130 456, 118 452, 108 446 Z" />
      </g>
    </svg>
  );
}
