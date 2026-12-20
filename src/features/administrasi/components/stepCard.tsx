import React from "react";

interface StepCardProps {
  number: string;
  title: React.ReactNode;
  subItems?: string[];
  badge?: React.ReactNode;
  className?: string;
}

export function StepCard({
  number,
  title,
  subItems,
  badge,
  className = "",
}: StepCardProps) {
  return (
    <div
      className={`relative w-full max-w-[161px] h-[58px] sm:h-auto sm:max-w-[310px] sm:min-h-[112px] lg:max-w-[473px] lg:min-h-[171px] flex flex-col select-none ${className}`}
    >
      {/* Layer 1: Latar belakang gradien Linear (#F07E48 0% -> #945739 100%) + Drop Shadow */}
      <div
        className="absolute bottom-0 left-0 right-[8px] top-[6px] sm:right-[15px] sm:top-[12px] lg:right-[22px] lg:top-[18px] rounded-[9px] sm:rounded-[16px] lg:rounded-[24px] drop-shadow-[1.36px_1.36px_1.36px_rgba(0,0,0,0.25)] sm:drop-shadow-[2.6px_2.6px_2.6px_rgba(0,0,0,0.25)] lg:drop-shadow-[4px_4px_4px_rgba(0,0,0,0.25)] flex items-end p-2 sm:p-3.5 lg:p-5"
        style={{
          background: "linear-gradient(to bottom, #F07E48 0%, #945739 100%)",
        }}
      >
        <span className="font-title text-center text-[#FFFFFF] text-[14.27px] sm:text-[26px] lg:text-[42px] font-bold uppercase leading-none tracking-normal">
          {number}
        </span>
      </div>

      {/* Layer 2: Kartu putih utama di bagian atas-kanan + Drop Shadow */}
      <div className="relative flex-1 flex items-center ml-[10px] mb-[6px] sm:ml-[20px] sm:mb-[11px] lg:ml-[30px] lg:mb-[16px] drop-shadow-[1.36px_1.36px_1.36px_rgba(0,0,0,0.25)] sm:drop-shadow-[2.6px_2.6px_2.6px_rgba(0,0,0,0.25)] lg:drop-shadow-[4px_4px_4px_rgba(0,0,0,0.25)]">
        <svg
          viewBox="0 0 443 155"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
        >
          <path
            d="M 24 0 
               H 419 
               A 24 24 0 0 1 443 24 
               V 131 
               A 24 24 0 0 1 419 155 
               H 112 
               A 24 24 0 0 1 92 144 
               L 4 36 
               A 24 24 0 0 1 24 0 Z"
            fill="#F9F9F9"
          />
        </svg>

        {/* Konten Teks + Badge */}
        <div className="relative z-10 w-full min-h-[49px] sm:min-h-[85px] lg:min-h-[130px] flex items-center justify-between gap-2 pl-[44px] pr-2.5 py-2 sm:pl-[82px] sm:pr-5 sm:py-3 lg:pl-[122px] lg:pr-7 lg:py-3.5">
          <div className="min-w-0 flex-1 text-[#1A1A1A] text-[7px] sm:text-[11px] lg:text-[16px] font-medium uppercase leading-tight sm:leading-snug tracking-wide break-words [overflow-wrap:anywhere]">
            <div>{title}</div>
            {subItems && subItems.length > 0 && (
              <ul className="mt-1 list-disc pl-3 normal-case text-[6.5px] sm:text-[10px] lg:text-[14px]">
                {subItems.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
          </div>

          {badge && <div className="shrink-0">{badge}</div>}
        </div>
        {badge}
      </div>
    </div>
  );
}