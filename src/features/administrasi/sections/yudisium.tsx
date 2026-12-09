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
      className="relative z-10 -mt-9 w-full px-4 pb-8 pt-0 sm:-mt-[60px] sm:px-6 sm:pb-12 lg:-mt-[100px] lg:px-8 lg:pb-16"
    >
      <div className="mx-auto flex w-full max-w-[342px] flex-col items-center sm:max-w-[660px] lg:max-w-[1055px]">
        <h2 className="font-heading text-center text-[28px] font-extrabold uppercase leading-tight tracking-tight text-[#51374F] drop-shadow-[3px_4px_4.5px_rgba(0,0,0,0.35)] sm:text-5xl lg:display2 lg:leading-tight">
          {data.title}
        </h2>

        {data.subtitle && (
          <h3 className="mt-4 font-heading text-center text-[13px] font-bold uppercase leading-snug tracking-[0.6px] text-[#1A1A1A] sm:mt-8 sm:text-xl lg:mt-16 lg:text-[32px] lg:leading-[16px]">
            {data.subtitle}
          </h3>
        )}

        {persyaratan.length > 0 && (
          <ol className="mt-5 grid w-full grid-cols-2 gap-x-4 gap-y-3 sm:mt-8 sm:gap-x-8 sm:gap-y-4 lg:mt-[78px] lg:gap-x-14 lg:gap-y-6">
            {persyaratan.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-1.5 sm:gap-2.5 lg:gap-3"
              >
                <span className="shrink-0 font-epilogue text-[11px] font-bold leading-snug tracking-normal text-[#9E421D] sm:text-base lg:text-[20px] lg:leading-[20px]">
                  {String(index + 1).padStart(2, "0")}.
                </span>
                <p className="font-heading text-[7.5px] font-normal leading-[1.45] tracking-normal text-[#29161E] sm:text-xs sm:leading-relaxed lg:text-[15px] lg:leading-[24.38px]">
                  {item}
                </p>
              </li>
            ))}
          </ol>
        )}

        {steps.length > 0 && (
          <div className="mt-7 flex w-full flex-col items-center sm:mt-12 lg:mt-[83px]">
            <h3 className="font-epilogue text-center text-[14px] font-bold tracking-normal text-[#1A1A1A] sm:text-2xl lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.54px]">
              Alur Pengajuan Yudisium
            </h3>

            <div className="mt-4 grid w-full grid-cols-2 place-items-center gap-x-3 gap-y-3.5 sm:mt-6 sm:gap-x-6 sm:gap-y-6 lg:mt-12 lg:gap-x-[109px] lg:gap-y-11">
              {steps.map((step, index) => {
                const isFifthStepCenter = steps.length === 5 && index === 2;
                const isCenteredStep =
                  isFifthStepCenter ||
                  (steps.length !== 5 &&
                    steps.length % 2 === 1 &&
                    index === steps.length - 1);

                return (
                  <div
                    key={step.number}
                    className={
                      isCenteredStep
                        ? `col-span-2 flex w-full justify-center ${
                            isFifthStepCenter ? "lg:order-last" : ""
                          }`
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
