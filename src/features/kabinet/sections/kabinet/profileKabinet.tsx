import type { CSSProperties } from "react";
import Image from "next/image";
import WaveDivider from "../../components/ornaments/waveDivider";
import Cloud from "../../components/ornaments/cloud";
import type { Kabinet } from "../../types";

const asset_dir = "/assets/kabinet/advayaCita/components";

interface ProfileKabinetProps {
  currentKabinet: Kabinet;
}

export default function ProfileKabinet({ currentKabinet }: ProfileKabinetProps) {
  if (!currentKabinet) return null;

  const { logo, elemen_logo, nama_kabinet } = currentKabinet;

  return (
    <section
      id="profil-kabinet"
      className="@container relative w-full overflow-hidden [--u:1px] lg:[--u:calc(100cqw/1280)]"
      style={
        {
          "--profil-bg":
            "color-mix(in srgb, var(--kabinet-primary) 12%, var(--kabinet-bg))",
          background: "var(--profil-bg)",
        } as CSSProperties
      }
    >
      {/* Lanjutan gelombang hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-[220px] z-0 lg:top-[calc(-263*var(--u))]"
      >
        <WaveDivider />
      </div>

      {/* Blob krem + pola */}
      <svg
        aria-hidden
        viewBox="0 0 1280 946"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-auto w-full"
      >
        <defs>
          <clipPath id="profil_blob_clip">
            <path d="M0 946 V330 C70 190 170 120 330 112 C480 105 560 160 720 130 C860 104 950 50 1090 70 C1190 84 1250 120 1280 150 V946 Z" />
          </clipPath>
          <linearGradient id="profil_pattern_fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.45" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id="profil_pattern_mask">
            <rect width="1280" height="946" fill="url(#profil_pattern_fade)" />
          </mask>
        </defs>
        <g clipPath="url(#profil_blob_clip)">
          <rect width="1280" height="946" style={{ fill: "var(--profil-bg)" }} />
          <image
            href={`${asset_dir}/blobPattern.webp`}
            width="1280"
            height="946"
            preserveAspectRatio="xMidYMid slice"
            opacity="0.45"
            mask="url(#profil_pattern_mask)"
          />
        </g>
      </svg>

      {/* Awan: mobile dan desktop */}
      <Cloud
        side="right"
        className="z-[2] lg:hidden top-[653px] left-[221px] w-[289px] rotate-[-5.74deg]"
      />
      <Cloud
        side="left"
        className="z-[2] lg:hidden top-[958px] left-[-141px] w-[289px] rotate-[171.18deg]"
      />
      <Cloud
        side="right"
        className="z-[2] lg:hidden top-[1261px] left-[235px] w-[272px] rotate-[1.84deg]"
      />

      <div className="relative z-10 mx-auto flex w-full flex-col items-center px-6 pb-16 pt-[110px] lg:px-0 lg:pb-[calc(132*var(--u))] lg:pt-[calc(180*var(--u))]">
        <h2
          className="bg-clip-text text-center font-['Poppins'] text-[36px] font-bold uppercase leading-none text-transparent lg:text-[length:calc(64*var(--u))]"
          style={{ backgroundImage: "var(--kabinet-gradient-text)" }}
        >
          Profil Kabinet
        </h2>

        {logo && (
          <Image
            src={logo}
            alt={`Logo Kabinet ${nama_kabinet}`}
            width={420}
            height={420}
            priority
            className="mt-8 h-[215px] w-[215px] object-contain lg:mt-[calc(43*var(--u))] lg:h-auto lg:w-[calc(420*var(--u))]"
          />
        )}

        <ul className="mt-12 flex w-full flex-col items-center gap-14 lg:mt-[calc(346*var(--u))] lg:w-[calc(934*var(--u))] lg:flex-row lg:flex-wrap lg:items-stretch lg:justify-center lg:gap-x-[calc(54*var(--u))] lg:gap-y-[calc(41*var(--u))]">
          {elemen_logo.map((elemen, i) => (
            <li
              key={elemen.id}
              className={[
                "flex w-full max-w-[329px] flex-col items-center justify-center rounded-2xl px-[38px] py-3 text-center lg:max-w-none lg:rounded-[calc(16*var(--u))] lg:px-[calc(36*var(--u))] lg:py-[calc(24*var(--u))]",
                i === 2
                  ? "lg:min-h-[calc(286*var(--u))] lg:w-[calc(532*var(--u))]"
                  : "lg:min-h-[calc(359*var(--u))] lg:w-[calc(440*var(--u))]",
              ].join(" ")}
              style={{
                background: "var(--kabinet-bg)",
                borderWidth: "calc(3 * var(--u))",
                borderColor: "var(--kabinet-primary)",
                color: "var(--kabinet-accent)",
              }}
            >
              {elemen.gambar_elemen && (
                <Image
                  src={elemen.gambar_elemen}
                  alt=""
                  width={72}
                  height={72}
                  className="h-[72px] w-auto object-contain lg:h-[calc(72*var(--u))]"
                />
              )}
              <h3 className="mt-2 font-['Poppins'] text-[18px] font-semibold lg:text-[length:calc(20*var(--u))]">
                {elemen.nama_elemen}
              </h3>
              {elemen.deskripsi_elemen && (
                <p className="mt-2 text-center font-['Poppins'] text-[14px] leading-[22px] lg:text-justify lg:text-[length:calc(16*var(--u))] lg:leading-[calc(26*var(--u))]">
                  {elemen.deskripsi_elemen}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}