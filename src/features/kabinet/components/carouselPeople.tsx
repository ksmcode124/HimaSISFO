"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PersonCard, { type IntiMember } from "./personCard";

type Props = {
  anggota: IntiMember[];
  colorMap?: {
    text?: string;
    carouselButton?: string;
    pagination?: string;
  };
};

export default function CarouselPeople({ anggota }: Props) {
  const slides: [IntiMember, IntiMember?][] = [];
  for (let i = 0; i < anggota.length; i += 2) {
    slides.push([anggota[i], anggota[i + 1]]);
  }

  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = slides.length;

  if (totalSlides === 0) return null;

  const safeIndex = activeIndex % totalSlides;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <div className="flex w-full flex-col items-center">
      <div className="grid w-[359.1px] max-w-full items-end overflow-hidden pt-14 md:w-[720px] md:pt-[88px] lg:w-[calc(1020.78*var(--u))] lg:pt-[calc(115*var(--u))]">
        {slides.map(([left, right], idx) => (
          <div
            key={idx}
            aria-hidden={idx !== safeIndex}
            className={`col-start-1 row-start-1 grid w-full grid-cols-2 items-end justify-items-center gap-3 transition-opacity duration-500 ease-in-out md:gap-8 lg:gap-[calc(48*var(--u))] ${idx === safeIndex ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
          >
            <PersonCard member={left} />
            {right && <PersonCard member={right} />}
          </div>
        ))}
      </div>

      {totalSlides > 1 && (
        <div className="mt-[22.26px] flex items-center justify-center gap-[17.37px] md:mt-[63.28px] md:gap-[49.37px]">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Sebelumnya"
            className="flex h-[17.12px] w-[17.12px] items-center justify-center rounded-full bg-[#42273B] text-white shadow-md transition hover:scale-105 hover:bg-[#57344E] active:scale-95 md:h-[48.67px] md:w-[48.67px] lg:h-[calc(48.67*var(--u))] lg:w-[calc(48.67*var(--u))]"
          >
            <ChevronLeft className="h-2.5 w-2.5 md:h-6 md:w-6" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Berikutnya"
            className="flex h-[17.12px] w-[17.12px] items-center justify-center rounded-full bg-[#42273B] text-white shadow-md transition hover:scale-105 hover:bg-[#57344E] active:scale-95 md:h-[48.67px] md:w-[48.67px] lg:h-[calc(48.67*var(--u))] lg:w-[calc(48.67*var(--u))]"
          >
            <ChevronRight className="h-2.5 w-2.5 md:h-6 md:w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
