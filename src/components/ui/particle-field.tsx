import React, { useEffect, useRef } from 'react';

interface ParticleFieldProps {
  className?: string;
  particleColor?: string;
  lineColor?: string;
  interactive?: boolean;
  density?: number;
  maxParticles?: number;
}

interface MouseState {
  x: number | null;
  y: number | null;
  radius: number;
}

class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  phaseSpeed: number;

  constructor(x: number, y: number, vx: number, vy: number, size: number) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.size = size;
    this.phase = Math.random() * Math.PI * 2;
    this.phaseSpeed = 0.008 + Math.random() * 0.012;
  }

  draw(ctx: CanvasRenderingContext2D, rgb: string, alphaBase: number) {
    const twinkle = 0.65 + Math.sin(this.phase) * 0.35;
    const alpha = alphaBase * twinkle;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
    ctx.fill();

    if (this.size > 1.6) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 2.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.08})`;
      ctx.fill();
    }
  }

  update(width: number, height: number, mouse: MouseState, interactive: boolean) {
    this.phase += this.phaseSpeed;

    if (this.x > width + 8) this.x = -8;
    if (this.x < -8) this.x = width + 8;
    if (this.y > height + 8) this.y = -8;
    if (this.y < -8) this.y = height + 8;

    if (interactive && mouse.x !== null && mouse.y !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy) || 0.001;
      if (distance < mouse.radius) {
        const force = (mouse.radius - distance) / mouse.radius;
        this.x -= (dx / distance) * force * 1.4;
        this.y -= (dy / distance) * force * 1.4;
      }
    }

    this.x += this.vx;
    this.y += this.vy;
  }
}

const parseRgb = (color: string, fallback: string) => {
  const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  return m ? `${m[1]}, ${m[2]}, ${m[3]}` : fallback;
};

export const ParticleField: React.FC<ParticleFieldProps> = ({
  className = '',
  particleColor = 'rgba(212, 176, 122, 0.55)',
  lineColor = 'rgba(212, 176, 122,',
  interactive = true,
  density = 14000,
  maxParticles = 72,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rgb = parseRgb(particleColor, '212, 176, 122');
    const lineRgb = parseRgb(lineColor, rgb);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationFrameId = 0;
    let particles: Particle[] = [];
    const mouse: MouseState = { x: null, y: null, radius: 150 };

    const init = (width: number, height: number) => {
      particles = [];
      const count = Math.min(maxParticles, Math.max(20, Math.floor((width * height) / density)));
      for (let i = 0; i < count; i++) {
        const size = Math.random() * 1.9 + 0.7;
        const x = Math.random() * width;
        const y = Math.random() * height;
        const vx = (Math.random() - 0.5) * 0.28;
        const vy = (Math.random() - 0.5) * 0.28;
        particles.push(new Particle(x, y, vx, vy, size));
      }
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      const width = parent?.clientWidth || window.innerWidth;
      const height = parent?.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init(width, height);
      if (reduceMotion.matches) draw(width, height, true);
    };

    const connect = (width: number) => {
      const maxDistance = Math.min(150, width / 5.5);
      const maxDistSq = maxDistance * maxDistance;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const t = 1 - distSq / maxDistSq;
            let alpha = t * 0.16;
            if (mouse.x !== null && mouse.y !== null) {
              const mx = (particles[a].x + particles[b].x) / 2 - mouse.x;
              const my = (particles[a].y + particles[b].y) / 2 - mouse.y;
              const mDist = Math.sqrt(mx * mx + my * my);
              if (mDist < mouse.radius) alpha += (1 - mDist / mouse.radius) * 0.12;
            }
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    };

    const draw = (width: number, height: number, staticOnly = false) => {
      ctx.clearRect(0, 0, width, height);

      const ambient = ctx.createRadialGradient(width * 0.75, height * 0.25, 0, width * 0.75, height * 0.25, Math.max(width, height) * 0.75);
      ambient.addColorStop(0, `rgba(${rgb}, 0.055)`);
      ambient.addColorStop(0.45, `rgba(${rgb}, 0.015)`);
      ambient.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = ambient;
      ctx.fillRect(0, 0, width, height);

      const ambient2 = ctx.createRadialGradient(width * 0.2, height * 0.7, 0, width * 0.2, height * 0.7, Math.max(width, height) * 0.55);
      ambient2.addColorStop(0, `rgba(168, 137, 92, 0.035)`);
      ambient2.addColorStop(1, 'rgba(168, 137, 92, 0)');
      ctx.fillStyle = ambient2;
      ctx.fillRect(0, 0, width, height);

      if (interactive && mouse.x !== null && mouse.y !== null) {
        const spotlight = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 180);
        spotlight.addColorStop(0, `rgba(${rgb}, 0.07)`);
        spotlight.addColorStop(0.4, `rgba(${rgb}, 0.025)`);
        spotlight.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = spotlight;
        ctx.fillRect(0, 0, width, height);
      }

      for (const p of particles) {
        if (!staticOnly) p.update(width, height, mouse, interactive);
        p.draw(ctx, rgb, 0.6);
      }
      connect(width);
    };

    const animate = () => {
      draw(canvas.clientWidth, canvas.clientHeight, false);
      animationFrameId = window.requestAnimationFrame(animate);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      mouse.x = inside ? x : null;
      mouse.y = inside ? y : null;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const handleMotionChange = () => {
      window.cancelAnimationFrame(animationFrameId);
      if (reduceMotion.matches) draw(canvas.clientWidth, canvas.clientHeight, true);
      else animate();
    };

    resizeCanvas();
    if (!reduceMotion.matches) animate();

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('blur', handleMouseLeave);
    reduceMotion.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('blur', handleMouseLeave);
      reduceMotion.removeEventListener('change', handleMotionChange);
    };
  }, [density, interactive, lineColor, maxParticles, particleColor]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};