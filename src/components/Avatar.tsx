"use client";

import Image from "next/image";
import { useState } from "react";

export default function Avatar() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="relative w-48 md:w-56 aspect-[3/4] rounded-2xl overflow-hidden photo-glow border-2 border-gold-accent/30 bg-black flex items-center justify-center bg-gradient-to-br from-gold-accent/20 to-black text-gold-accent text-6xl font-bold">
        م
      </div>
    );
  }

  return (
    <div className="relative w-48 md:w-56 aspect-[3/4] rounded-2xl overflow-hidden photo-glow border-2 border-gold-accent/30 bg-black">
      <Image
        src="/avatar.png"
        alt="مبرمج الحاضر"
        fill
        className="object-cover object-top"
        sizes="(max-width: 768px) 192px, 224px"
        priority
        onError={() => setHasError(true)}
      />
    </div>
  );
}
