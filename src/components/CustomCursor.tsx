import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only activate cursor on devices with fine pointer (desktop / mouse)
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const isClickable = target?.closest('button, a, input, select, textarea, [role="button"], [tabindex], .clickable');
      setIsHovered(!!isClickable);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden hidden md:block">
      {/* Outer subtle following halo ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none transition-colors duration-200"
        animate={{
          x: mousePosition.x - (isHovered ? 20 : 14),
          y: mousePosition.y - (isHovered ? 20 : 14),
          width: isHovered ? 40 : 28,
          height: isHovered ? 40 : 28,
          backgroundColor: isHovered ? 'rgba(212, 175, 55, 0.12)' : 'rgba(255, 255, 255, 0.02)',
          borderColor: isHovered ? 'rgba(212, 175, 55, 0.7)' : 'rgba(255, 255, 255, 0.25)',
          borderWidth: 1,
        }}
        transition={{
          type: 'spring',
          damping: 30,
          stiffness: 400,
          mass: 0.4,
        }}
      />

      {/* Center precise luminous dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none transition-colors duration-200"
        animate={{
          x: mousePosition.x - (isHovered ? 3 : 2),
          y: mousePosition.y - (isHovered ? 3 : 2),
          width: isHovered ? 6 : 4,
          height: isHovered ? 6 : 4,
          backgroundColor: isHovered ? '#ECC880' : '#D4AF37',
          boxShadow: isHovered ? '0 0 8px rgba(236, 200, 128, 0.8)' : '0 0 4px rgba(212, 175, 55, 0.4)',
        }}
        transition={{
          type: 'spring',
          damping: 45,
          stiffness: 750,
          mass: 0.08,
        }}
      />
    </div>
  );
};
