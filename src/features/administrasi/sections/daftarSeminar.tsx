import React from "react";
import { StepCard } from "../components/stepCard";
import { Button } from "../components/button";
import {
  get_administrasi_by_slug,
  type administrasi_link,
} from "../services/administrasi";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightKeywords(text: string, keywords: string[]) {
  if (keywords.length === 0) return text;

  const pattern = new RegExp(
    `(${keywords.map(escapeRegExp).join("|")})`,
    "gi"
  );
  const parts = text.split(pattern);

  return parts.map((part, idx) => {
    const isMatch = keywords.some(
      (kw) => kw.toLowerCase() === part.toLowerCase()
    );
    return isMatch ? (
      <strong key={idx} className="font-bold">
        {part}
      </strong>
    ) : (
      part
    );
  });
}

function renderTitleWithLinks(title: string, links?: administrasi_link[]) {
  if (!links || links.length === 0) return title;

  const labels = links.map((l) => l.label).filter(Boolean);
  const pattern = new RegExp(`(${labels.map(escapeRegExp).join("|")})`, "gi");
  const parts = title.split(pattern);

  return parts.map((part, idx) => {
    const matched = links.find(
      (l) => l.label.toLowerCase() === part.toLowerCase()
    );
    if (!matched) return part;

    return (
      <a
        key={idx}
        href={matched.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold underline-offset-2 hover:underline"
      >
        {part}
      </a>
    );
  });
}

// Urutan tombol sesuai desain: S.02 -> S.03 -> SITASI
const BUTTON_ORDER = ["Form S.02", "Form S.03", "SITASI"];

export default function DaftarSeminar() {
  const data = get_administrasi_by_slug("daftar-seminar");

  if (!data) return null;

  const steps = data.steps ?? [];

  const allLinks = steps.flatMap((step) => step.links ?? []);
  const actionLinks = BUTTON_ORDER.map((label) =>
    allLinks.find((link) => link.label === label)
  ).filter((link): link is administrasi_link => Boolean(link));

  return (
    <section className="@container relative w-full overflow-hidden lg:mt-[calc(-200*var(--u))] [--u:1px] lg:[--u:calc(100cqw/1280)]">
      {/* Konten utama */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] lg:max-w-[calc(1280*var(--u))] px-5 pb-12 pt-8 sm:px-8 sm:pt-10 lg:px-[calc(48*var(--u))] lg:pb-[calc(48*var(--u))] lg:pt-[calc(48*var(--u))]">
        {/* Judul utama */}
        <div className="mx-auto w-full max-w-[977px] lg:max-w-[calc(977*var(--u))] text-center">
          <h2 className="font-heading text-center text-[28px] font-extrabold uppercase leading-tight tracking-tight text-[#51374F] drop-shadow-[3px_4px_4.5px_rgba(0,0,0,0.35)] sm:text-5xl lg:display2 lg:text-[length:calc(80*var(--u))] lg:leading-tight">
          {data.title}
        </h2>
        </div>

        {/* Persyaratan Seminar */}
        <div className="mx-auto mt-8 w-full max-w-[1056px] sm:mt-10 lg:mt-[calc(48*var(--u))] lg:max-w-[calc(1056*var(--u))]">
    
          <h3 className="font-heading text-center text-[14px] font-bold uppercase leading-snug tracking-[0.6px] text-[#51374F] drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)] mt-[12px] sm:mt-8 sm:text-xl lg:mt-[calc(20*var(--u))] lg:text-[length:calc(40*var(--u))] lg:leading-[calc(16*var(--u))]">
          APA SAJA SYARAT DAFTAR SEMINAR TUGAS AKHIR?
          </h3>

          <div className="mx-auto mt-3 w-full max-w-[1056px] space-y-6 font-heading text-[11px] leading-relaxed text-[#51374F] sm:mt-8 sm:space-y-7 sm:text-[14px] lg:mt-[calc(36*var(--u))] lg:max-w-[calc(1056*var(--u))] lg:space-y-[calc(32*var(--u))] lg:text-[length:calc(16*var(--u))]">
            {/* Persyaratan 1 */}
            <div>
              <h3 className="text-[14px] font-bold leading-tight sm:text-[15px] lg:text-[length:calc(20*var(--u))]">
                MENYELESAIKAN TUGAS AKHIR
              </h3>

              <ul className="ml-4 mt-2 list-disc space-y-1 lg:ml-[calc(16*var(--u))] lg:mt-[calc(8*var(--u))] lg:space-y-[calc(4*var(--u))]">
                <li>
                  Naskah TA (Bab 1–3), fotokopi KTM, serta fotokopi KRS aktif
                  yang membuktikan sedang menempuh mata kuliah Seminar TA.
                </li>
              </ul>
            </div>

            {/* Persyaratan 2 */}
            <div>
              <h3 className="text-[14px] font-bold leading-tight sm:text-[15px] lg:text-[length:calc(20*var(--u))]">
                DISETUJUI DOSEN PEMBIMBING
              </h3>

              <ul className="ml-4 mt-2 list-disc space-y-1 lg:ml-[calc(16*var(--u))] lg:mt-[calc(8*var(--u))] lg:space-y-[calc(4*var(--u))]">
                <li>
                  {highlightKeywords(
                    "Mahasiswa juga wajib melampirkan lembar persetujuan pembimbing (S.02).",
                    ["(S.02)"]
                  )}
                </li>
                <li>
                  {highlightKeywords(
                    "Surat keterangan selesai praktikum dari laboratorium serta bebas tanggungan administrasi, fotokopi buku bimbingan (S.03) dengan bukti kehadiran minimal 5 kali seminar TA dan 3 kali mengajukan pertanyaan.",
                    ["(S.03)"]
                  )}
                </li>
              </ul>
            </div>

            {/* Persyaratan 3 */}
            <div>
              <h3 className="text-[14px] font-bold leading-tight sm:text-[15px] lg:text-[length:calc(20*var(--u))]">
                TRANSKRIP AKADEMIK TERBARU
              </h3>

              <ul className="ml-4 mt-2 list-disc space-y-1 lg:ml-[calc(16*var(--u))] lg:mt-[calc(8*var(--u))] lg:space-y-[calc(4*var(--u))]">
                <li>
                  {highlightKeywords(
                    "Telah mencantumkan nilai Kerja Praktik, serta bukti pendaftaran resmi pada web SITASI.",
                    ["SITASI"]
                  )}
                </li>
              </ul>
            </div>
          </div>

          {/* Tombol Link (S.02, S.03, SITASI) */}
          {actionLinks.length > 0 && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-5 lg:mt-[calc(36*var(--u))] lg:gap-[calc(28*var(--u))]">
              {actionLinks.map((link) => (
                <Button
                  key={link.label}
                  label={link.label.replace(/^Form\s+/i, "")}
                  href={link.href}
                  title={link.label}
                />
              ))}
            </div>
          )}
        </div>

        {/* Alur Pengajuan */}
        <div className="mt-12 sm:mt-14 lg:mt-[calc(64*var(--u))]">
          <h3 className="font-heading text-center text-[14px] font-bold uppercase leading-snug tracking-[0.6px] text-[#51374F] drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)] mt-[20px] sm:text-xl lg:mt-[calc(70*var(--u))] lg:text-[length:calc(40*var(--u))] lg:leading-[calc(16*var(--u))]">
          ALUR PENGAJUAN
          </h3>

          {/* Grid Step Card: 2 kolom x 2 baris di mobile */}
          <div className="mx-auto mt-5 grid max-w-[1100px] grid-cols-2 gap-x-3 gap-y-6 sm:mt-7 sm:gap-x-8 sm:gap-y-10 lg:mt-[calc(40*var(--u))] lg:max-w-[calc(1100*var(--u))] lg:gap-x-[calc(48*var(--u))] lg:gap-y-[calc(48*var(--u))]">
            {steps.map((step) => (
              <div key={step.number} className="flex min-w-0 justify-center">
                <StepCard
                  number={step.number}
                  title={renderTitleWithLinks(step.title, step.links)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}