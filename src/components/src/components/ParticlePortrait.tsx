"use client";

import { useEffect, useRef, useState } from "react";
import NextImage from "next/image";

type Particle = { x: number; y: number; vx: number; vy: number; hx: number; hy: number; color: string };

/*
 * The sharp photo is always shown. On load, particles sampled from the photo
 * spring into place over it, then fade out so the photo is crisp.
 * Hovering the portrait brings the particles back and they scatter from the cursor.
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

    const img = new window.Image();
    img.src = src;

    let raf = 0;
    let settleTimer = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let step = 4;
    let hovering = false;
    let settled = false;
    let pointer = { x: 0, y: 0 };
    const RADIUS = 56;

    const show = (on: boolean) => {
      canvas.style.opacity = on ? "1" : "0";
    };

    function build() {
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = window.devicePixelRatio || 1;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fewer particles on small screens.
      step = window.innerWidth < 768 ? 6 : 4;

      // Sample the photo with the same cover, top-aligned crop the layout uses.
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
      raf = requestAnimationFrame(tick);
      if (!settled && !hovering) return; // nothing to draw
      ctx!.clearRect(0, 0, width, height);
      const size = step; // no gaps between particles, so the image reads solid
      for (const p of particles) {
        p.vx += (p.hx - p.x) * 0.012;
        p.vy += (p.hy - p.y) * 0.012;

        if (hovering) {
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
    }

    const onLoad = () => {
      build();
      tick();
      // Particles finish assembling, then the crisp photo takes over.
      settleTimer = window.setTimeout(() => {
        settled = true;
        if (!hovering) show(false);
      }, 2600);
    };
    const onResize = () => build();

    const container = canvas.parentElement!;
    const onEnter = () => {
      hovering = true;
      show(true);
    };
    const onLeave = () => {
      hovering = false;
      // Let the particles drift back, then fade them out.
      window.setTimeout(() => {
        if (!hovering && settled) show(false);
      }, 900);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    img.addEventListener("load", onLoad);
    window.addEventListener("resize", onResize);
    container.addEventListener("pointerenter", onEnter);
    container.addEventListener("pointerleave", onLeave);
    container.addEventListener("pointermove", onMove);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
      img.removeEventListener("load", onLoad);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointerenter", onEnter);
      container.removeEventListener("pointerleave", onLeave);
      container.removeEventListener("pointermove", onMove);
    };
  }, [src]);

  if (reduce) {
    return <NextImage src={src} alt={alt} fill priority quality={95} sizes="(max-width: 768px) 80vw, 384px" className="object-cover object-top" />;
  }

  return (
    <>
      {/* Sharp photo, always visible underneath */}
      <NextImage
        src={src}
        alt={alt}
        fill
        priority
        quality={95}
        sizes="(max-width: 768px) 80vw, 384px"
        className="object-cover object-top"
      />
      {/* Particle layer, fades out once the photo has assembled */}
      <canvas
        ref={canvasRef}
        role="presentation"
        className="absolute inset-0 h-full w-full transition-opacity duration-700"
        style={{ opacity: 1 }}
      />
    </>
  );
}
