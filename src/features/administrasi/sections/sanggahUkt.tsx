import React from "react";
import Image from "next/image";
import { StepCard } from "../components/stepCard";
// import { GapGelombang } from "../components/gapGelombang";
import { get_administrasi_by_slug } from "../services/administrasi";
import type { administrasi_link } from "../services/administrasi";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderTitleWithLinks(title: string, links?: administrasi_link[]) {
  if (!links || links.length === 0) return title;

  const labels = links.map((item) => escapeRegExp(item.label)).filter(Boolean);
  if (labels.length === 0) return title;

  const pattern = new RegExp(`(${labels.join("|")})`, "gi");
  const parts = title.split(pattern);

  return parts.map((part, index) => {
    const matchedLink = links.find(
      (item) => item.label.toLowerCase() === part.toLowerCase()
    );

    if (!matchedLink) return part;

    return (
      <a
        key={index}
        href={matchedLink.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold underline-offset-2 hover:underline"
      >
        {part}
      </a>
    );
  });
}

export default function SanggahUkt() {
  const data = get_administrasi_by_slug("pengajuan-sanggah");

  if (!data) return null;

  const steps = data.steps ?? [];

  return (
    <section className="@container relative w-full overflow-hidden lg:mt-[calc(-200*var(--u))] [--u:1px] lg:[--u:calc(100cqw/1280)]">
      
      {/* Konten Utama */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] lg:max-w-[calc(1280*var(--u))] px-5 pb-12 sm:px-8 lg:px-[calc(48*var(--u))] lg:pb-[calc(48*var(--u))]">
        {/* Header */}
        <div className="text-center">
          <h1 className="font-heading text-center text-[28px] font-extrabold uppercase leading-none tracking-normal text-[#51374F] drop-shadow-[1.02px_1.36px_1.53px_rgba(0,0,0,0.35)] sm:text-5xl sm:drop-shadow-[2px_2.6px_3px_rgba(0,0,0,0.35)] lg:display2 lg:text-[length:calc(80*var(--u))] lg:leading-none lg:drop-shadow-[3px_4px_4.5px_rgba(0,0,0,0.35)]">
            PENGAJUAN SANGGAH
            <br />
            UKT
          </h1>


          {/* Penjelasan Sanggah UKT */}
          <div className="mx-auto mt-10 max-w-[1099px] sm:mt-12 lg:mt-[calc(56*var(--u))] lg:max-w-[calc(1099*var(--u))]">
            <h2 className="font-heading text-base font-extrabold text-[#503750] sm:text-xl lg:text-[length:calc(24*var(--u))]">
              KAPAN KITA BISA MELAKUKAN SANGGAH UKT?
            </h2>

            <p className="mt-1 font-heading text-[11px] leading-relaxed text-[#503750] sm:text-sm lg:mt-[calc(4*var(--u))] lg:text-[length:calc(24*var(--u))]">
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
        <div className="mt-12 sm:mt-14 lg:mt-[calc(64*var(--u))]">
          <h2 className="mb-6 text-center font-heading text-xl font-extrabold text-[#503750] sm:mb-8 sm:text-2xl lg:mb-[calc(40*var(--u))] lg:text-[length:calc(30*var(--u))]">
            Alur Pengajuan
          </h2>

          {/* Grid Step Card */}
          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-8 sm:gap-y-10 lg:gap-x-[calc(48*var(--u))] lg:gap-y-[calc(48*var(--u))]">
            {steps.map((step) => {
              const link = step.links?.[0];
              const isFirstStep =
                String(step.number).trim().padStart(2, "0") === "01";

              const emblem = (
                <Image
                  src="/assets/administrasi/emblem-siukt.webp"
                  alt="Emblem SI-UKT"
                  width={144}
                  height={144}
                  className="h-6 w-6 rounded-full object-contain sm:h-9 sm:w-9 lg:h-[calc(48*var(--u))] lg:w-[calc(48*var(--u))]"
                />
              );

              const badge = isFirstStep ? (
                link ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka ${link.label}`}
                    title={`Buka ${link.label}`}
                    className="absolute right-[4.69px] top-[3.75px] z-20 flex h-[13px] w-[13px] items-center justify-center overflow-hidden rounded-full border border-[#F6B17F] bg-gradient-to-b from-[#F5B93D] to-[#D98A2B] shadow-[1px_0_6px_1px_#FEEE06] sm:right-[9px] sm:top-[7px] sm:h-[24px] sm:w-[24px] lg:right-[calc(14*var(--u))] lg:top-[calc(10*var(--u))] lg:h-[calc(36*var(--u))] lg:w-[calc(36*var(--u))] lg:shadow-[1px_0_10px_1px_#FEEE06]"
                  >
                    {emblem}
                  </a>
                ) : (
                  emblem
                )
              ) : undefined;

              return (
                <div key={step.number} className="flex min-w-0 justify-center">
                  <StepCard
                    number={step.number}
                    title={renderTitleWithLinks(step.title, step.links)}
                    subItems={step.sub_items}
                    badge={badge}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}