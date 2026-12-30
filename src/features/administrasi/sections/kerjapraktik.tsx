import React from "react";
import Image from "next/image";
import { StepCard } from "../components/stepCard";
import { get_administrasi_by_slug } from "../services/administrasi";

const SADEWA_EMBLEM_SRC = "/assets/administrasi/emblem-sadewa.webp";

function renderStepTitle(number: string, title: string) {
  if (number === "02") {
    const highlight =
      "SURAT PERNYATAAN PENGAMBILAN MK KP[1], PROPOSAL KP[2],";
    const parts = title.split(highlight);
    if (parts.length === 2) {
      return (
        <>
          {parts[0]}
          <strong className="font-bold">{highlight}</strong>
          {parts[1]}
        </>
      );
    }
  }

  if (number === "03") {
    const parts = title.split("SADEWA");
    if (parts.length === 2) {
      return (
        <>
          {parts[0]}
          <strong className="font-bold">SADEWA</strong>
          {parts[1]}
        </>
      );
    }
  }

  return title;
}

export function KerjaPraktikSection() {
  const data = get_administrasi_by_slug("kerja-praktik");

  if (!data) return null;

  const steps = data.steps ?? [];

  return (
    <section
      id="kerja-praktik"
      className="@container relative z-10 -mt-9 w-full overflow-x-clip px-4 pb-8 pt-0 sm:-mt-[60px] sm:px-6 sm:pb-12 lg:-mt-[calc(200*var(--u))] lg:px-[calc(66*var(--u))] lg:pb-[calc(64*var(--u))] [--u:1px] lg:[--u:calc(100cqw/1280)]"
    >
      {/* Dekorasi Spotting di belakang card (kiri-kanan bergantian sesuai desain) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none"
      >
        <img
          src="/assets/administrasi/Spotting.svg"
          alt=""
          className="absolute left-0 top-[14%] w-[58%] max-w-[740px] lg:max-w-[calc(740*var(--u))] opacity-[0.22]"
        />
        <img
          src="/assets/administrasi/Spotting.svg"
          alt=""
          className="absolute right-0 top-[37%] w-[58%] max-w-[740px] lg:max-w-[calc(740*var(--u))] -scale-x-100 opacity-[0.22]"
        />
        <img
          src="/assets/administrasi/Spotting.svg"
          alt=""
          className="absolute left-0 top-[58%] w-[54%] max-w-[700px] lg:max-w-[calc(700*var(--u))] opacity-[0.22]"
        />
        <img
          src="/assets/administrasi/Spotting.svg"
          alt=""
          className="absolute right-0 top-[80%] w-[58%] max-w-[740px] lg:max-w-[calc(740*var(--u))] -scale-x-100 opacity-[0.22]"
        />
        <img
          src="/assets/administrasi/Spotting.svg"
          alt=""
          className="absolute -bottom-8 left-0 w-[54%] max-w-[700px] lg:max-w-[calc(700*var(--u))] opacity-[0.22] sm:-bottom-14 lg:-bottom-[calc(96*var(--u))]"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[342px] flex-col items-center sm:max-w-[660px] lg:max-w-[calc(1148*var(--u))]">
        <h2 className="font-heading text-center text-[28px] font-extrabold uppercase leading-tight tracking-tight text-[#51374F] drop-shadow-[3px_4px_4.5px_rgba(0,0,0,0.35)] sm:text-5xl lg:display2 lg:text-[length:calc(80*var(--u))] lg:leading-tight">
          {data.title}
        </h2>

        <h3 className="mt-4 font-heading text-center text-[13px] font-bold uppercase leading-snug tracking-[0.6px] text-[#51374F] drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)] sm:mt-8 sm:text-xl lg:mt-[calc(56*var(--u))] lg:text-[length:calc(32*var(--u))] lg:leading-[calc(16*var(--u))]">
          ALUR PENGAJUAN
        </h3>

        {steps.length > 0 && (
          <div className="mt-5 grid w-full grid-cols-2 items-stretch gap-x-3 gap-y-3.5 sm:mt-8 sm:gap-x-6 sm:gap-y-6 lg:mt-[calc(79*var(--u))] lg:gap-x-[calc(202*var(--u))] lg:gap-y-[calc(77*var(--u))]">
            {steps.map((step, index) => {
              const links = step.links ?? [];
              const showEmblems =
                (step.number === "02" || step.number === "03") &&
                links.length > 0;

              return (
                <div
                  key={step.number}
                  className={
                    index % 2 === 0
                      ? "flex w-full justify-center lg:justify-start"
                      : "flex w-full justify-center lg:justify-end"
                  }
                >
                  <StepCard
                    number={step.number}
                    className="sm:h-full"
                    title={
                      <div
                        className={`text-center ${
                          step.number === "02"
                            ? "pr-4 sm:pr-7 lg:pr-[calc(44*var(--u))]"
                            : step.number === "03"
                              ? "pr-3 sm:pr-5 lg:pr-[calc(32*var(--u))]"
                              : ""
                        } ${
                          step.number === "08"
                            ? "text-[4.5px] sm:text-[11px] lg:text-[length:calc(14*var(--u))]"
                            : step.number === "11"
                              ? "lg:text-[length:calc(15*var(--u))]"
                              : step.number === "15"
                                ? "text-[4.5px] sm:text-[11px] lg:text-[length:calc(13*var(--u))]"
                                : ""
                        }`}
                      >
                        {renderStepTitle(step.number, step.title)}
                      </div>
                    }
                    badge={
                      showEmblems ? (
                        step.number === "03" ? (
                          <a
                            href={links[0].href}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={links[0].label}
                            aria-label={links[0].label}
                            className="absolute right-[4.69px] top-[3.75px] z-20 flex h-[13px] w-[13px] items-center justify-center overflow-hidden rounded-full border border-[#F6B17F] bg-gradient-to-b from-[#F5B93D] to-[#D98A2B] shadow-[1px_0_6px_1px_#FEEE06] sm:right-[9px] sm:top-[7px] sm:h-[24px] sm:w-[24px] lg:right-[calc(14*var(--u))] lg:top-[calc(10*var(--u))] lg:h-[calc(36*var(--u))] lg:w-[calc(36*var(--u))] lg:shadow-[1px_0_10px_1px_#FEEE06]"
                          >
                            <Image
                              src={SADEWA_EMBLEM_SRC}
                              alt={links[0].label}
                              width={144}
                              height={144}
                              className="h-full w-full scale-[1.52] object-contain mix-blend-multiply contrast-125"
                            />
                          </a>
                        ) : (
                          <div className="absolute inset-y-0 right-[3.69px] z-20 flex flex-col items-center justify-center gap-[6px] sm:right-[7px] sm:gap-[11px] lg:right-[calc(11*var(--u))] lg:gap-[calc(16*var(--u))]">
                            {links.map((link, idx) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={link.label}
                                aria-label={link.label}
                                className="flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#F6B17F] bg-gradient-to-b from-[#F5B93D] to-[#D98A2B] font-title text-[8px] font-bold leading-none text-[#5C2D12] shadow-[1px_0_6px_1px_#FEEE06] sm:h-[26px] sm:w-[26px] sm:text-[13px] lg:h-[calc(38*var(--u))] lg:w-[calc(38*var(--u))] lg:text-[length:calc(18*var(--u))] lg:shadow-[1px_0_10px_1px_#FEEE06]"
                              >
                                {idx + 1}
                              </a>
                            ))}
                          </div>
                        )
                      ) : undefined
                    }
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default KerjaPraktikSection;
