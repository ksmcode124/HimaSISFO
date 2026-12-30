import type { HeroData } from "../types/hero"

interface HeroSectionProps {
  data?: HeroData
}

export function HeroSection({ data }: HeroSectionProps) {
  const subtitle =
    data?.subtitle ??
    "Temukan alur pengajuan surat, panduan administrasi, dan berbagai informasi layanan kemahasiswaan dalam satu pintu."

  return (
    <section className="@container relative flex flex-col items-center w-full h-[375px] sm:h-[400px] md:h-[500px] lg:h-[calc(738*var(--u))] overflow-hidden [--u:1px] lg:[--u:calc(100cqw/1280)]">
      {/* Overlay Warna Cokelat - elemen sendiri */}
      <div className="absolute inset-0 bg-[#8C3C16]/21 sm:bg-[#8C3C16]/22 md:bg-[#8C3C16]/23 lg:bg-[#8C3C16]/25" /> 

      {/* Konten */}
      <div className="relative z-10 flex flex-col items-center mt-[100px] lg:mt-[calc(182*var(--u))] lg:gap-[calc(60*var(--u))] text-center font-[Poppins] text-[#FCFEFF]">
        <h1 className="flex flex-col text-[20px] md:text-[50px] lg:text-[length:calc(70*var(--u))] font-bold h-[136px] lg:h-[calc(315*var(--u))]">
          <span className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            Portal Layanan Administrasi
          </span>
          <span className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">&</span>
          <span className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            Kemahasiswaan
          </span>
        </h1>

        <div className="w-[300px] lg:w-[calc(919*var(--u))] text-center text-[#FCFEFF] font-semibold text-[15px] md:text-[16px] lg:text-[length:calc(24*var(--u))]">
          <p className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection