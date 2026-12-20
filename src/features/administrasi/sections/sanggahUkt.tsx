import React from "react";
import { StepCard } from "../components/stepCard";
import { GapGelombang } from "../components/gapGelombang";
import { get_administrasi_by_slug } from "../services/administrasi";

export default function SanggahUkt() {
  const data = get_administrasi_by_slug("pengajuan-sanggah");

  if (!data) return null;

  const steps = data.steps ?? [];

  return (
    <section className="relative w-full overflow-hidden">
      
      {/* Background Gelombang */}
      <div className="pointer-events-none absolute left-0 top-0 z-0 w-full">
        <GapGelombang />
      </div>


      {/* Konten Utama */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pt-[35vw] pb-12 sm:px-8 sm:pt-[32vw] lg:px-12 lg:pt-[30vw]">

        {/* Header */}
        <div className="text-center">
          <h1 className="font-heading text-[27px] font-bold uppercase leading-tight text-[#503750] drop-shadow-[2px_3px_2px_rgba(0,0,0,0.25)] sm:text-[40px] lg:text-[52px]">
            PENGAJUAN SANGGAH
            <br />
            UKT
          </h1>

          {/* Penjelasan Sanggah UKT */}
          <div className="mx-auto mt-10 max-w-[900px] sm:mt-12 lg:mt-14">
            <h2 className="font-heading text-base font-bold text-[#503750] sm:text-xl lg:text-2xl">
              KAPAN KITA BISA MELAKUKAN SANGGAH UKT?
            </h2>

            <p className="mt-1 font-heading text-[11px] leading-relaxed text-[#503750] sm:text-sm lg:text-base">
              Sanggah UKT dapat diajukan saat terjadi penurunan kemampuan
              ekonomi orang tua atau penanggung biaya, maupun ketika keluarga
              terdampak bencana alam hingga kehilangan mata pencaharian.
              Keringanan ini juga berlaku bagi mahasiswa yang telah
              menyelesaikan studi atau sedang cuti kuliah, mahasiswa tingkat
              akhir yang hanya menempuh Tugas Akhir dengan sisa beban maksimal
              6 SKS, serta bagi yang membutuhkan skema pembayaran melalui
              sistem angsuran.
            </p>
          </div>
        </div>

        {/* Alur Pengajuan */}
        <div className="mt-12 sm:mt-14 lg:mt-16">
          <h2 className="mb-6 text-center font-heading text-xl font-bold text-[#503750] sm:mb-8 sm:text-2xl lg:mb-10 lg:text-3xl">
            Alur Pengajuan
          </h2>

          {/* Grid Step Card */}
          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-8 sm:gap-y-10 lg:gap-x-12 lg:gap-y-12">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex min-w-0 justify-center"
              >
                <StepCard
                  number={step.number}
                  title={step.title}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
