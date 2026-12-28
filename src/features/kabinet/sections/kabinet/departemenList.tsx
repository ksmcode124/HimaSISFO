"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import StainTexture from "@/features/kabinet/components/ornaments/stainTexture";
import type { DepartemenListItem } from "@/lib/types/interface";
import Image from "next/image";

export type DepartemenColorMap = {
  text?: string;
  ornament1?: string;
  ornament2?: string;
  ornament5?: string;
  ornament9?: string;
  gradient?: string;
};

type Props = {
  data?: DepartemenListItem[];
  colorMap?: DepartemenColorMap;
  kabinetId?: string;
};

const default_departemen: DepartemenListItem[] = [
  { id_departemen: 2, nama_departemen: "Advokasi & Kemahasiswaan", logo_departemen: "/assets/kabinet/advayaCita/logo/logoAdvokesma.webp" },
  { id_departemen: 3, nama_departemen: "Akademi & Keprofesian", logo_departemen: "/assets/kabinet/advayaCita/logo/logoAkpro.webp" },
  { id_departemen: 4, nama_departemen: "Ekonomi Kreatif", logo_departemen: "/assets/kabinet/advayaCita/logo/logoEkraf.webp" },
  { id_departemen: 5, nama_departemen: "Hubungan Masyarakat", logo_departemen: "/assets/kabinet/advayaCita/logo/logoHumas.webp" },
  { id_departemen: 6, nama_departemen: "Media & Komunikasi", logo_departemen: "/assets/kabinet/advayaCita/logo/logoMedkominfo.webp" },
  { id_departemen: 7, nama_departemen: "Minat & Bakat", logo_departemen: "/assets/kabinet/advayaCita/logo/logoMikat.webp" },
  { id_departemen: 8, nama_departemen: "PSDM", logo_departemen: "/assets/kabinet/advayaCita/logo/logoPsdm.webp" },
  { id_departemen: 9, nama_departemen: "Sosial Masyarakat", logo_departemen: "/assets/kabinet/advayaCita/logo/logoSosmas.webp" },
  { id_departemen: 10, nama_departemen: "Internal", logo_departemen: "/assets/kabinet/advayaCita/logo/logoInternal.webp" },
];

const scroll_src = "/assets/kabinet/advayaCita/components/bgTulisanDepartemen.svg";

