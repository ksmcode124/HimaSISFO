"use client";

import React from "react";
import {
  daftar_sidang_ta_data,
  type administrasi_link,
} from "@/features/administrasi/data/mockAdministrasi";
import { StepCard } from "@/features/administrasi/components/stepCard";

type SyaratGroup = {
  heading: string;
  intro?: string;
  items: string[];
  badges?: administrasi_link[];
};

const KEYWORD_SPLIT_RE =
  /(SP\.02|SP\.06|S\.06|Template Kurikulum 2019\s*\/\s*Template Kurikulum 2021|Template Kurikulum 2019|Template Kurikulum 2021|Template Jurnal|Template|SI-UKT|SITASI|)/gi;
const KEYWORD_EXACT_RE =
  /^(SP\.02|SP\.06|S\.06|Template Kurikulum 2019\s*\/\s*Template Kurikulum 2021|Template Kurikulum 2019|Template Kurikulum 2021|Template Jurnal|Template|SI-UKT|SITASI|)$/i;

const PUNCT_SPLIT_RE = /(\s*[;.)]\s*|\))/g;
const PUNCT_EXACT_RE = /^(\s*[;.)]\s*|\))$/;

const STEP_CARD_CLASS =
  "w-[160.6881866455078px] h-[58.09233856201172px] opacity-100 shadow-none lg:h-[calc(155*var(--u))] lg:w-full lg:max-w-[calc(490*var(--u))] lg:shadow-none";

const STEP_TITLE_BOX: Record<string, string> = {
  "01": "w-[98px] min-h-[24px] mx-auto my-auto gap-[3.06px] lg:w-[calc(278*var(--u))] lg:min-h-[calc(72*var(--u))] lg:gap-[calc(9*var(--u))] text-[#000000]",
  "02": "w-[94px] min-h-[16px] mx-auto my-auto lg:w-[calc(252*var(--u))] lg:min-h-[calc(48*var(--u))] text-[#000000]",
  "03": "w-[92px] min-h-[16px] mx-auto my-auto gap-[3.06px] lg:w-[calc(230*var(--u))] lg:min-h-[calc(48*var(--u))] lg:gap-[calc(9*var(--u))] text-[#432A41]",
  "04": "w-[98px] min-h-[34px] mx-auto my-auto lg:w-[calc(275*var(--u))] lg:min-h-[calc(105*var(--u))] text-[#432A41]",
};

function getBadgeSizeClass(label: string) {
  const isWide = /kurikulum/i.test(label);
  return isWide
    ? "w-[54px] h-[15px] lg:w-[calc(144.24*var(--u))] lg:h-[calc(44.87*var(--u))]"
    : "w-[33px] h-[15px] lg:w-[calc(121.55*var(--u))] lg:h-[calc(44.87*var(--u))]";
}

function getBadgeLabelClass(label: string) {
  const isWide = /kurikulum/i.test(label);
  return isWide
    ? "min-w-[45px] min-h-[9px] px-0.5 text-[5px] font-bold leading-none text-center text-[#FDF0E9] whitespace-nowrap opacity-100 lg:w-auto lg:min-h-0 lg:px-0 lg:text-[length:calc(11*var(--u))] lg:font-semibold lg:text-white"
    : "min-w-[26.86237907409668px] min-h-[8.8421049118042px] px-0.5 text-[5px] font-bold leading-none text-center text-[#FDF0E9] whitespace-nowrap opacity-100 lg:w-auto lg:min-h-0 lg:px-0 lg:text-[length:calc(11*var(--u))] lg:font-semibold lg:text-white";
}

