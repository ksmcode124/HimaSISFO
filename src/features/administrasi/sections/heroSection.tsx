import type { HeroData } from "../types/hero"

interface HeroSectionProps {
  data?: HeroData
}

export function HeroSection({ data }: HeroSectionProps) {
  const title = data?.title;
  const subtitle =
    data?.subtitle ??
    "Temukan alur pengajuan surat, panduan administrasi, dan berbagai informasi layanan kemahasiswaan dalam satu pintu."

  return (
    <section className="@container relative flex flex-col items-center w-full h-[375px] sm:h-[400px] md:h-[500px] lg:h-[calc(738*var(--u))] overflow-hidden [--u:1px] lg:[--u:calc(100cqw/1280)]">
      {/* Overlay Warna Cokelat - elemen sendiri */}
      <div className="pointer-events-none absolute inset-0 select-none bg-[#8C3C16]/21 sm:bg-[#8C3C16]/22 md:bg-[#8C3C16]/23 lg:bg-[#8C3C16]/25" />

      {/* Konten */}
      <div
        className={`relative z-10 flex flex-col items-center px-4 mt-[90px] gap-4 sm:mt-[90px] sm:gap-5 md:mt-[90px] md:gap-6 lg:gap-[calc(35*var(--u))] lg:px-0 text-center font-[Poppins] text-[#FCFEFF] ${
          title ? "lg:mt-[calc(180*var(--u))]" : "lg:mt-[calc(115*var(--u))]"
        }`}
      >
        <h1
          className={`flex flex-col text-[20px] leading-[1.35] font-bold sm:text-[32px] md:text-[44px] md:leading-[1.3] lg:text-[length:calc(64*var(--u))] lg:leading-[1.5] ${
            title ? "" : "lg:h-[calc(288*var(--u))]"
          }`}
        >
          {title ? (
            <span className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
              {title}
            </span>
          ) : (
            <>
              <span className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
                Portal Layanan Administrasi
              </span>
              <span className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">&</span>
              <span className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
                Kemahasiswaan
              </span>
            </>
          )}
        </h1>

        <div className="w-[300px] sm:w-[480px] md:w-[640px] lg:w-[calc(919*var(--u))] text-center text-[#FCFEFF] font-semibold text-[15px] leading-[1.5] md:text-[16px] lg:text-[length:calc(22*var(--u))]">
          <p className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection