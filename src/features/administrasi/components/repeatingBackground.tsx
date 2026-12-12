'use client';

import React, { useEffect, useRef, useState } from 'react';

interface RepeatingBackgroundProps {
  children: React.ReactNode;
  imagePath?: string;
  className?: string;
}

export default function RepeatingBackground({
  children,
  imagePath = '/assets/administrasi/background.webp',
  className = '',
}: RepeatingBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [repeatCount, setRepeatCount] = useState(2);
  const [aspectRatio, setAspectRatio] = useState(0);

  useEffect(() => {
    const img = new Image();
    img.src = imagePath;
    img.onload = () => {
      if (img.width > 0) {
        setAspectRatio(img.height / img.width);
      }
    };
  }, [imagePath]);

  useEffect(() => {
    if (!aspectRatio) return;

    const updateCount = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.offsetWidth;
      const height = containerRef.current.offsetHeight;
      const singleImageHeight = width * aspectRatio;

      if (singleImageHeight > 0) {
        setRepeatCount(Math.ceil(height / singleImageHeight));
      }
    };

    updateCount();
    const observer = new ResizeObserver(updateCount);
    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [aspectRatio]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#FDF0E9]"
    >
      {/* warna dasar */}
      <div className="pointer-events-none absolute inset-0 z-0 mix-blend-multiply">
        {/* warna bg */}
        <div className="relative h-full w-full opacity-25 bg-[#F6B17F]">
          <div className="flex flex-col mix-blend-screen">
            {Array.from({ length: repeatCount }).map((_, index) => (
              <img
                key={index}
                src={imagePath}
                alt=""
                aria-hidden="true"
                className={`h-auto w-full shrink-0 select-none ${
                  index % 2 === 1 ? '-mt-[1px] -scale-y-100' : index > 0 ? '-mt-[1px]' : ''
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Efek Blur */}
      <div className="pointer-events-none absolute inset-0 z-[1] backdrop-blur-[11px] lg:backdrop-blur-[10px]" />
           
      {/*Lapisan Konten Utama */}
      <main className={`relative z-10 mx-auto w-full ${className || 'max-w-5xl'}`}>
        {children}
      </main>
    </div>
  );
}