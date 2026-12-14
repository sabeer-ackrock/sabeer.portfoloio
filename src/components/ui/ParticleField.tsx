import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  isBright: boolean;
}

interface WaveLayer {
  amplitude: number;
  wavelength: number;
  speed: number;
  yOffsetRatio: number;
  strokeColor: string;
  glowColor: string;
  fillTop: string;
  lineWidth: number;
  phaseShift: number;
}

export const ParticleField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(160, Math.max(70, Math.floor(width / 10)));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.78,
      radius: Math.random() * 1.6 + 0.35,
      baseAlpha: Math.random() * 0.65 + 0.25,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2,
      isBright: Math.random() > 0.85,
    }));

    const waves: WaveLayer[] = [
      {
        amplitude: 34,
        wavelength: 0.0042,
        speed: 0.008,
        yOffsetRatio: 0.72,
        strokeColor: 'rgba(56, 189, 248, 0.55)',
        glowColor: 'rgba(0, 210, 255, 0.65)',
        fillTop: 'rgba(14, 165, 233, 0.06)',
        lineWidth: 1.4,
        phaseShift: 0,
      },
      {
        amplitude: 44,
        wavelength: 0.0034,
        speed: -0.006,
        yOffsetRatio: 0.77,
        strokeColor: 'rgba(99, 102, 241, 0.68)',
        glowColor: 'rgba(59, 130, 246, 0.75)',
        fillTop: 'rgba(59, 130, 246, 0.08)',
        lineWidth: 1.8,
        phaseShift: 1.4,
      },
      {
        amplitude: 52,
        wavelength: 0.0029,
        speed: 0.01,
        yOffsetRatio: 0.83,
        strokeColor: 'rgba(139, 92, 246, 0.82)',
        glowColor: 'rgba(139, 92, 246, 0.85)',
        fillTop: 'rgba(124, 58, 237, 0.11)',
        lineWidth: 2.2,
        phaseShift: 2.8,
      },
      {
        amplitude: 40,
        wavelength: 0.0048,
        speed: -0.009,
        yOffsetRatio: 0.89,
        strokeColor: 'rgba(168, 85, 247, 0.75)',
        glowColor: 'rgba(168, 85, 247, 0.85)',
        fillTop: 'rgba(91, 33, 182, 0.14)',
        lineWidth: 2,
        phaseShift: 4.1,
      },
    ];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Twinkling cosmic stars
      for (const star of stars) {
        const twinkle = shouldReduceMotion
          ? star.baseAlpha
          : star.baseAlpha * (0.65 + 0.35 * Math.sin(tick * star.twinkleSpeed + star.phase));

        ctx.save();
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        if (star.isBright) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(56, 189, 248, 0.9)';
          ctx.fillStyle = `rgba(224, 242, 254, ${twinkle})`;
        } else {
          ctx.fillStyle = `rgba(147, 197, 253, ${twinkle * 0.85})`;
        }
        ctx.fill();
        ctx.restore();
      }

      // 2. Flowing luminous neon blue & violet waves at bottom
      const step = Math.max(12, Math.floor(width / 80));
      for (const wave of waves) {
        const baseY = height * wave.yOffsetRatio;
        const timeOffset = shouldReduceMotion ? 0 : tick * wave.speed;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width + step; x += step) {
          const y =
            baseY +
            Math.sin(x * wave.wavelength + timeOffset + wave.phaseShift) * wave.amplitude +
            Math.cos(x * wave.wavelength * 0.55 - timeOffset * 0.7) * (wave.amplitude * 0.45);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();

        // Translucent terrain fill
        const fillGrad = ctx.createLinearGradient(0, baseY - wave.amplitude, 0, height);
        fillGrad.addColorStop(0, wave.fillTop);
        fillGrad.addColorStop(1, 'rgba(3, 4, 11, 0.92)');
        ctx.fillStyle = fillGrad;
        ctx.fill();

        // Glowing neon crest line
        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const y =
            baseY +
            Math.sin(x * wave.wavelength + timeOffset + wave.phaseShift) * wave.amplitude +
            Math.cos(x * wave.wavelength * 0.55 - timeOffset * 0.7) * (wave.amplitude * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.strokeColor;
        ctx.lineWidth = wave.lineWidth;
        ctx.shadowBlur = 18;
        ctx.shadowColor = wave.glowColor;
        ctx.stroke();
        ctx.restore();
      }

      if (!shouldReduceMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
};
