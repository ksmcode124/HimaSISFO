"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import WaveDivider from "../../components/ornaments/waveDivider";
import type { ColorMap, Kabinet, KabinetListItem } from "../../types";

interface KabinetHeroSectionProps {
  currentKabinet: Kabinet;
  kabinetList?: KabinetListItem[]; // belum dipakai di desain ini
  colorMap: ColorMap;
}

export default function KabinetHeroSection({
  currentKabinet,
  colorMap,
}: KabinetHeroSectionProps) {
  const images = useMemo(
    () => currentKabinet?.foto_kabinet ?? [],
    [currentKabinet],
  );
  const [active_index, set_active_index] = useState(0);

  useEffect(() => {
    if (images.length <= 1) {
      set_active_index(0);
      return;
    }
    const timer = setInterval(() => {
      set_active_index((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  if (!currentKabinet) return null;

  return (
    <section
      className="@container relative w-full overflow-hidden text-white [--u:1px] lg:[--u:calc(100cqw/1280)]"
      style={{ background: colorMap.heroBackground }}
    >
      {/* Mobile: 506px. Desktop: 842px */}
      <div className="relative h-[506px] w-full lg:h-[calc(842*var(--u))]">
        {/* Foto latar */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence initial={false}>
            {images[active_index] && (
              <motion.div
                key={images[active_index]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
                className="absolute inset-0"
              >
                <Image
                  src={images[active_index]}
                  alt={`Foto Kabinet ${currentKabinet.nama_kabinet}`}
                  fill
                  draggable={false}
                  priority
                  className="pointer-events-none select-none object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>
          <div
            className="absolute inset-0 opacity-40 mix-blend-multiply"
            style={{ background: "var(--kabinet-primary)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 h-full w-[70%] lg:-left-[calc(20*var(--u))] lg:h-full lg:w-[calc(477*var(--u))]"
            style={{
              background:
                "linear-gradient(to right, var(--kabinet-fade) 0%, color-mix(in srgb, var(--kabinet-fade) 50%, transparent) 50%, transparent 100%)",
              ["--kabinet-fade" as string]:
                "color-mix(in srgb, var(--kabinet-accent) 82%, black)",
            }}
          />
        </div>

        {/* Teks. Mobile: lebar 297, gap 8px. Desktop: rata kiri, lebar 437, padding kiri 80 */}
        <div className="relative z-20 flex h-full w-full flex-col items-center px-6 pt-[110px] text-center lg:items-start lg:px-[calc(80*var(--u))] lg:pt-[calc(220*var(--u))] lg:text-left">
          <div className="flex w-full max-w-[297px] flex-col items-center gap-2 lg:max-w-[calc(437*var(--u))] lg:items-start lg:gap-0">
            <h1 className="font-['Poppins'] text-[48px] leading-[1.05] font-bold uppercase drop-shadow-[2px_2px_6px_rgba(0,0,0,0.3)] lg:text-[length:calc(80*var(--u))]">
              Kabinet {currentKabinet.nama_kabinet}
            </h1>
            {currentKabinet.tagline && (
              <p className="font-['Poppins'] text-[14px] font-semibold lg:mt-2 lg:text-[length:calc(22*var(--u))]">
                {currentKabinet.tagline}
              </p>
            )}
            <a
              href="#profil-kabinet"
              className="mt-2 inline-flex h-[35px] items-center rounded-lg px-4 font-['Poppins'] text-[14px] font-medium text-white transition hover:brightness-110 lg:mt-[calc(16*var(--u))] lg:h-[calc(35*var(--u))] lg:rounded-[calc(8*var(--u))] lg:px-[calc(16*var(--u))] lg:text-[length:calc(14*var(--u))]"
              style={{ background: "var(--kabinet-primary)" }}
            >
              Lanjut Jelajahi
            </a>
          </div>
        </div>

        {/* Gelombang. Mobile: 246 (sambung ke profil). Desktop: 579 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[286px] z-10 hidden lg:top-[calc(579*var(--u))] lg:block"
        >
          <WaveDivider />
        </div>
      </div>
    </section>
  );
}
