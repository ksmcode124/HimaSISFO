import React from "react";
import Image from "next/image";
import { StepCard } from "../components/stepCard";
import { get_administrasi_by_slug } from "../services/administrasi";

const STEP_EMBLEMS: Record<string, string[]> = {
  "02": [
    "/assets/administrasi/emblem-1.png",
    "/assets/administrasi/emblem-2.png",
  ],
  "03": ["/assets/administrasi/emblem-sadewa.png"],
};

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
      className="relative z-10 -mt-9 w-full px-4 pb-8 pt-0 sm:-mt-[60px] sm:px-6 sm:pb-12 lg:-mt-[100px] lg:px-8 lg:pb-16"
    >
      <div className="mx-auto flex w-full max-w-[342px] flex-col items-center sm:max-w-[660px] lg:max-w-[1055px]">
        <h2 className="font-heading text-center text-[28px] font-extrabold uppercase leading-tight tracking-tight text-[#51374F] drop-shadow-[3px_4px_4.5px_rgba(0,0,0,0.35)] sm:text-5xl lg:display2 lg:leading-tight">
          {data.title}
        </h2>

        <h3 className="mt-4 font-heading text-center text-[13px] font-bold uppercase leading-snug tracking-[0.6px] text-[#1A1A1A] sm:mt-8 sm:text-xl lg:mt-14 lg:text-[32px] lg:leading-[16px]">
          ALUR PENGAJUAN
        </h3>

        {steps.length > 0 && (
          <div className="mt-5 grid w-full grid-cols-2 items-stretch gap-x-3 gap-y-3.5 sm:mt-8 sm:gap-x-6 sm:gap-y-6 lg:mt-14 lg:gap-x-[109px] lg:gap-y-10">
            {steps.map((step) => {
              const emblems = STEP_EMBLEMS[step.number];
              const links = step.links ?? [];
              const showEmblems = Boolean(emblems && links.length > 0);

              return (
                <div key={step.number} className="flex w-full justify-center">
                  <StepCard
                    number={step.number}
                    className="h-full"
                    title={
                      showEmblems ? (
                        <div className="flex items-center justify-between gap-1 sm:gap-2 lg:gap-2.5">
                          <span className="flex-1 text-center">
                            {renderStepTitle(step.number, step.title)}
                          </span>
                          <div className="flex shrink-0 flex-col gap-0.5 sm:gap-1">
                            {links.map((link, idx) => {
                              const iconSrc = emblems?.[idx];
                              if (!iconSrc) return null;

                              return (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title={link.label}
                                  aria-label={link.label}
                                  className="block h-5 w-5 transition-transform hover:scale-110 sm:h-7 sm:w-7 lg:h-9 lg:w-9"
                                >
                                  <Image
                                    src={iconSrc}
                                    alt={link.label}
                                    width={36}
                                    height={36}
                                    className="h-full w-full object-contain"
                                  />
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        <div className="text-center">
                          {renderStepTitle(step.number, step.title)}
                        </div>
                      )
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