function PillBadge({ label, href }: administrasi_link) {
  const pill = (
    <span
      style={{
        border: "1.5px solid transparent",
        backgroundImage:
          "linear-gradient(180deg, #E58A4B 0%, #A8521E 100%), linear-gradient(180deg, #FDF0E9 15.83%, #F6B17F 77.71%)",
        backgroundOrigin: "padding-box, border-box",
        backgroundClip: "padding-box, border-box",
      }}
      className={`inline-flex shrink-0 items-center justify-center rounded-[8px] px-1 align-middle font-['Poppins',sans-serif] leading-none opacity-100 shadow-[0px_1px_2px_rgba(0,0,0,0.25)] transition-transform duration-150 hover:scale-105 active:scale-95 lg:rounded-[calc(19.23*var(--u))] lg:border-[calc(3.21*var(--u))] lg:px-[calc(12*var(--u))] lg:shadow-[0px_2px_4px_rgba(0,0,0,0.25)] ${getBadgeSizeClass(label)}`}
    >
      <span
        className={`flex items-center justify-center tracking-normal ${getBadgeLabelClass(label)}`}
      >
        {label}
      </span>
    </span>
  );

  if (!href || href === "#") return pill;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex shrink-0 items-center align-middle"
      onClick={(e) => e.stopPropagation()}
    >
      {pill}
    </a>
  );
}

function formatRichText(
  text: string,
  options?: { underlineMatch?: boolean; variant?: "left" | "right" }
) {
  const underlineMatch = options?.underlineMatch ?? false;
  const variant = options?.variant ?? "left";
  const punctLeadingClass =
    variant === "right"
      ? "leading-[10px] lg:leading-[1.35]"
      : "leading-none lg:leading-[1.35]";

  return text.split(KEYWORD_SPLIT_RE).map((part, idx) => {
    if (!part) return null;
    if (KEYWORD_EXACT_RE.test(part)) {
      return (
        <strong
          key={idx}
          className={`font-bold ${underlineMatch ? "underline decoration-solid" : ""}`}
        >
          {part}
        </strong>
      );
    }

    return part.split(PUNCT_SPLIT_RE).map((seg, sIdx) => {
      if (!seg) return null;
      if (PUNCT_EXACT_RE.test(seg)) {
        return (
          <span
            key={`${idx}-${sIdx}`}
            className={`font-normal ${punctLeadingClass}`}
          >
            {seg}
          </span>
        );
      }
      return (
        <span key={`${idx}-${sIdx}`} className="font-medium">
          {seg}
        </span>
      );
    });
  });
}

function SyaratColumn({
  group,
  variant = "left",
  className = "",
}: {
  group: SyaratGroup;
  variant?: "left" | "right";
  className?: string;
}) {
  const itemLeadingClass =
    variant === "right"
      ? "leading-[10px] lg:leading-[1.35]"
      : "leading-none lg:leading-[1.35]";

  return (
    <div
      className={`flex flex-col text-left font-['Poppins',sans-serif] text-[#432A41] ${className}`}
    >
      <h3 className="flex items-center text-[7px] font-bold uppercase leading-none tracking-normal lg:text-[length:calc(24*var(--u))] lg:font-extrabold lg:leading-[1.2]">
        <strong>{group.heading}</strong>
      </h3>

      {group.intro && (
        <p className="mt-1 flex items-center text-[7px] font-medium leading-none tracking-normal lg:mt-[calc(8*var(--u))] lg:text-[length:calc(24*var(--u))] lg:leading-[1.35]">
          <span>{group.intro}</span>
        </p>
      )}

      <ul
        className={`mt-1 list-disc pl-2.5 text-[7px] font-medium tracking-normal lg:mt-[calc(12*var(--u))] lg:space-y-[calc(12*var(--u))] lg:pl-[calc(24*var(--u))] lg:text-[length:calc(24*var(--u))] lg:leading-[1.35] ${
          variant === "right"
            ? "space-y-1.5 leading-[12px]"
            : "space-y-1 leading-none"
        }`}
      >
        {group.items.map((item, idx) => (
          <li key={idx} className={`align-middle ${itemLeadingClass}`}>
            {formatRichText(item, { variant })}
          </li>
        ))}
      </ul>

      {group.badges && group.badges.length > 0 && (
        <div
          className={`mt-2 flex flex-nowrap items-center lg:mt-[calc(20*var(--u))] lg:flex-wrap lg:gap-[calc(16.27*var(--u))] ${
            variant === "right" ? "gap-[6px]" : "gap-[7px]"
          }`}
        >
          {group.badges.map((badge, idx) => (
            <PillBadge key={`${badge.label}-${idx}`} {...badge} />
          ))}
        </div>
      )}
    </div>
  );
}

