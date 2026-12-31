"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const tahapanAspirasi = [
  {
    nomor: "1",
    judul: "Tulis aspirasimu",
    deskripsi: "Sampaikan ide, kritik, atau keluhan dengan jelas.",
  },
  {
    nomor: "2",
    judul: "Ditinjau pengurus",
    deskripsi: "Bidang terkait membaca dan membahas setiap masukan.",
  },
  {
    nomor: "3",
    judul: "Ditindaklanjuti",
    deskripsi: "Hasilnya kami wujudkan lewat program dan kebijakan.",
  },
];

export default function Aspirasi() {
  const [aspirasi, setAspirasi] = useState("");
  const [nama, setNama] = useState("");
  const [terkirim, setTerkirim] = useState(false);
  const [mengirim, setMengirim] = useState(false);
  const [errorKirim, setErrorKirim] = useState("");

  return (
    <section
      id="aspirasi"
      className="@container relative w-full overflow-hidden px-[49px] pb-12 sm:pb-8 md:pb-20 lg:px-[calc(49*var(--u))] lg:pb-[calc(64*var(--u))] [--u:1px] lg:[--u:calc(100cqw/1280)]"
    >
      {/* Container utama */}
      <div className="relative mx-auto w-full max-w-[1006px] lg:max-w-[calc(1006*var(--u))]">
        {/* Heading */}
        <h2 className="mx-auto mb-9 w-fit whitespace-nowrap bg-gradient-to-r from-[#5B93C6] via-[#145A92] to-[#5B93C6] bg-clip-text font-heading text-[28px] font-bold leading-[35px] text-transparent md:text-[48px] md:leading-[60px] lg:mb-[calc(36*var(--u))] lg:text-[length:calc(48*var(--u))] lg:leading-[calc(60*var(--u))]">
          Berikan Aspirasi Kamu!
        </h2>

        {/* Card utama */}
        <div className="mx-auto grid min-h-[1037.5px] w-full grid-cols-1 grid-rows-[auto_auto] gap-2 overflow-hidden rounded-[28px] bg-white shadow-[0_8px_25px_rgba(0,0,0,0.12)] md:h-[572.1875px] md:min-h-0 md:max-w-[982px] md:grid-cols-[42%_1fr] md:grid-rows-1 md:gap-3 lg:h-[calc(572.1875*var(--u))] lg:max-w-[calc(982*var(--u))] lg:gap-[calc(12*var(--u))] lg:rounded-[calc(28*var(--u))]">
          {/* Panel biru (palette: #0A3981) */}
          <div className="relative flex min-h-[487.6px] w-full shrink-0 flex-col overflow-hidden rounded-[20px] bg-[#0A3981] p-6 text-white md:min-h-0 md:w-full md:rounded-[20px] md:px-7 md:py-7 lg:rounded-[calc(20*var(--u))] lg:px-[calc(28*var(--u))] lg:py-[calc(28*var(--u))]">
            {/* Watermark logo */}
            <div className="pointer-events-none absolute -bottom-4 right-0 rotate-[-12deg] opacity-[0.08] lg:-bottom-[calc(16*var(--u))]">
              <Image
                src="/assets/shared/logos/logo-himasisfo.webp"
                alt=""
                width={220}
                height={220}
                className="h-[220px] w-[220px] object-contain lg:h-[calc(220*var(--u))] lg:w-[calc(220*var(--u))]"
              />
            </div>

            <span className="relative inline-block w-fit rounded-full bg-[#285A9A] px-3 py-1 text-[8px] font-medium tracking-[1px] text-[#BBD9F8] lg:px-[calc(12*var(--u))] lg:py-[calc(4*var(--u))] lg:text-[length:calc(8*var(--u))] lg:tracking-[calc(1*var(--u))]">
              SUARA MAHASISWA
            </span>

            <h3 className="relative mt-3 font-heading text-[26px] font-bold leading-tight md:text-[36px] lg:mt-[calc(12*var(--u))] lg:text-[length:calc(36*var(--u))]">
              Suaramu,
              <br />
              <span className="text-[#A9D5FF]">langkah kami.</span>
            </h3>

            <p className="body2 relative mt-2 max-w-[280px] text-[14px] text-[#BBD0E9] md:text-[16px] lg:mt-[calc(8*var(--u))] lg:max-w-[calc(280*var(--u))] lg:text-[length:calc(16*var(--u))]">
              Aspirasi yang masuk menjadi bahan evaluasi dan bahan pembahasan
              untuk program yang lebih baik.
            </p>

            {/* Tahapan aspirasi */}
            <div className="relative mt-6 flex flex-col gap-4 md:mt-7 md:gap-5 lg:mt-[calc(28*var(--u))] lg:gap-[calc(20*var(--u))]">
              {tahapanAspirasi.map((item) => (
                <div key={item.nomor} className="flex items-start gap-3 lg:gap-[calc(12*var(--u))]">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#9BD0FA] text-xs font-bold text-[#0A3981] lg:h-[calc(32*var(--u))] lg:w-[calc(32*var(--u))] lg:text-[length:calc(12*var(--u))]">
                    {item.nomor}
                  </div>

                  <div>
                    <h4 className="text-[15px] font-bold text-white md:text-base lg:text-[length:calc(16*var(--u))]">
                      {item.judul}
                    </h4>
                    <p className="mt-1 max-w-[230px] text-[13px] leading-relaxed text-[#BBD0E9] md:text-body3 md:leading-relaxed lg:mt-[calc(4*var(--u))] lg:max-w-[calc(230*var(--u))] lg:text-[length:calc(14*var(--u))]">
                      {item.deskripsi}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Form aspirasi */}
          <div className="flex min-w-0 flex-col justify-between px-5 py-6 md:px-7 md:py-7 lg:px-[calc(28*var(--u))] lg:py-[calc(28*var(--u))]">
            {terkirim ? (
              /* Tampilan sukses */
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#DCEFFA] lg:mb-[calc(16*var(--u))] lg:h-[calc(76*var(--u))] lg:w-[calc(76*var(--u))]">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0A3981"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lg:h-[calc(34*var(--u))] lg:w-[calc(34*var(--u))]"
                  >
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </div>

                <h3 className="title4 font-heading text-[#0A3981] lg:text-[length:calc(20*var(--u))]">
                  Aspirasi terkirim!
                </h3>

                <p className="body2 mt-2 max-w-[360px] text-[#777777] lg:mt-[calc(8*var(--u))] lg:max-w-[calc(360*var(--u))] lg:text-[length:calc(16*var(--u))]">
                  Terima kasih, {nama.trim() || "Mahasiswa"}.
                  Aspirasimu sudah kami terima dan akan dibahas oleh pengurus
                  HIMASISFO.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setTerkirim(false);
                    setAspirasi("");
                    setNama("");
                  }}
                  className="mt-6 h-[42px] rounded-xl border border-[#0A3981] px-5 text-sm font-medium text-[#0A3981] hover:bg-[#EFF6FF] lg:mt-[calc(24*var(--u))] lg:h-[calc(42*var(--u))] lg:rounded-[calc(12*var(--u))] lg:px-[calc(20*var(--u))] lg:text-[length:calc(14*var(--u))]"
                >
                  Kirim aspirasi lain
                </Button>
              </div>
            ) : (
              /* Form aspirasi */
              <form
                onSubmit={async (e) => {
                  e.preventDefault();

                  const isiAspirasi = aspirasi.trim();
                  if (!isiAspirasi || mengirim) {
                    return;
                  }

                  setMengirim(true);
                  setErrorKirim("");

                  try {
                    const response = await fetch("/api/display/aspirasi", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        nama: nama.trim() || null,
                        isi_aspirasi: isiAspirasi,
                      }),
                    });
                    const result: unknown = await response.json();

                    if (!response.ok) {
                      const message =
                        result &&
                        typeof result === "object" &&
                        "message" in result &&
                        typeof result.message === "string"
                          ? result.message
                          : "Gagal mengirim aspirasi. Silakan coba lagi.";
                      throw new Error(message);
                    }

                    setTerkirim(true);
                  } catch (error) {
                    console.error("Gagal mengirim aspirasi:", error);
                    setErrorKirim(
                      error instanceof Error
                        ? error.message
                        : "Gagal mengirim aspirasi. Silakan coba lagi.",
                    );
                  } finally {
                    setMengirim(false);
                  }
                }}
                className="flex flex-1 flex-col gap-4 md:gap-5 lg:gap-[calc(20*var(--u))]"
              >
                {/* Nama */}
                <div className="flex flex-col gap-2 lg:gap-[calc(8*var(--u))]">
                  <label
                    htmlFor="nama"
                    className="label1 font-semibold text-[#0A3981] lg:text-[length:calc(16*var(--u))]"
                  >
                    Nama{" "}
                    <span className="font-normal text-[#999999]">
                      (opsional)
                    </span>
                  </label>

                  <input
                    id="nama"
                    name="nama"
                    type="text"
                    value={nama}
                    maxLength={100}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Contoh: Ferdyan Khamil"
                    className="body2 h-9 w-full rounded-lg border border-[#D4DFEF] bg-white px-3 text-[#333333] outline-none placeholder:text-[#AAAAAA] focus:border-[#2675B5] md:h-10 lg:h-[calc(40*var(--u))] lg:rounded-[calc(8*var(--u))] lg:px-[calc(12*var(--u))] lg:text-[length:calc(16*var(--u))]"
                  />

                  <p className="text-[13px] font-normal text-[#999999] lg:text-[length:calc(13*var(--u))]">
                    Kosongkan jika ingin mengirim secara anonim.
                  </p>
                </div>

                {/* Isi aspirasi */}
                <div className="flex flex-1 flex-col gap-2 lg:gap-[calc(8*var(--u))]">
                  <label
                    htmlFor="isi-aspirasi"
                    className="label1 font-semibold text-[#0A3981] lg:text-[length:calc(16*var(--u))]"
                  >
                    Isi Aspirasi <span className="text-red-500">*</span>
                  </label>

                  <div className="relative flex-1">
                    <textarea
                      id="isi-aspirasi"
                      name="aspirasi"
                      required
                      maxLength={1000}
                      value={aspirasi}
                      onChange={(e) => setAspirasi(e.target.value)}
                      placeholder="Ceritakan aspirasimu. Misalnya usulan kegiatan, kendala perkuliahan, atau masukan untuk pengurus..."
                      className="body2 min-h-[180px] w-full resize-none rounded-lg border border-[#D4DFEF] bg-white px-3 py-3 pb-7 leading-relaxed text-[#333333] outline-none placeholder:text-[#AAAAAA] focus:border-[#2675B5] md:h-full md:min-h-[150px] lg:min-h-[calc(150*var(--u))] lg:rounded-[calc(8*var(--u))] lg:px-[calc(12*var(--u))] lg:py-[calc(12*var(--u))] lg:pb-[calc(28*var(--u))] lg:text-[length:calc(16*var(--u))]"
                    />

                    <span className="absolute bottom-2 right-3 text-[9px] text-[#999999] lg:bottom-[calc(8*var(--u))] lg:right-[calc(12*var(--u))] lg:text-[length:calc(9*var(--u))]">
                      {aspirasi.length}/1000
                    </span>
                  </div>

                  <p className="body4 text-[#999999] lg:text-[length:calc(12*var(--u))]">
                    Tulis dengan sopan dan jelas agar mudah ditindaklanjuti.
                  </p>
                </div>

                {/* Tombol kirim */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between lg:gap-[calc(16*var(--u))]">
                  {errorKirim && (
                    <p role="alert" className="text-sm text-red-600 lg:text-[length:calc(14*var(--u))]">
                      {errorKirim}
                    </p>
                  )}
                  <Button
                    type="submit"
                    size="lg"
                    disabled={!aspirasi.trim() || mengirim}
                    className="relative z-10 h-[52px] w-full gap-4 rounded-xl bg-[#0A3981] px-[30px] text-white shadow-[0_10px_24px_-6px_rgba(13,71,161,0.45)] hover:bg-[#0A3981]/90 active:bg-[#082F6B] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none md:order-2 md:w-auto lg:h-[calc(52*var(--u))] lg:gap-[calc(16*var(--u))] lg:rounded-[calc(12*var(--u))] lg:px-[calc(30*var(--u))] lg:text-[length:calc(14*var(--u))]"
                  >
                    {mengirim ? "Mengirim..." : "Kirim Aspirasi"}
                  </Button>

                  <p className="body4 text-[#999999] md:max-w-[220px] lg:max-w-[calc(220*var(--u))] lg:text-[length:calc(12*var(--u))]">
                    Identitasmu hanya dapat dilihat oleh pengurus.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Garis bawah */}
        <div className="mt-8 md:mt-10 lg:mt-[calc(40*var(--u))]">
          <div className="mx-auto h-0 w-[280px] border-t border-[#6E6B6B] md:w-[400px] lg:w-[calc(500*var(--u))]" />
        </div>
      </div>
    </section>
  );
}