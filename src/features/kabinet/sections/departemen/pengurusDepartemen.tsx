"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PersonCard from "@/features/kabinet/components/personCard";
import type { Anggota } from "@/lib/types/interface";

const STAFF_PER_SLIDE = 3;

function getCardGridClass(count: number): string {
  if (count === 1) {
    return "max-w-[122px] grid-cols-1 md:max-w-[232px] md:grid-cols-1 lg:w-[calc(327*var(--u))] lg:grid-cols-1";
  }
  if (count === 2) {
    return "max-w-[254px] grid-cols-2 md:max-w-[496px] md:grid-cols-2 lg:w-[calc(693*var(--u))] lg:grid-cols-2";
  }
  return "max-w-[390px] grid-cols-3 md:max-w-[760px] md:grid-cols-3 lg:w-[calc(1060*var(--u))] lg:grid-cols-3";
}

function getTopRoleRank(jabatan: string): number | null {
  const normalized = jabatan.trim().toLowerCase();
  if (
    normalized === "kepala departemen" ||
    normalized === "kadep" ||
    (normalized.includes("kepala") && !normalized.includes("wakil"))
  ) {
    return 0;
  }
  if (
    normalized === "wakil kepala departemen" ||
    normalized === "wakadep" ||
    (normalized.includes("wakil") && normalized.includes("kepala"))
  ) {
    return 1;
  }
  if (
    normalized.includes("sekretaris bendahara") ||
    normalized.includes("sekretaris & bendahara") ||
    normalized === "sekbend" ||
    normalized === "sekben" ||
    normalized.startsWith("sekretaris") ||
    normalized.startsWith("bendahara")
  ) {
    return 2;
  }
  return null;
}

type Props = {
  data: Anggota[];
  namaDepartemen?: string;
  logoDepartemen?: string | null;
};

export default function PengurusDepartemen({
  data,
  namaDepartemen,
  logoDepartemen,
}: Props) {
  const topMembers = data
    .filter((member) => getTopRoleRank(member.jabatan) !== null)
    .sort(
      (a, b) =>
        (getTopRoleRank(a.jabatan) ?? 99) - (getTopRoleRank(b.jabatan) ?? 99)
    );

  const staffMembers = data.filter(
    (member) => getTopRoleRank(member.jabatan) === null
  );

  const staffSlides: Anggota[][] = [];
  for (let i = 0; i < staffMembers.length; i += STAFF_PER_SLIDE) {
    staffSlides.push(staffMembers.slice(i, i + STAFF_PER_SLIDE));
  }

  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = staffSlides.length;
  const safeIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const hasMembers = topMembers.length > 0 || staffMembers.length > 0;

  return (
    <section
      className="@container relative w-full overflow-hidden pb-20 pt-[15vw] [--u:1px] md:pb-28 md:pt-[15vw] lg:pb-[calc(120*var(--u))] lg:pt-[calc(180*var(--u))] lg:[--u:calc(100cqw/1280)]"
      style={{
        backgroundColor: "var(--color-primary-brown-light-hover, #FCE8DE)",
      }}
    >
      {/* subtle organic pattern overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 select-none opacity-80 mix-blend-overlay"
        style={{
          backgroundImage:
            "url('/assets/kabinet/advayaCita/components/blob2.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 10%, transparent 72%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 10%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 lg:max-w-none">
        {logoDepartemen ? (
          <Image
            src={logoDepartemen}
            alt={namaDepartemen ? `Logo ${namaDepartemen}` : "Logo Departemen"}
            draggable={false}
            width={300}
            height={300}
            className="pointer-events-none mb-3 h-24 w-24 select-none object-contain md:h-32 md:w-32 lg:mb-[calc(12*var(--u))] lg:h-[calc(150*var(--u))] lg:w-[calc(150*var(--u))]"
          />
        ) : (
          <div
            className="mb-3 h-24 w-24 md:h-32 md:w-32 lg:mb-[calc(12*var(--u))] lg:h-[calc(150*var(--u))] lg:w-[calc(150*var(--u))]"
            aria-hidden
          />
        )}

        <h2
          className="mb-6 bg-clip-text pb-1.5 text-center font-['Poppins'] text-3xl font-bold leading-[1.3] tracking-tight text-transparent md:mb-10 md:text-4xl lg:mb-[calc(48*var(--u))] lg:pb-[calc(6*var(--u))] lg:text-[calc(44*var(--u))]"
          style={{
            backgroundImage: "linear-gradient(180deg, #4F384D 0%, #994D93 100%)",
          }}
        >
          {namaDepartemen ? `Pengurus ${namaDepartemen}` : "Pengurus Departemen"}
        </h2>

        {hasMembers ? (
          <div className="flex w-full flex-col items-center">
            {topMembers.length > 0 && (
              <div
                className={`grid w-full items-end justify-items-center gap-x-2.5 gap-y-10 pt-10 md:gap-x-8 md:gap-y-20 md:pt-20 lg:max-w-none lg:gap-x-[calc(40*var(--u))] lg:gap-y-[calc(100*var(--u))] lg:pt-[calc(100*var(--u))] ${getCardGridClass(topMembers.length)}`}
              >
                {topMembers.map((member) => (
                  <PersonCard key={member.id} member={member} />
                ))}
              </div>
            )}

            {totalSlides > 0 && (
              <>
                <div
                  className={`grid w-full max-w-[390px] grid-cols-1 items-end overflow-hidden pt-10 md:max-w-[760px] md:pt-24 lg:w-[calc(1060*var(--u))] lg:max-w-none lg:pt-[calc(115*var(--u))] ${topMembers.length > 0
                    ? "mt-2 md:mt-0 lg:mt-0"
                    : ""
                    }`}
                >
                  {staffSlides.map((group, idx) => (
                    <div
                      key={idx}
                      aria-hidden={idx !== safeIndex}
                      className={`col-start-1 row-start-1 mx-auto grid w-full items-end justify-items-center gap-x-2.5 gap-y-10 transition-opacity duration-500 ease-in-out md:gap-x-8 md:gap-y-20 lg:max-w-none lg:gap-x-[calc(40*var(--u))] lg:gap-y-[calc(100*var(--u))] ${getCardGridClass(group.length)} ${idx === safeIndex
                        ? "z-10 opacity-100"
                        : "pointer-events-none z-0 opacity-0"
                        }`}
                    >
                      {group.map((member) => (
                        <PersonCard key={member.id} member={member} />
                      ))}
                    </div>
                  ))}
                </div>

                {totalSlides > 1 && (
                  <div className="mt-10 flex items-center justify-center gap-6 md:mt-14 md:gap-10 lg:mt-[calc(64*var(--u))] lg:gap-[calc(48*var(--u))]">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Sebelumnya"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#42273B] text-white shadow-md transition hover:scale-105 hover:bg-[#57344E] active:scale-95 md:h-12 md:w-12 lg:h-[calc(48.67*var(--u))] lg:w-[calc(48.67*var(--u))]"
                    >
                      <ChevronLeft className="h-4 w-4 md:h-6 md:w-6" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Berikutnya"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#42273B] text-white shadow-md transition hover:scale-105 hover:bg-[#57344E] active:scale-95 md:h-12 md:w-12 lg:h-[calc(48.67*var(--u))] lg:w-[calc(48.67*var(--u))]"
                    >
                      <ChevronRight className="h-4 w-4 md:h-6 md:w-6" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        ) : (
          <p className="py-8 text-center font-['Poppins'] text-sm text-[#4F384D]/70 lg:text-[calc(20*var(--u))]">
            Belum ada data pengurus departemen.
          </p>
        )}
      </div>
    </section>
  );
}
