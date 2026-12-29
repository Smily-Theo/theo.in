"use client";

import { useEffect, useRef, useState } from "react";
import NextImage from "next/image";

type Particle = { x: number; y: number; vx: number; vy: number; hx: number; hy: number; color: string };

/*
 * The portrait is rebuilt from particles sampled from the photo.
 * Particles start scattered and spring into place, then bend away from the cursor.
 * Mobile uses a coarser grid (fewer particles). Reduced motion shows the plain photo.
 */
export default function ParticlePortrait({ src, alt }: { src: string; alt: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduce(true);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = src;

    let raf = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let step = 5;
    const RADIUS = 60;
    const pointer = { x: 0, y: 0, active: false };

    function build() {
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = window.devicePixelRatio || 1;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Coarser grid on small screens = fewer particles.
      step = window.innerWidth < 768 ? 8 : 5;

      // Sample the photo with the same cover / top-aligned crop the layout uses.
      const off = document.createElement("canvas");
      off.width = Math.ceil(width);
      off.height = Math.ceil(height);
      const octx = off.getContext("2d");
      if (!octx) return;
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      octx.drawImage(img, (width - dw) / 2, 0, dw, dh);
      const data = octx.getImageData(0, 0, off.width, off.height).data;

      particles = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const i = (Math.floor(y) * off.width + Math.floor(x)) * 4;
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            hx: x,
            hy: y,
            color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
          });
        }
      }
    }

    function tick() {
      ctx!.clearRect(0, 0, width, height);
      const size = step * 0.86;
      for (const p of particles) {
        // Spring toward the photo position.
        p.vx += (p.hx - p.x) * 0.012;
        p.vy += (p.hy - p.y) * 0.012;

        // Cursor disperses nearby particles.
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < RADIUS * RADIUS) {
            const d = Math.sqrt(d2) || 1;
            const force = (1 - d / RADIUS) * 2.2;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }

        p.vx *= 0.9;
        p.vy *= 0.9;
        p.x += p.vx;
        p.y += p.vy;

        ctx!.fillStyle = p.color;
        ctx!.fillRect(p.x, p.y, size, size);
      }
      raf = requestAnimationFrame(tick);
    }

    const onLoad = () => {
      build();
      raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      cancelAnimationFrame(raf);
      build();
      raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const onLeave = () => (pointer.active = false);

    img.addEventListener("load", onLoad);
    window.addEventListener("resize", onResize);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      img.removeEventListener("load", onLoad);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [src]);

  if (reduce) {
    return <NextImage src={src} alt={alt} fill priority sizes="(max-width: 768px) 80vw, 384px" className="object-cover object-top" />;
  }

  return <canvas ref={canvasRef} role="img" aria-label={alt} className="absolute inset-0 h-full w-full" />;
}
