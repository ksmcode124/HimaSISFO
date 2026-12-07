import React from "react";
import { StepCard } from "../components/stepCard";
import { get_administrasi_by_slug } from "../services/administrasi";

export function YudisiumSection() {
  const data = get_administrasi_by_slug("yudisium-daftar");

  if (!data) return null;

  const persyaratan = data.persyaratan ?? [];
  const steps = data.steps ?? [];

  return (
    <section
      id="yudisium"
      className="relative w-full px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[342px] flex-col items-center sm:max-w-[660px] lg:max-w-[1055px]">
        <h2 className="font-heading text-center text-[28px] font-extrabold uppercase leading-tight tracking-tight text-[#432A41] drop-shadow-[0_3px_4px_rgba(0,0,0,0.22)] sm:text-4xl lg:text-[64px]">
          {data.title}
        </h2>

        {data.subtitle && (
          <h3 className="mt-2 font-title text-center text-[13px] font-bold uppercase tracking-wide text-[#1A1A1A] sm:mt-3 sm:text-lg lg:mt-4 lg:text-[26px]">
            {data.subtitle}
          </h3>
        )}

        {persyaratan.length > 0 && (
          <ol className="mt-5 grid w-full grid-cols-2 gap-x-4 gap-y-3 sm:mt-8 sm:gap-x-8 sm:gap-y-4 lg:mt-12 lg:gap-x-14 lg:gap-y-5">
            {persyaratan.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-1.5 sm:gap-2.5 lg:gap-3"
              >
                <span className="shrink-0 font-title text-[11px] font-normal leading-snug text-[#1A1A1A] sm:text-base lg:text-[22px] lg:leading-tight">
                  {String(index + 1).padStart(2, "0")}.
                </span>
                <p className="font-title text-[7.5px] leading-[1.45] text-[#2B2B2B] sm:text-xs sm:leading-relaxed lg:text-[14px] lg:leading-relaxed">
                  {item}
                </p>
              </li>
            ))}
          </ol>
        )}

        {steps.length > 0 && (
          <div className="mt-7 flex w-full flex-col items-center sm:mt-12 lg:mt-16">
            <h3 className="font-title text-center text-[14px] font-bold tracking-normal text-[#1A1A1A] sm:text-xl lg:text-[28px]">
              Alur Pengajuan Yudisium
            </h3>

            <div className="mt-4 grid w-full grid-cols-2 place-items-center gap-x-3 gap-y-3.5 sm:mt-6 sm:gap-x-6 sm:gap-y-6 lg:mt-10 lg:gap-x-[109px] lg:gap-y-8">
              {steps.map((step, index) => {
                const isCenteredStep =
                  (steps.length === 5 && index === 2) ||
                  (steps.length !== 5 &&
                    steps.length % 2 === 1 &&
                    index === steps.length - 1);

                return (
                  <div
                    key={step.number}
                    className={
                      isCenteredStep
                        ? "col-span-2 flex w-full justify-center"
                        : "flex w-full justify-center"
                    }
                  >
                    <StepCard number={step.number} title={step.title} />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default YudisiumSection;
