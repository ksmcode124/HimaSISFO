
import React from "react";
import { StepCard } from "../components/stepCard";
import { get_administrasi_by_slug } from "../services/administrasi";

export default function DaftarSeminar() {
  const data = get_administrasi_by_slug("daftar-seminar");

  if (!data) return null;

  const steps = data.steps ?? [];

  return (
    <section className="relative w-full overflow-hidden">
      {/* Konten utama */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-12 pt-[120px] sm:px-8 sm:pt-[130px] lg:px-12 lg:pt-[140px]">

        {/* Judul utama */}
        <div className="mx-auto w-full max-w-[977px] text-center">
          <h1 className="font-heading text-[27px] font-bold leading-tight text-[#51374F] drop-shadow-[2px_3px_2px_rgba(0,0,0,0.3)] sm:text-[40px] lg:text-[52px]">
            DAFTAR SEMINAR
            <br />
            TUGAS AKHIR
          </h1>
        </div>

        {/* Persyaratan Seminar */}
        <div className="mx-auto mt-8 w-full max-w-[1056px] sm:mt-10 lg:mt-12">

          <h2 className="text-center font-heading text-[16px] font-bold leading-snug text-[#51374F] drop-shadow-[1px_2px_1px_rgba(0,0,0,0.2)] sm:text-[21px] lg:text-[27px]">
            APA SAJA SYARAT DAFTAR SEMINAR TUGAS AKHIR?
          </h2>

          <div className="mx-auto mt-7 w-full max-w-[1056px] space-y-6 font-heading text-[11px] leading-relaxed text-[#51374F] sm:mt-8 sm:space-y-7 sm:text-[14px] lg:mt-9 lg:space-y-8 lg:text-[16px]">

            {/* Persyaratan 1 */}
            <div>
              <h3 className="text-[14px] font-bold leading-tight sm:text-[15px] lg:text-[20px]">
                MENYELESAIKAN TUGAS AKHIR
              </h3>

              <ul className="ml-4 mt-2 list-disc space-y-1">
                <li>
                  Naskah TA (Bab 1–3), fotokopi KTM, serta fotokopi KRS aktif
                  yang membuktikan sedang menempuh mata kuliah Seminar TA.
                </li>
              </ul>
            </div>

            {/* Persyaratan 2 */}
            <div>
              <h3 className="text-[14px] font-bold leading-tight sm:text-[15px] lg:text-[20px]">
                DISETUJUI DOSEN PEMBIMBING
              </h3>

              <ul className="ml-4 mt-2 list-disc space-y-1">
                <li>
                  Mahasiswa juga wajib melampirkan lembar persetujuan
                  pembimbing (S.02).
                </li>

                <li>
                  Surat keterangan selesai praktikum dari laboratorium
                  serta bebas tanggungan administrasi, fotokopi buku
                  bimbingan (S.03) dengan bukti kehadiran minimal 5 kali
                  seminar TA dan 3 kali mengajukan pertanyaan.
                </li>
              </ul>
            </div>

            {/* Persyaratan 3 */}
            <div>
              <h3 className="text-[14px] font-bold leading-tight sm:text-[15px] lg:text-[20px]">
                TRANSKRIP AKADEMIK TERBARU
              </h3>

              <ul className="ml-4 mt-2 list-disc space-y-1">
                <li>
                  Telah mencantumkan nilai Kerja Praktik, serta bukti
                  pendaftaran resmi pada web SITASI.
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Alur Pengajuan */}
        <div className="mt-12 sm:mt-14 lg:mt-16">

          <h2 className="text-center font-heading text-[16px] font-bold leading-snug text-[#51374F] drop-shadow-[1px_2px_1px_rgba(0,0,0,0.2)] sm:text-[21px] lg:text-[27px]">
            ALUR PENGAJUAN
          </h2>

          {/* Grid Step Card */}
          <div className="mx-auto mt-5 grid max-w-[1100px] grid-cols-1 gap-x-8 gap-y-7 sm:mt-7 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:mt-10 lg:gap-x-12 lg:gap-y-12">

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
