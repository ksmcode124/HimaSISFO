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
      className="@container relative z-10 -mb-[8px] -mt-9 w-full px-4 py-0 sm:-mb-[15px] sm:-mt-[60px] sm:px-6 lg:-mb-[calc(23*var(--u))] lg:-mt-[calc(200*var(--u))] lg:px-[calc(32*var(--u))] [--u:1px] lg:[--u:calc(100cqw/1280)]"
    >
      <div className="mx-auto flex w-full max-w-[342px] flex-col items-center sm:max-w-[660px] lg:max-w-[calc(1152*var(--u))]">
        <h2 className="font-heading text-center text-[28px] font-extrabold uppercase leading-none tracking-normal text-[#51374F] drop-shadow-[1.02px_1.36px_1.53px_rgba(0,0,0,0.35)] sm:text-5xl sm:drop-shadow-[2px_2.6px_3px_rgba(0,0,0,0.35)] lg:display2 lg:text-[length:calc(80*var(--u))] lg:leading-none lg:drop-shadow-[3px_4px_4.5px_rgba(0,0,0,0.35)]">
          {data.title}
        </h2>

        {data.subtitle && (
          <h3 className="mt-4 font-heading text-center text-[13px] font-bold uppercase leading-snug tracking-[0.6px] text-[#1A1A1A] sm:mt-8 sm:text-xl lg:mt-[calc(64*var(--u))] lg:text-[length:calc(32*var(--u))] lg:leading-[calc(16*var(--u))]">
            {data.subtitle}
          </h3>
        )}

        {persyaratan.length > 0 && (
          <ol className="mt-5 grid w-full grid-cols-2 gap-x-4 gap-y-3 sm:mt-8 sm:gap-x-8 sm:gap-y-4 lg:mt-[calc(78*var(--u))] lg:max-w-[calc(1024*var(--u))] lg:gap-x-[calc(56*var(--u))] lg:gap-y-[calc(24*var(--u))]">
            {persyaratan.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-1.5 sm:gap-2.5 lg:gap-[calc(12*var(--u))]"
              >
                <span className="shrink-0 font-epilogue text-[11px] font-bold leading-snug tracking-normal text-[#9E421D] sm:text-base lg:text-[length:calc(20*var(--u))] lg:leading-[calc(20*var(--u))]">
                  {String(index + 1).padStart(2, "0")}.
                </span>
                <p className="font-heading text-[7.5px] font-normal leading-[1.45] tracking-normal text-[#29161E] sm:text-xs sm:leading-relaxed lg:text-[length:calc(15*var(--u))] lg:leading-[calc(24.38*var(--u))]">
                  {item}
                </p>
              </li>
            ))}
          </ol>
        )}

        {steps.length > 0 && (
          <div className="mt-7 flex w-full flex-col items-center sm:mt-12 lg:mt-[calc(85*var(--u))]">
            <h3 className="font-epilogue text-center text-[14px] font-bold tracking-normal text-[#1A1A1A] sm:text-2xl lg:text-[length:calc(36*var(--u))] lg:leading-[calc(44*var(--u))] lg:tracking-[calc(-0.54*var(--u))]">
              Alur Pengajuan Yudisium
            </h3>

            <div className="mt-4 grid w-full grid-cols-2 place-items-center gap-x-3 gap-y-3.5 sm:mt-6 sm:gap-x-6 sm:gap-y-6 lg:mt-[calc(39*var(--u))] lg:gap-x-[calc(206*var(--u))] lg:gap-y-[calc(47*var(--u))]">
              {steps.map((step, index) => {
                const isMobileMiddleFive = steps.length === 5 && index === 2;
                const isLastOddFive = steps.length === 5 && index === 4;
                const isOtherLastOdd =
                  steps.length !== 5 &&
                  steps.length % 2 === 1 &&
                  index === steps.length - 1;

                const wrapperClass = isMobileMiddleFive
                  ? "col-span-2 flex w-full justify-center sm:col-span-1 lg:justify-start"
                  : isLastOddFive
                    ? "flex w-full justify-center sm:col-span-2 lg:mt-[calc(3*var(--u))]"
                    : isOtherLastOdd
                      ? "col-span-2 flex w-full justify-center"
                      : index % 2 === 0
                        ? "flex w-full justify-center lg:justify-start"
                        : "flex w-full justify-center lg:justify-end";

                return (
                  <div key={step.number} className={wrapperClass}>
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
