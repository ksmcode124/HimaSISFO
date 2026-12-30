"use client";

import React from "react";
import Image from "next/image";
import { surat_keterangan_data } from "@/features/administrasi/data/mockAdministrasi";
import { StepCard } from "@/features/administrasi/components/stepCard";

const PC_TEXT_BOX: Record<string, string> = {
  "1": "lg:w-full lg:max-w-[calc(300*var(--u))] lg:min-h-[calc(49*var(--u))] lg:pl-[calc(24*var(--u))] lg:pr-[calc(16*var(--u))]",
  "2": "lg:w-full lg:max-w-[calc(310*var(--u))] lg:min-h-[calc(44*var(--u))] lg:pl-[calc(24*var(--u))] lg:pr-[calc(16*var(--u))]",
  "3": "lg:w-full lg:max-w-[calc(310*var(--u))] lg:min-h-[calc(96*var(--u))] lg:pl-[calc(24*var(--u))] lg:pr-[calc(16*var(--u))]",
  "4": "lg:w-full lg:max-w-[calc(315*var(--u))] lg:min-h-[calc(64*var(--u))] lg:pl-[calc(24*var(--u))] lg:pr-[calc(48*var(--u))]",
  "5": "lg:w-full lg:max-w-[calc(315*var(--u))] lg:min-h-[calc(96*var(--u))] lg:pl-[calc(16*var(--u))] lg:pr-[calc(12*var(--u))]",
};

const PC_CARD_BOX: Record<string, string> = {
  "1": "lg:w-[calc(473*var(--u))] lg:h-[calc(171*var(--u))] lg:justify-self-start",
  "2": "lg:w-[calc(473*var(--u))] lg:h-[calc(171*var(--u))] lg:justify-self-end",
  "3": "lg:w-[calc(473*var(--u))] lg:h-[calc(171*var(--u))] lg:justify-self-start",
  "4": "lg:w-[calc(473*var(--u))] lg:h-[calc(171*var(--u))] lg:justify-self-end",
  "5": "col-span-2 lg:w-[calc(473*var(--u))] lg:h-[calc(171*var(--u))] justify-self-center",
};

const SADEWA_EMBLEM_SRC = "/assets/administrasi/emblem-sadewa.webp";
const SIUKT_ICON_SRC = "/assets/administrasi/siukt.webp";
const SPOTTING_SVG = "/assets/administrasi/Spotting.svg";

function renderStepTitle(stepNumber: string, title: string) {
  const stepKey = stepNumber.replace(/^0+/, "") || stepNumber;
  const displayTitle =
    stepKey === "4" && !/atau\s+sadewa/i.test(title)
      ? `${title} ATAU SADEWA`
      : title;

  return (
    <span
      className={`block w-full select-none text-center align-middle font-['Poppins',sans-serif] font-medium uppercase tracking-normal lg:flex lg:flex-col lg:justify-center lg:text-left lg:text-[length:calc(15*var(--u))] lg:leading-[1.25] ${
        stepKey === "4"
          ? "pl-2 pr-6 text-[5.5px] leading-[1.2] sm:pl-3 sm:pr-8 sm:text-[10px] sm:leading-[1.2]"
          : "text-[7px] leading-none sm:leading-[1.2]"
      } ${PC_TEXT_BOX[stepKey] ?? ""}`}
    >
      <span className="w-full break-words">
        {displayTitle.split(/(SI-UKT ATAU SADEWA|SADEWA|SI-UKT)/gi).map((part, i) =>
          ["SI-UKT ATAU SADEWA", "SADEWA", "SI-UKT"].includes(part.toUpperCase()) ? (
            <span key={i} className="font-bold">
              {part}
            </span>
          ) : (
            <React.Fragment key={i}>{part}</React.Fragment>
          )
        )}
      </span>
    </span>
  );
}

