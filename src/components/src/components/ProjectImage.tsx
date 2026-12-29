"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-soft)]">
      {failed ? (
        <div className="flex h-full w-full items-center justify-center font-display text-7xl font-light text-[var(--accent-strong)]" aria-hidden="true">
          {alt.charAt(0)}
        </div>
      ) : (
        <Image
          src={src}
          alt={`${alt} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