export default function DepartemenListSection({ data, kabinetId }: Props) {
  const params = useParams();
  const resolvedKabinetId = kabinetId ?? (params?.kabinetId as string) ?? "1";
  const items = data?.length ? data : default_departemen;

  const desktopRows: DepartemenListItem[][] = [];
  for (let i = 0; i < items.length; i += 3) {
    desktopRows.push(items.slice(i, i + 3));
  }

  return (
    <section
      className="@container relative w-full overflow-hidden pt-14 pb-16 [--u:1px] md:pt-20 md:pb-[281px] lg:pt-[calc(80*var(--u))] lg:pb-[calc(281*var(--u))] lg:[--u:calc(100cqw/1280)]"
      style={{
        backgroundColor: "var(--kabinet-departemen-bg, #F0D7CB)",
      }}
    >
      <div className="hidden md:block">
        <StainTexture />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 lg:max-w-none">
        <div className="relative mb-10 flex w-[230px] items-center justify-center sm:w-[280px] md:mb-16 md:h-[120px] md:w-[644px] lg:mb-[calc(64*var(--u))] lg:h-[calc(120*var(--u))] lg:w-[calc(644*var(--u))]">
          <Image
            src={scroll_src}
            alt=""
            aria-hidden
            width={644}
            height={120}
            draggable={false}
            className="pointer-events-none h-full w-full select-none object-contain"
          />
          <h2
            className="absolute inset-0 flex items-center justify-center pb-1 font-[family-name:var(--font-heading)] text-[28px] leading-normal font-bold tracking-normal bg-clip-text text-transparent md:display5 lg:text-[length:calc(56*var(--u))]"
            style={{
              backgroundImage: "linear-gradient(180deg, #FFFBF7 0%, #F6C59E 100%)",
            }}
          >
            Departemen
          </h2>
        </div>

        <div className="grid w-full max-w-[272px] grid-cols-2 justify-items-center gap-6 md:hidden">
          {items.map((dept, idx) => {
            const href = `/kabinet/${resolvedKabinetId}/${dept.id_departemen}`;
            const isOddLast = items.length % 2 === 1 && idx === items.length - 1;
            return (
              <Link
                key={dept.id_departemen}
                href={href}
                aria-label={dept.nama_departemen}
                className={`flex h-[120px] w-[120px] items-center justify-center rounded-full bg-[#FCF5F1] p-5 shadow-[0_10px_24px_rgba(77,44,69,0.14)] transition active:scale-95 ${isOddLast ? "col-span-2" : ""
                  }`}
              >
                {dept.logo_departemen ? (
                  <Image
                    src={dept.logo_departemen}
                    alt={dept.nama_departemen}
                    width={120}
                    height={120}
                    draggable={false}
                    className="pointer-events-none h-full w-full select-none object-contain"
                  />
                ) : (
                  <span className="text-center text-xs font-semibold text-[#5E3A4D]">
                    {dept.nama_departemen}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden w-full flex-col items-center gap-12 md:flex lg:gap-[calc(48*var(--u))]">
          {desktopRows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className="flex w-full flex-nowrap items-center justify-center gap-8 lg:gap-[calc(48*var(--u))]"
            >
              {row.map((dept) => {
                const href = `/kabinet/${resolvedKabinetId}/${dept.id_departemen}`;
                return (
                  <Link
                    key={dept.id_departemen}
                    href={href}
                    aria-label={dept.nama_departemen}
                    className="group relative flex h-[240px] w-[240px] shrink-0 items-center justify-start lg:h-[calc(240*var(--u))] lg:w-[calc(240*var(--u))] overflow-hidden rounded-full bg-[#FCF5F1] shadow-[0_10px_24px_rgba(77,44,69,0.14)] transition-[width] duration-300 ease-out hover:w-[480px] lg:hover:w-[calc(480*var(--u))]"
                  >
                    <div className="flex h-[240px] w-[240px] shrink-0 items-center justify-center p-10 lg:h-[calc(240*var(--u))] lg:w-[calc(240*var(--u))] lg:p-[calc(40*var(--u))] transition-[width,padding] duration-300 ease-out group-hover:w-[210px] group-hover:pr-3 group-hover:pl-8 lg:group-hover:w-[calc(210*var(--u))] lg:group-hover:pr-[calc(12*var(--u))] lg:group-hover:pl-[calc(32*var(--u))]">
                      {dept.logo_departemen ? (
                        <Image
                          src={dept.logo_departemen}
                          alt={dept.nama_departemen}
                          width={240}
                          height={240}
                          draggable={false}
                          className="pointer-events-none h-full w-full select-none object-contain transition-transform duration-300 ease-out group-hover:scale-95"
                        />
                      ) : (
                        <span className="text-sm font-semibold text-[#5E3A4D]">
                          {dept.nama_departemen}
                        </span>
                      )}
                    </div>

                    <div className="flex w-[250px] shrink-0 flex-col items-start justify-center pr-8 lg:w-[calc(250*var(--u))] lg:pr-[calc(32*var(--u))] opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
                      <p className="mb-2.5 line-clamp-3 bg-clip-text text-[26px] lg:mb-[calc(10*var(--u))] lg:text-[length:calc(26*var(--u))] leading-[1.08] font-bold tracking-normal text-transparent"
                        style={{
                          backgroundImage:
                            "var(--gradient, linear-gradient(180deg, #F07E48 0%, #945739 100%))",
                        }}
                      >
                        {dept.nama_departemen}
                      </p>
                      <span
                        className="inline-flex h-[45px] items-center justify-center rounded-xl px-[18px] py-[9px] text-sm lg:h-[calc(45*var(--u))] lg:rounded-[calc(12*var(--u))] lg:px-[calc(18*var(--u))] lg:py-[calc(9*var(--u))] lg:text-[length:calc(14*var(--u))] font-medium whitespace-nowrap shadow-sm"
                        style={{
                          backgroundColor: "var(--color-primary-brown-normal, #E96424)",
                          color: "var(--color-blue-light-hover, #DEEFFD)",
                        }}
                      >
                        Lanjut Jelajahi
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
