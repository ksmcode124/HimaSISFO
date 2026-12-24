import GapBlanko from "@/features/administrasi/components/gapBlanko";
import Image from "next/image";
import Link from "next/link";

export default function Blanko() {
  return (
    <section className="mt-20 lg:mt-40 xl:mt-50 relative w-full h-[165px] sm:h-[300px] md:h-[420px] lg:h-[560px] xl:h-[600px] 2xl:h-[700px] overflow-hidden">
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
            className="relative z-10 h-[42%] sm:h-[55%] md:h-[60%] w-auto max-w-[320px] object-contain"
          />
        </div>

        {/* Kolom Kanan: Teks & Tombol */}
        <div className="w-[55%] h-full flex flex-col items-center justify-center text-center px-2 sm:px-6 md:px-10 py-6 sm:py-8">
          <h2 className="text-[League Spartan] text-[14.14px] sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D2A4A] mb-0.5 sm:mb-2 md:mb-3 leading-tight">
            Blanko
          </h2>

          <p className="font-[poppins] text-[7.07px] sm:text-sm md:text-lg lg:text-xl font-semibold text-[#2D2A4A] leading-tight sm:leading-snug max-w-[130px] sm:max-w-[280px] md:max-w-[380px] mb-1.5 sm:mb-4 md:mb-6">
            Temukan Berkas Kemahasiswaan Sesuai Kebutuhan Anda
          </p>

          <Link
            href="/#"
            className="text-[poppins] inline-flex items-center gap-1 sm:gap-2 px-2.5 py-1 sm:px-5 sm:py-2 md:px-7 md:py-2.5 rounded-full bg-gradient-to-r from-[#E67E45] to-[#B55427] text-white text-[4.71px] sm:text-sm md:text-base font-medium shadow-md hover:brightness-110 transition-all whitespace-nowrap"
          >
            <span>Selengkapnya</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* Gap Atas */}
      <div className="absolute top-0 inset-x-0 z-30 w-full -scale-y-100 pointer-events-none h-[39.75px] sm:h-[55px] md:h-[75px] lg:h-[134.92px] xl:h-[150px] 2xl:h-[170px]">
        <GapBlanko />
      </div>

      {/* Gap Bawah */}
      <div className="absolute bottom-0 inset-x-0 z-30 w-full pointer-events-none h-[48.75px] sm:h-[55px] md:h-[75px] lg:h-[134.92px] xl:h-[150px] 2xl:h-[170px]">
        <GapBlanko />
      </div>
    </section>
  );
}