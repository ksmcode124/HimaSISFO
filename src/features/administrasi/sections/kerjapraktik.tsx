import React from "react";
import { StepCard } from "../components/stepCard";
import { get_administrasi_by_slug } from "../services/administrasi";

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
              const hasLinks = Boolean(step.links && step.links.length > 0);

              return (
                <div key={step.number} className="flex w-full justify-center">
                  <StepCard
                    number={step.number}
                    className="h-full"
                    title={
                      hasLinks ? (
                        <div className="flex items-center justify-between gap-1.5 sm:gap-2.5 lg:gap-3">
                          <span>{step.title}</span>
                          <div className="flex shrink-0 flex-col gap-1 sm:gap-1.5">
                            {step.links!.map((link, linkIdx) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={link.label}
                                aria-label={link.label}
                                className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gradient-to-b from-[#F9D45C] to-[#D99B1E] text-[6px] font-bold text-[#432A41] shadow-sm transition-transform hover:scale-110 sm:h-5 sm:w-5 sm:text-[9px] lg:h-6 lg:w-6 lg:text-[11px]"
                              >
                                {step.links!.length > 1 ? linkIdx + 1 : "↗"}
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : (
                        step.title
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
