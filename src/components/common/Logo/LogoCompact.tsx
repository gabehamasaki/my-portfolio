import { LOGO_RACCOON_PATHS, LOGO_TEXT_PATH, LOGO_VIEW_BOX, RACCOON_VIEW_BOX } from './logoPaths';

interface LogoCompactProps {
  className?: string;
}

// Full mark on desktop, raccoon only on mobile (same art, cropped by the viewBox).
export function LogoCompact({ className }: LogoCompactProps) {
  return (
    <span className={className || 'flex h-[40px] md:h-[50px]'}>
      <svg
        viewBox={LOGO_VIEW_BOX}
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="crispEdges"
        role="img"
        aria-label="Hamasakis"
        className="hidden md:block h-full w-auto"
      >
        <path fill="currentColor" d={LOGO_TEXT_PATH} />
        {LOGO_RACCOON_PATHS.map(([fill, d]) => (
          <path key={fill} fill={fill} d={d} />
        ))}
      </svg>
      <svg
        viewBox={RACCOON_VIEW_BOX}
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="crispEdges"
        role="img"
        aria-label="Hamasakis"
        className="md:hidden h-full w-auto"
      >
        {LOGO_RACCOON_PATHS.map(([fill, d]) => (
          <path key={fill} fill={fill} d={d} />
        ))}
      </svg>
    </span>
  );
}
