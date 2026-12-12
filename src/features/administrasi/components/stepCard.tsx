import React from "react";

interface StepCardProps {
  number: string;
  title: React.ReactNode;
  badge?: React.ReactNode;
  className?: string;
}

export function StepCard({
  number,
  title,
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

      {/* Layer 2: Kartu putih utama di bagian atas-kanan + Drop Shadow (fleksibel mengikuti panjang teks) */}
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

        {/* Konten Teks (ruang aman proporsional 379x130 pada desktop) */}
        <div className="relative z-10 w-full min-h-[52px] sm:min-h-[85px] lg:min-h-[130px] flex items-center pl-[33px] pr-2 py-0.5 sm:pl-[82px] sm:pr-5 sm:py-3 lg:pl-[122px] lg:pr-7 lg:py-3.5">
          <div className="w-full font-title text-[#000000] text-[5px] sm:text-[11px] lg:text-[16px] font-medium uppercase leading-none sm:leading-snug lg:leading-none tracking-normal break-words [overflow-wrap:anywhere]">
            {title}
          </div>
        </div>
        {badge}
      </div>
    </div>
  );
}