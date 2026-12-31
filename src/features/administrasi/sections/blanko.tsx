import GapBlanko from "@/features/administrasi/components/gapBlanko";
import Image from "next/image";
import Link from "next/link";

export default function Blanko() {
  return (
    <section className="@container mt-20 lg:mt-[calc(160*var(--u))] relative w-full h-[165px] sm:h-[300px] md:h-[420px] lg:h-[calc(560*var(--u))] overflow-hidden [--u:1px] lg:[--u:calc(100cqw/1280)]">
      {/* Lapisan Paling Belakang: Background Peach */}
      <div className="absolute inset-0 bg-[#F4DFD4] z-0"></div>

      {/* Lapisan Bentuk Kiri (bgBlanko.webp) */}
      <div className="absolute top-0 left-0 z-10 w-[55%] h-full">
        <Image
          src="/assets/administrasi/bgBlanko.webp"
          alt="Blanko"
          fill
          sizes="55vw"
          className="object-cover object-right brightness-0 invert rounded-xl drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)] lg:drop-shadow-[0_1px_5px_rgba(0,0,0,0.5)]"
        />
      </div>

      {/* Lapisan Konten */}
      <div className="relative z-20 flex flex-row w-full h-full items-center">
        {/* Kolom Kiri: Tempat Ikon Folder & Elemen Kertas */}
        <div className="w-[45%] h-full flex items-center justify-center relative overflow-hidden">
          {/* Elemen Kertas */}
          <Image
            src="/assets/administrasi/kertas.webp"
            alt="Elemen Kertas Blanko"
            fill
            sizes="45vw"
            className="absolute inset-0 z-0 object-contain object-left pointer-events-none"
          />

          {/* Folder Utama */}
          <Image
            src="/assets/administrasi/folder.svg"
            alt="Ilustrasi Folder Blanko"
            width={350}
            height={350}
            className="relative z-10 h-[42%] sm:h-[55%] md:h-[60%] w-auto max-w-[320px] lg:max-w-[calc(320*var(--u))] object-contain"
          />
        </div>

        {/* Kolom Kanan: Teks & Tombol */}
        <div className="w-[55%] h-full flex flex-col items-center justify-center text-center px-2 sm:px-6 md:px-10 py-6 sm:py-8 lg:px-[calc(40*var(--u))] lg:py-[calc(32*var(--u))]">
          <h2 className="text-[League Spartan] text-[14.14px] sm:text-3xl md:text-4xl lg:text-[length:calc(48*var(--u))] font-bold text-[#2D2A4A] mb-0.5 sm:mb-2 md:mb-3 lg:mb-[calc(12*var(--u))] leading-tight">
            Blanko
          </h2>

          <p className="font-[poppins] text-[7.07px] sm:text-sm md:text-lg lg:text-[length:calc(20*var(--u))] font-semibold text-[#2D2A4A] leading-tight sm:leading-snug max-w-[130px] sm:max-w-[280px] md:max-w-[380px] lg:max-w-[calc(380*var(--u))] mb-1.5 sm:mb-4 md:mb-6 lg:mb-[calc(24*var(--u))]">
            Temukan Berkas Kemahasiswaan Sesuai Kebutuhan Anda
          </p>

          <Link
            href="/#"
            className="text-[poppins] inline-flex items-center gap-1 sm:gap-2 lg:gap-[calc(8*var(--u))] px-2.5 py-1 sm:px-5 sm:py-2 md:px-7 md:py-2.5 lg:px-[calc(28*var(--u))] lg:py-[calc(10*var(--u))] rounded-full bg-gradient-to-r from-[#E67E45] to-[#B55427] text-white text-[4.71px] sm:text-sm md:text-base lg:text-[length:calc(16*var(--u))] font-medium shadow-md hover:brightness-110 transition-all whitespace-nowrap"
          >
            <span>Selengkapnya</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* Gap Atas */}
      <div className="absolute top-0 inset-x-0 z-30 w-full -scale-y-100 pointer-events-none h-[39.75px] sm:h-[55px] md:h-[75px] lg:h-[calc(134.92*var(--u))]">
        <GapBlanko />
      </div>

      {/* Gap Bawah */}
      <div className="absolute bottom-0 inset-x-0 z-30 w-full pointer-events-none h-[48.75px] sm:h-[55px] md:h-[75px] lg:h-[calc(134.92*var(--u))]">
        <GapBlanko />
      </div>
    </section>
  );
}