function renderStepTitle(stepNumber: string, title: string) {
  const normalized = stepNumber.padStart(2, "0");
  const boxClass = STEP_TITLE_BOX[normalized] ?? "text-[#432A41]";

  return (
    <span
      className={`flex h-full flex-col items-center justify-center text-left font-['Poppins',sans-serif] text-[5.44px] font-medium uppercase leading-[1.25] tracking-normal opacity-100 lg:items-start lg:text-[length:calc(15*var(--u))] lg:leading-[1.25] ${boxClass}`}
    >
      <span className="w-full break-words">
        {formatRichText(title, { underlineMatch: false })}
      </span>
    </span>
  );
}

export default function DaftarSidangTugasAkhir() {
  const data = daftar_sidang_ta_data;
  const subItems = data.steps[2]?.sub_items ?? [];
  const stepLinks = data.steps[2]?.links ?? [];

  const berkasAdmin: SyaratGroup = {
    heading: "BERKAS ADMINISTRASI",
    intro:
      "Pendaftaran sidang Tugas Akhir dapat diajukan setelah mahasiswa menyiapkan berkas, sebagai berikut:",
    items: [
      "4 eksemplar naskah tugas akhir;",
      ...(subItems[1] ? [`${subItems[1]};`] : []),
    ],
  };

  const syaratAkademik: SyaratGroup = {
    heading: "SYARAT AKADEMIK",
    items: [
      ...(subItems[3] ? [`${subItems[3]};`] : []),
      ...(subItems[4] ? [`${subItems[4]};`] : []),
      ...(subItems[2] ? [`${subItems[2]}.`] : []),
    ],
    badges: [
      {
        label: "Kurikulum 2019",
        href:
          stepLinks.find((l) => l.label.toLowerCase().includes("2019"))?.href ??
          "#",
      },
      {
        label: "Kurikulum 2021",
        href:
          stepLinks.find((l) => l.label.toLowerCase().includes("2021"))?.href ??
          "#",
      },
    ],
  };

  const kelengkapan: SyaratGroup = {
    heading: "KELENGKAPAN",
    items: [
      ...(subItems[5] ? [`${subItems[5]};`] : []),
      ...(subItems[6] ? [`${subItems[6]};`] : []),
      ...(subItems[7] ? [`${subItems[7]};`] : []),
      ...(subItems[8] ? [`${subItems[8]}; serta`] : []),
      ...(subItems[9] ? [`${subItems[9]}.`] : []),
    ],
    badges: [
      {
        label: "SP.02",
        href:
          stepLinks.find((l) => l.label.toUpperCase().includes("SP.02"))?.href ??
          "#",
      },
      {
        label: "SP.06",
        href:
          stepLinks.find((l) => l.label.toUpperCase().includes("06"))?.href ??
          "#",
      },
      {
        label: "Template",
        href:
          stepLinks.find((l) => l.label.toUpperCase().includes("JURNAL"))
            ?.href ?? "#",
      },
      {
        label: "SITASI",
        href: data.steps[0]?.links?.[0]?.href ?? "#",
      },
    ],
  };

  const displaySteps = data.steps;

  return (
    <section
      id={data.slug}
      className="@container relative z-10 -mt-9 w-full overflow-x-clip px-4 pb-8 pt-0 sm:-mt-[60px] sm:px-6 sm:pb-12 [--u:1px] lg:mt-[calc(-200*var(--u))] lg:px-[calc(66*var(--u))] lg:pb-[calc(64*var(--u))] lg:[--u:calc(100cqw/1280)]"
    >
      <div className="mx-auto flex max-w-[1147px] flex-col items-center text-center lg:max-w-[calc(1147*var(--u))]">
        <h1 className="mx-auto flex min-h-[66px] w-[350px] max-w-full items-center justify-center font-['Plus_Jakarta_Sans',sans-serif] text-[26px] font-extrabold uppercase leading-none tracking-normal text-[#51374F] opacity-100 drop-shadow-[1px_2px_2px_rgba(0,0,0,0.35)] sm:min-h-[100px] sm:w-auto sm:max-w-[680px] sm:text-[48px] lg:min-h-[calc(202*var(--u))] lg:max-w-[calc(977*var(--u))] lg:text-[length:calc(80*var(--u))] lg:drop-shadow-[3px_4px_4.5px_rgba(0,0,0,0.35)]">
          {data.title}
        </h1>

        <h2 className="mx-auto mt-2.5 flex min-h-[17px] w-[350px] max-w-full items-center justify-center font-['Plus_Jakarta_Sans',sans-serif] text-[13.59px] font-bold uppercase leading-none tracking-normal text-[#51374F] opacity-100 drop-shadow-[1px_1.5px_2px_rgba(0,0,0,0.35)] sm:min-h-[36px] sm:w-auto sm:max-w-[680px] sm:text-[22px] lg:mt-[calc(28*var(--u))] lg:min-h-[calc(50*var(--u))] lg:max-w-[calc(1120.28*var(--u))] lg:text-[length:calc(40*var(--u))] lg:drop-shadow-[3.26px_4.35px_4.89px_rgba(0,0,0,0.35)]">
          APA SAJA SYARAT DAFTAR SIDANG TUGAS AKHIR?
        </h2>
      </div>

      <div className="mx-auto mt-4 flex min-h-0 w-[356px] max-w-full flex-row items-start justify-between gap-x-2 opacity-100 sm:mt-5 sm:grid sm:w-full sm:max-w-[720px] sm:grid-cols-2 sm:gap-x-8 lg:mt-[calc(32*var(--u))] lg:grid lg:max-w-[calc(1147*var(--u))] lg:grid-cols-2 lg:justify-between lg:gap-x-[calc(40*var(--u))]">
        <div className="flex min-h-0 w-[170px] shrink-0 flex-col gap-2 sm:w-auto sm:shrink lg:min-h-[calc(672.17*var(--u))] lg:w-[calc(544.13*var(--u))] lg:gap-[calc(28*var(--u))]">
          <SyaratColumn group={berkasAdmin} variant="left" />
          <SyaratColumn group={syaratAkademik} variant="left" />
        </div>

        <div className="flex min-h-0 w-[170px] shrink-0 flex-col sm:w-auto sm:shrink lg:min-h-[calc(640.16*var(--u))] lg:w-[calc(544.13*var(--u))]">
          <SyaratColumn group={kelengkapan} variant="right" />
        </div>
      </div>

      <div className="mx-auto mt-3 w-[349.68817138671875px] max-w-full opacity-100 sm:mt-10 sm:w-full sm:max-w-[720px] lg:mt-[calc(56*var(--u))] lg:max-w-[calc(1080*var(--u))]">
        <h2 className="mx-auto mb-2 flex min-h-[17px] w-[318.6585388183594px] max-w-full items-center justify-center text-center font-['Plus_Jakarta_Sans',sans-serif] text-[13.59px] font-bold uppercase leading-none tracking-normal text-[#51374F] opacity-100 [filter:drop-shadow(3px_4px_4.5px_#00000059)] sm:mb-6 sm:min-h-0 sm:w-auto sm:font-['Poppins',sans-serif] sm:text-[28px] sm:text-[#432A41] lg:mb-[calc(40*var(--u))] lg:text-[length:calc(44*var(--u))] lg:[filter:drop-shadow(3px_4px_4.5px_#00000059)]">
          ALUR PENGAJUAN
        </h2>

        <div className="mx-auto grid w-full grid-cols-2 items-center justify-items-center gap-x-[28.31px] gap-y-[26.15px] sm:max-w-[720px] sm:gap-x-8 sm:gap-y-8 lg:max-w-[calc(1080*var(--u))] lg:gap-x-[calc(48*var(--u))] lg:gap-y-[calc(40*var(--u))]">
          {displaySteps.map((step) => (
            <StepCard
              key={step.number}
              number={step.number}
              title={renderStepTitle(step.number, step.title)}
              className={STEP_CARD_CLASS}
            />
          ))}
        </div>
      </div>
    </section>
  );
}