export default function SuratKeteranganAktif() {
  const data = surat_keterangan_data;
  const keperluan = data.steps[2]?.sub_items ?? [];
  const half = Math.ceil(keperluan.length / 2);

  return (
    <section className="@container relative z-10 -mt-9 w-full overflow-x-clip px-4 pb-10 pt-0 sm:-mt-[60px] sm:px-8 sm:pb-14 lg:-mt-[calc(200*var(--u))] lg:px-[calc(48*var(--u))] lg:pb-[calc(80*var(--u))] [--u:1px] lg:[--u:calc(100cqw/1280)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden select-none lg:block"
      >
        <img
          src={SPOTTING_SVG}
          alt=""
          className="absolute -left-[calc(670*var(--u))] top-[calc(1200*var(--u))] h-[calc(349.49*var(--u))] w-[calc(3027*var(--u))] rotate-0 opacity-20"
        />
        <img
          src={SPOTTING_SVG}
          alt=""
          className="absolute left-[calc(1090*var(--u))] top-[calc(900*var(--u))] h-[calc(249.49*var(--u))] w-[calc(1027*var(--u))] -scale-x-100 opacity-20"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1079px] lg:max-w-[calc(1079*var(--u))] flex-col items-center text-center">
        <h1 className="mx-auto flex min-h-[66px] w-full max-w-[350px] items-center justify-center font-['Plus_Jakarta_Sans',sans-serif] text-[28px] font-extrabold uppercase leading-none tracking-normal text-center text-[#51374F] drop-shadow-[1.02px_1.36px_1.53px_rgba(0,0,0,0.35)] sm:min-h-[100px] sm:max-w-[650px] sm:text-[52px] lg:min-h-[calc(202*var(--u))] lg:max-w-[calc(938*var(--u))] lg:text-[length:calc(80*var(--u))] lg:drop-shadow-[3px_4px_4.5px_rgba(0,0,0,0.35)]">
          {data.title}
        </h1>

        <p className="mx-auto mt-4 flex min-h-[131px] w-full max-w-[350px] items-center justify-center align-middle font-['Poppins',sans-serif] text-[15px] font-medium leading-none tracking-normal text-center text-[#432A41] sm:max-w-[680px] lg:mt-[calc(24*var(--u))] lg:min-h-[calc(119*var(--u))] lg:max-w-[calc(1079*var(--u))] lg:text-[length:calc(24*var(--u))]">
          <span>
            Surat Keterangan Aktif Kuliah adalah surat resmi dari kampus yang
            menyatakan Anda masih berstatus mahasiswa aktif.
            <br />
            Surat ini bisa diajukan untuk keperluan sebagai berikut:
          </span>
        </p>

        <div className="mx-auto mt-4 grid h-[88px] w-full max-w-[350px] grid-cols-[194fr_129fr] items-center gap-x-[27px] text-left font-['Poppins',sans-serif] text-[11px] font-semibold leading-none text-[#432A41] opacity-100 sm:h-auto sm:min-h-[88px] sm:max-w-[680px] lg:mt-[calc(24*var(--u))] lg:min-h-[calc(118*var(--u))] lg:max-w-[calc(1040*var(--u))] lg:grid-cols-[1fr_calc(383*var(--u))] lg:gap-x-[calc(40*var(--u))] lg:text-[length:calc(24*var(--u))]">
          {[keperluan.slice(0, half), keperluan.slice(half)].map((col, colIdx) => (
            <div key={colIdx} className="flex h-full flex-col justify-between gap-y-2 lg:gap-y-[calc(12*var(--u))]">
              {col.map((item, idx) => {
                const num = colIdx === 0 ? idx + 1 : half + idx + 1;
                return (
                  <div key={num} className="flex items-start gap-x-1.5 lg:gap-x-[calc(6*var(--u))]">
                    <span>{num}.</span>
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <h2 className="relative z-10 mx-auto mt-10 mb-7 flex min-h-[30.94px] w-[148.59px] items-center justify-center text-center align-middle font-['Poppins',sans-serif] text-[16px] font-bold leading-none text-[#432A41] sm:min-h-[48px] sm:w-auto sm:max-w-[400px] sm:text-[32px] lg:mt-[calc(64*var(--u))] lg:mb-[calc(40*var(--u))] lg:min-h-[calc(91*var(--u))] lg:max-w-[calc(437*var(--u))] lg:text-[length:calc(48*var(--u))]">
        Alur Pengajuan
      </h2>

      <div className="relative z-10 mx-auto grid w-full max-w-[350px] grid-cols-2 items-center justify-items-center gap-x-3 gap-y-4 sm:max-w-[720px] sm:gap-x-8 sm:gap-y-8 lg:min-h-[calc(607*var(--u))] lg:max-w-[calc(1147*var(--u))] lg:gap-x-[calc(120*var(--u))] lg:gap-y-[calc(47*var(--u))]">
        {data.steps.map((step, index) => {
          const stepKey = step.number.replace(/^0+/, "") || step.number;
          const links = step.links ?? [];
          const sadewaLink =
            links.find((l) => l.label.toUpperCase() === "SADEWA") ??
            data.steps[0]?.links?.[0];
          const siuktLink =
            links.find((l) => l.label.toUpperCase() === "SI-UKT") ??
            data.steps[3]?.links?.[0];

          return (
            <StepCard
              key={step.number}
              number={step.number}
              title={renderStepTitle(step.number, step.title)}
              className={
                PC_CARD_BOX[stepKey] ??
                (index === data.steps.length - 1
                  ? "col-span-2 justify-self-center"
                  : "justify-self-center")
              }
              badge={
                stepKey === "1" && sadewaLink ? (
                  <a
                    href={sadewaLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={sadewaLink.label}
                    aria-label={sadewaLink.label}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-[4.69px] top-[3.75px] z-20 flex h-[13px] w-[13px] items-center justify-center overflow-hidden rounded-full border border-[#F6B17F] bg-gradient-to-b from-[#F5B93D] to-[#D98A2B] shadow-[1px_0_6px_1px_#FEEE06] sm:right-[9px] sm:top-[7px] sm:h-[24px] sm:w-[24px] lg:right-[calc(14*var(--u))] lg:top-[calc(10*var(--u))] lg:h-[calc(36*var(--u))] lg:w-[calc(36*var(--u))] lg:shadow-[1px_0_10px_1px_#FEEE06]"
                  >
                    <Image
                      src={SADEWA_EMBLEM_SRC}
                      alt={sadewaLink.label}
                      width={144}
                      height={144}
                      className="h-full w-full scale-[1.52] object-contain mix-blend-multiply contrast-125"
                    />
                  </a>
                ) : stepKey === "4" ? (
                  <div className="absolute inset-y-0 right-2 z-20 my-auto flex flex-col items-center justify-center gap-[4px] sm:right-[9px] sm:gap-[7px] lg:right-[calc(12*var(--u))] lg:gap-[calc(8*var(--u))]">
                    {sadewaLink && (
                      <a
                        href={sadewaLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={sadewaLink.label}
                        aria-label={sadewaLink.label}
                        onClick={(e) => e.stopPropagation()}
                        className="flex h-[15px] w-[15px] items-center justify-center overflow-hidden rounded-full border border-[#F6B17F] bg-gradient-to-b from-[#F5B93D] to-[#D98A2B] shadow-[1px_0_6px_1px_#FEEE06] transition-transform duration-150 hover:scale-105 active:scale-95 sm:h-[22px] sm:w-[22px] lg:h-[calc(32*var(--u))] lg:w-[calc(32*var(--u))] lg:shadow-[1px_0_10px_1px_#FEEE06]"
                      >
                        <Image
                          src={SADEWA_EMBLEM_SRC}
                          alt={sadewaLink.label}
                          width={144}
                          height={144}
                          className="h-full w-full scale-[1.52] object-contain mix-blend-multiply contrast-125"
                        />
                      </a>
                    )}
                    {siuktLink && (
                      <a
                        href={siuktLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={siuktLink.label}
                        aria-label={siuktLink.label}
                        onClick={(e) => e.stopPropagation()}
                        className="flex h-[15px] w-[15px] items-center justify-center overflow-hidden rounded-full border border-[#F7C59F] bg-gradient-to-br from-[#F6B956] via-[#E89B3C] to-[#C9762C] shadow-[1px_0_6px_1px_#FEEE06] transition-transform duration-150 hover:scale-105 active:scale-95 sm:h-[22px] sm:w-[22px] lg:h-[calc(32*var(--u))] lg:w-[calc(32*var(--u))] lg:shadow-[1px_0_10px_1px_#FEEE06]"
                      >
                        <Image
                          src={SIUKT_ICON_SRC}
                          alt={siuktLink.label}
                          width={144}
                          height={144}
                          className="h-full w-full scale-[1.06] object-contain mix-blend-multiply contrast-125"
                        />
                      </a>
                    )}
                  </div>
                ) : undefined
              }
            />
          );
        })}
      </div>
    </section>
  );
}