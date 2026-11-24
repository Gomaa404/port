import React, { useRef, useEffect } from 'react';

interface Spark {
  x: number;
  y: number;
  angle: number;
  speed: number;
  length: number;
  size: number;
  opacity: number;
}

interface ClickSparkProps {
  sparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
  children: React.ReactNode;
  className?: string;
}

export const ClickSpark: React.FC<ClickSparkProps> = ({
  sparkColor = '#f05246',
  sparkSize = 10,
  sparkRadius = 25,
  sparkCount = 8,
  duration = 450,
  children,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const animFrameIdRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newSparks: Spark[] = [];
    for (let i = 0; i < sparkCount; i++) {
      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.4;
      const speed = (sparkRadius / (duration / 16)) * (0.8 + Math.random() * 0.4);
      newSparks.push({
        x,
        y,
        angle,
        speed,
        length: sparkSize * (0.8 + Math.random() * 0.5),
        size: 1.5 + Math.random() * 1.5,
        opacity: 1,
      });
    }

    sparksRef.current = [...sparksRef.current, ...newSparks];
    startTimeRef.current = performance.now();

    if (!animFrameIdRef.current) {
      animate();
    }
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const now = performance.now();
    const elapsed = startTimeRef.current ? now - startTimeRef.current : 0;

    let hasActive = false;

    sparksRef.current = sparksRef.current.filter((spark) => {
      spark.x += Math.cos(spark.angle) * spark.speed;
      spark.y += Math.sin(spark.angle) * spark.speed;
      spark.opacity = Math.max(0, 1 - elapsed / duration);

      if (spark.opacity > 0) {
        hasActive = true;
        ctx.save();
        ctx.strokeStyle = sparkColor;
        ctx.lineWidth = spark.size;
        ctx.lineCap = 'round';
        ctx.globalAlpha = spark.opacity;

        const xEnd = spark.x - Math.cos(spark.angle) * spark.length;
        const yEnd = spark.y - Math.sin(spark.angle) * spark.length;

        ctx.beginPath();
        ctx.moveTo(spark.x, spark.y);
        ctx.lineTo(xEnd, yEnd);
        ctx.stroke();
        ctx.restore();
        return true;
      }
      return false;
    });

    if (hasActive) {
      animFrameIdRef.current = requestAnimationFrame(animate);
    } else {
      animFrameIdRef.current = null;
      startTimeRef.current = null;
    }
  };

  return (
    <div onClick={handleClick} className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9999]"
      />
      {children}
    </div>
  );
};

export default ClickSpark;
