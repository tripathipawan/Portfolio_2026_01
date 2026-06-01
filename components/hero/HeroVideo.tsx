'use client';

import { useEffect, useRef } from 'react';

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Fallback if autoplay fails
      });
    }
  }, []);

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden bg-graphite">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
        style={{ mixBlendMode: 'normal' }}
      >
        <source src="/hero-developer.webm" type="video/webm" />
        <source src="/hero-developer.mp4" type="video/mp4" />
        {/* Fallback: gradient placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-ember/20 to-graphite" />
      </video>

      {/* Fallback gradient if video fails to load */}
      <div className="absolute inset-0 bg-gradient-to-br from-ember/10 to-graphite pointer-events-none" />
    </div>
  );
}
