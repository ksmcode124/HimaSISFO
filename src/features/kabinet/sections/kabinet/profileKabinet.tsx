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
      className="@container relative w-full overflow-x-clip [--u:1px] lg:overflow-hidden lg:[--u:calc(100cqw/1280)]"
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
        className="pointer-events-none absolute inset-x-0 z-0 hidden lg:top-[calc(-263*var(--u))] lg:block"
      >
        <WaveDivider />
      </div>

      {/* Blob krem + pola */}
      <svg
        aria-hidden
        viewBox="0 0 1280 946"
        className="pointer-events-none absolute inset-x-0 -top-10 z-[1] h-auto w-full select-none lg:top-[calc(-90*var(--u))]"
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
            y="40"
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
        side="left"
        className="z-[2] hidden lg:block lg:top-[calc(510*var(--u))] lg:left-[calc(-65*var(--u))] lg:w-[calc(640*var(--u))]"
      />
      <Cloud
        side="right"
        className="z-[2] hidden lg:block lg:top-[calc(500*var(--u))] lg:right-[calc(-55*var(--u))] lg:w-[calc(560*var(--u))]"
      />

      <div className="relative z-10 mx-auto flex w-full flex-col items-center px-6 pb-[150px] pt-[110px] lg:px-0 lg:pb-[calc(132*var(--u))] lg:pt-[calc(180*var(--u))]">        <h2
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
            draggable={false}
            priority
            className="pointer-events-none mt-8 h-[215px] w-[215px] select-none object-contain lg:mt-[calc(43*var(--u))] lg:h-auto lg:w-[calc(420*var(--u))]"
          />
        )}

        <ul className="mt-12 flex w-full flex-col items-center gap-14 lg:mt-[calc(346*var(--u))] lg:w-[calc(934*var(--u))] lg:flex-row lg:flex-wrap lg:items-stretch lg:justify-center lg:gap-x-[calc(54*var(--u))] lg:gap-y-[calc(41*var(--u))]">
          {elemen_logo.map((elemen, i) => (
            <li
              key={elemen.id}
              className={[
                "relative flex w-full max-w-[329px] flex-col items-center justify-center rounded-2xl px-[38px] py-3 text-center lg:max-w-none lg:rounded-[calc(16*var(--u))] lg:px-[calc(36*var(--u))] lg:py-[calc(24*var(--u))]",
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
                  draggable={false}
                  className="pointer-events-none h-[72px] w-auto select-none object-contain lg:h-[calc(72*var(--u))]"
                />
              )}
              <h3 className="mt-2 font-['Poppins'] text-[18px] font-semibold lg:text-[length:calc(20*var(--u))]">
                {elemen.nama_elemen}
              </h3>
              {elemen.deskripsi_elemen && (
                <p className="mt-2 text-justify font-['Poppins'] text-[14px] leading-[22px] lg:text-justify lg:text-[length:calc(16*var(--u))] lg:leading-[calc(26*var(--u))]">
                  {elemen.deskripsi_elemen}
                </p>
              )}
              {/* awan di mobile */}
              {i === 1 && (
                <Cloud side="left" className="pointer-events-none z-20 w-[60cqw]! left-[calc(50%-60vw)]! top-[calc(100%-17cqw)] lg:hidden" />
              )}
              {i === 0 && (
                <Cloud side="right" className="pointer-events-none z-20 w-[48cqw]! right-[calc(50%-55vw)]! top-[calc(100%-17cqw)] lg:hidden" />
              )}
              {i === 2 && (
                <Cloud side="right" className="pointer-events-none z-20 w-[48cqw]! right-[calc(50%-55vw)]! top-[calc(100%-17cqw)] lg:hidden" />)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}