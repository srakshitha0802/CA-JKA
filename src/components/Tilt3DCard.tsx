import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {type MouseEvent, type ReactNode, useEffect, useState} from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

/**
 * Subtle architectural 3D perspective card container.
 * Uses hardware-accelerated rotateX/rotateY springs and a soft specular sheen,
 * gracefully disabling tilt on coarse-pointer (touch) devices and reduced-motion preferences.
 */
export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 4,
  glowColor = 'rgba(198, 166, 107, 0.16)',
}: Tilt3DCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [canHoverTilt, setCanHoverTilt] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanHoverTilt(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHoverTilt(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheenOpacityRaw = useMotionValue(0);

  const springConfig = {stiffness: 220, damping: 24, mass: 0.5};
  const rotateX = useSpring(rotateXRaw, springConfig);
  const rotateY = useSpring(rotateYRaw, springConfig);
  const sheenOpacity = useSpring(sheenOpacityRaw, {stiffness: 200, damping: 28});

  const sheenBackground = useMotionTemplate`radial-gradient(360px circle at ${sheenX}% ${sheenY}%, ${glowColor}, transparent 70%)`;

  const enabled = canHoverTilt && !prefersReducedMotion;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;

    rotateXRaw.set((0.5 - yPct) * (maxTilt * 2));
    rotateYRaw.set((xPct - 0.5) * (maxTilt * 2));
    sheenX.set(xPct * 100);
    sheenY.set(yPct * 100);
    sheenOpacityRaw.set(1);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    sheenOpacityRaw.set(0);
  };

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{perspective: '1100px'}} className={className}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full will-change-transform"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{
            background: sheenBackground,
            opacity: sheenOpacity,
          }}
          className="pointer-events-none absolute inset-0 rounded-2xl"
        />
      </motion.div>
    </div>
  );
}
