import { motion } from 'motion/react';
import { LOGO_RACCOON_PATHS, LOGO_TEXT_PATH, LOGO_VIEW_BOX } from './logoPaths';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <motion.svg
      viewBox={LOGO_VIEW_BOX}
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Hamasakis"
      className={className || 'w-[300px] h-auto'}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      <path fill="currentColor" d={LOGO_TEXT_PATH} />
      {LOGO_RACCOON_PATHS.map(([fill, d]) => (
        <path key={fill} fill={fill} d={d} />
      ))}
    </motion.svg>
  );
}
