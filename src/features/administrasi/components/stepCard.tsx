"use client";

import React, { useLayoutEffect, useRef, useState, useCallback } from "react";

interface StepCardProps {
  number: string;
  title: React.ReactNode;
  subItems?: string[];
  badge?: React.ReactNode;
  className?: string;
}

export function StepCard({
  number,
  title,
  subItems,
  badge,
  className = "",
}: StepCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [fontSize, setFontSize] = useState<number>(16);

  const fitText = useCallback(() => {
    const container = containerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return;

    const width = window.innerWidth;
    const baseSize = width >= 1024 ? 16 : width >= 640 ? 12 : 7;
    const minSize = 1; // Batas bawah agar teks panjang tetap muat tanpa terpotong
    const step = 0.5;

    let currentSize = baseSize;
    textEl.style.fontSize = `${currentSize}px`;
    textEl.style.lineHeight = currentSize <= 8 ? "1.15" : "1.25";

    const isOverflowing = () => {
      const cRect = container.getBoundingClientRect();
      const tRect = textEl.getBoundingClientRect();
      const tolerance = 1;

      return (
        textEl.scrollHeight > container.clientHeight + tolerance ||
        textEl.scrollWidth > container.clientWidth + tolerance ||
        tRect.height > cRect.height + tolerance ||
        tRect.width > cRect.width + tolerance
      );
    };

    let guard = 0;
    while (currentSize > minSize && isOverflowing() && guard < 120) {
      currentSize = Math.max(minSize, Number((currentSize - step).toFixed(2)));
      textEl.style.fontSize = `${currentSize}px`;
      textEl.style.lineHeight = currentSize <= 8 ? "1.12" : "1.22";
      guard++;
    }

    setFontSize(currentSize);
  }, []);

  useLayoutEffect(() => {
    let rafId = 0;
    const scheduleFit = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        fitText();
      });
    };

    scheduleFit();
    document.fonts?.ready?.then(scheduleFit);

    const observer = new ResizeObserver(scheduleFit);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener("resize", scheduleFit);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", scheduleFit);
    };
  }, [fitText, title, subItems, badge]);

  return (
    <div
      className={`relative w-full max-w-[161px] h-[58px] sm:max-w-[310px] sm:h-[112px] lg:max-w-[calc(473*var(--u))] lg:h-[calc(171*var(--u))] flex flex-col select-none ${className}`}
    >
      {/* Layer 1: Latar belakang gradien Linear (#F07E48 0% -> #945739 100%) + Drop Shadow */}
      <div
        className="absolute bottom-0 left-0 right-[8px] top-[6px] sm:right-[15px] sm:top-[12px] lg:right-[calc(22*var(--u))] lg:top-[calc(18*var(--u))] rounded-[9px] sm:rounded-[16px] lg:rounded-[calc(24*var(--u))] drop-shadow-[1.36px_1.36px_1.36px_rgba(0,0,0,0.25)] sm:drop-shadow-[2.6px_2.6px_2.6px_rgba(0,0,0,0.25)] lg:drop-shadow-[4px_4px_4px_rgba(0,0,0,0.25)] flex items-end p-2 sm:p-3.5 lg:p-[calc(20*var(--u))]"
        style={{
          background: "linear-gradient(to bottom, #F07E48 0%, #945739 100%)",
        }}
      >
        <span className="font-title text-center text-[#FFFFFF] text-[14.27px] sm:text-[26px] lg:text-[length:calc(42*var(--u))] font-bold uppercase leading-none tracking-normal">
          {number}
        </span>
      </div>

      {/* Layer 2: Kartu putih utama di bagian atas-kanan + Drop Shadow */}
      <div className="relative flex-1 min-h-0 flex items-center ml-[10px] mb-[6px] sm:ml-[20px] sm:mb-[11px] lg:ml-[calc(30*var(--u))] lg:mb-[calc(16*var(--u))] drop-shadow-[1.36px_1.36px_1.36px_rgba(0,0,0,0.25)] sm:drop-shadow-[2.6px_2.6px_2.6px_rgba(0,0,0,0.25)] lg:drop-shadow-[4px_4px_4px_rgba(0,0,0,0.25)]">
        <svg
          viewBox="0 0 443 155"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
        >
          <path
            d="M 24 0 
               H 419 
               A 24 24 0 0 1 443 24 
               V 131 
               A 24 24 0 0 1 419 155 
               H 112 
               A 24 24 0 0 1 92 144 
               L 4 36 
               A 24 24 0 0 1 24 0 Z"
            fill="#F9F9F9"
          />
        </svg>

        {/* Konten Teks + Badge */}
        <div className="relative z-10 w-full h-full flex items-center justify-between pl-[38px] pr-2.5 py-1 sm:pl-[48px] sm:pr-5 sm:py-2 lg:pl-[calc(104*var(--u))] lg:pr-[calc(28*var(--u))] lg:py-[calc(12*var(--u))] overflow-hidden">
          {/* Pakai block/justify-center (bukan flex items-center) agar scrollHeight akurat */}
          <div
            ref={containerRef}
            className="min-w-0 flex-1 h-full overflow-hidden flex flex-col justify-center"
          >
            <div
              ref={textRef}
              style={{ fontSize: `${fontSize}px` }}
              className="w-full text-[#1A1A1A] font-medium uppercase tracking-wide break-words [overflow-wrap:anywhere]"
            >
              <div>{title}</div>
              {subItems && subItems.length > 0 && (
                <ul className="mt-0.5 list-disc pl-3 normal-case">
                  {subItems.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {badge && <div className="shrink-0 ml-1.5 lg:ml-[calc(6*var(--u))]">{badge}</div>}
        </div>
      </div>
    </div>
  );
}