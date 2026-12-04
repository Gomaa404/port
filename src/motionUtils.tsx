import React, { useRef } from 'react';
import gsap from 'gsap';
import { motion, useMotionValue, useTransform, useSpring, useScroll } from 'framer-motion';

// =========================================================
// 1. GSAP MAGNETIC INTERACTIVE WRAPPER
// =========================================================
export const Magnetic: React.FC<{
  children: React.ReactElement;
  strength?: number;
  className?: string;
}> = ({ children, strength = 0.28, className = 'inline-block' }) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = e.clientX - (left + width / 2);
    const y = e.clientY - (top + height / 2);
    gsap.to(ref.current, {
      x: x * strength,
      y: y * strength,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: 'elastic.out(1, 0.35)',
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </div>
  );
};

// =========================================================
// 2. 3D PERSPECTIVE TILT CARD (Framer Motion)
// =========================================================
export const TiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}> = ({ children, className = '', maxTilt = 8 }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 280, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 280, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [`${maxTilt}deg`, `-${maxTilt}deg`]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [`-${maxTilt}deg`, `${maxTilt}deg`]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// =========================================================
// 3. FADE IN WHEN VISIBLE (ScrollTrigger / Intersection Motion)
// =========================================================
export const FadeInWhenVisible: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}> = ({ children, className = '', delay = 0, yOffset = 28 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// =========================================================
// 4. STAGGER CONTAINER & ITEM (Framer Motion)
// =========================================================
export const StaggerContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}> = ({ children, className = '', staggerDelay = 0.12, delayChildren = 0.1 }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
}> = ({ children, className = '', yOffset = 24 }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// =========================================================
// 5. SPOTLIGHT CARD (Mouse-Tracking Radial Glow)
// =========================================================
export const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
}> = ({
  children,
  className = '',
  spotlightColor = 'rgba(240, 82, 70, 0.16)',
  onClick,
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || !overlayRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    overlayRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    overlayRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleMouseEnter = () => {
    if (overlayRef.current) {
      overlayRef.current.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    if (overlayRef.current) {
      overlayRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        ref={overlayRef}
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity: 0,
          background: `radial-gradient(550px circle at var(--mx, 50%) var(--my, 50%), ${spotlightColor}, transparent 45%)`,
        }}
      />
      {children}
    </div>
  );
};

// =========================================================
// 6. PARALLAX IMAGE (Scroll-driven Camera Depth)
// =========================================================
export const ParallaxImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  yOffset?: number;
}> = ({ src, alt, className = '', imgClassName = '', yOffset = 35 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-yOffset, yOffset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.05, 1.12]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
};

// =========================================================
// 7. CYBER FRAME (Targeting Reticles & HUD Accents)
// =========================================================
export const CyberFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return (
    <div className={`relative group ${className}`}>
      {/* Corner Brackets */}
      <span className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#f05246] z-20 pointer-events-none transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-[#f05246] z-20 pointer-events-none transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      <span className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-[#f05246] z-20 pointer-events-none transition-transform duration-300 group-hover:-translate-x-1 group-hover:translate-y-1" />
      <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#f05246] z-20 pointer-events-none transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />

      {/* Cyber Reticle Center Accents */}
      <span className="absolute top-1/2 -left-2 -translate-y-1/2 w-1 h-3 bg-[#f05246]/60 z-20 pointer-events-none" />
      <span className="absolute top-1/2 -right-2 -translate-y-1/2 w-1 h-3 bg-[#f05246]/60 z-20 pointer-events-none" />

      {children}
    </div>
  );
};
