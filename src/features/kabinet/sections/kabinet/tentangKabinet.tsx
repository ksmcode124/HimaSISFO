import type { CSSProperties } from "react";
import Image from "next/image";
import type { Kabinet } from "../../types";

const asset_dir = "/assets/kabinet/advayaCita/components";

const body_color = "color-mix(in srgb, var(--kabinet-text) 60%, #000)";

const ribbon_text_style: CSSProperties = {
  backgroundImage:
    "linear-gradient(to bottom, var(--kabinet-bg), color-mix(in srgb, var(--kabinet-bg) 55%, var(--kabinet-primary)))",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  filter: "drop-shadow(0 calc(2 * var(--u)) calc(3 * var(--u)) rgba(0, 0, 0, 0.3))",
};

// ribbon = gambar SVG + teks di atasnya
function Ribbon({
  src,
  label,
  className,
  text_class,
}: {
  src: string;
  label: string;
  className: string;
  text_class: string;
}) {
  return (
    <div className={`relative max-w-full ${className}`}>
      <Image src={src} alt="" aria-hidden fill unoptimized className="object-contain" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`font-['Poppins'] font-semibold leading-none ${text_class}`}
          style={ribbon_text_style}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

function BoldFirstWord({ text }: { text: string }) {
  const [first, ...rest] = text.split(" ");
  return (
    <>
      <strong className="font-bold">{first}</strong>
      {rest.length > 0 && ` ${rest.join(" ")}`}
    </>
  );
}

interface TentangKabinetProps {
  currentKabinet: Kabinet;
}

export default function TentangKabinet({ currentKabinet }: TentangKabinetProps) {
  if (!currentKabinet) return null;

  const paragraf = (currentKabinet.deskripsi ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  // misi di data berupa satu string "1. ...\n2. ..."; nomor dibuang karena <ol> membuat nomornya
  const misi_items = (currentKabinet.misi ?? "")
    .split("\n")
    .map((s) => s.replace(/^\s*\d+\.\s*/, "").trim())
    .filter(Boolean);

  const body_class =
    "text-justify font-['Poppins'] text-[14px] leading-[22px] lg:text-[length:calc(20*var(--u))]";

  return (
    <section
      className="@container relative w-full overflow-hidden [--u:1px] lg:[--u:calc(100cqw/1280)]"
      style={
        {
          "--profil-bg":
            "color-mix(in srgb, var(--kabinet-primary) 12%, var(--kabinet-bg))",
          background: "var(--profil-bg)",
        } as CSSProperties
      }
    >
      {/* ===== Tentang Kabinet ===== */}
      <div className="relative z-10 flex flex-col items-center px-6 pb-8 pt-10 lg:px-0 lg:pb-[calc(28*var(--u))] lg:pt-[calc(18*var(--u))]">
        <Ribbon
          src={`${asset_dir}/backgroundTulisan.svg`}
          label="Tentang Kabinet"
          className="h-[82px] w-full max-w-[390px] lg:h-[calc(162*var(--u))] lg:w-[calc(700*var(--u))]"
          text_class="text-[28px] lg:text-[length:calc(60*var(--u))]"
        />
        <div className="mt-6 flex w-full flex-col items-center gap-4 lg:mt-[calc(24*var(--u))] lg:w-[calc(1121*var(--u))] lg:flex-row lg:items-stretch lg:justify-between">
          {paragraf.map((p) => (
            <p
              key={p}
              className={`${body_class} w-[271px] max-w-full lg:w-[calc(440*var(--u))] lg:leading-[calc(37.37*var(--u))]`}
              style={{ color: body_color }}
            >
              <BoldFirstWord text={p} />
            </p>
          ))}
        </div>
      </div>

      {/* ===== Visi & Misi ===== */}
      <div className="relative px-6 pb-20 pt-4 lg:h-[calc(1255*var(--u))] lg:px-0 lg:pb-0 lg:pt-0">
        {/* Pola di bagian bawah, memudar ke atas */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] lg:h-[calc(700*var(--u))]"
          style={{
            maskImage: "linear-gradient(to bottom, transparent, #000 45%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 45%)",
          }}
        >
          <Image
            src={`${asset_dir}/blobPattern.webp`}
            alt=""
            fill
            unoptimized
            className="object-cover opacity-60"
          />
        </div>

        {/* Kuas: kanan atas dan kiri (dicerminkan), desktop saja */}
        <Image
          src={`${asset_dir}/bgBrush.svg`}
          alt=""
          aria-hidden
          width={0}
          height={0}
          unoptimized
          className="pointer-events-none absolute right-0 hidden h-auto max-w-none lg:top-[calc(20*var(--u))] lg:block"
          style={{ width: "calc(650 * var(--u, 1px))" }}
        />
        <Image
          src={`${asset_dir}/bgBrush.svg`}
          alt=""
          aria-hidden
          width={0}
          height={0}
          unoptimized
          className="pointer-events-none absolute left-0 hidden h-auto max-w-none -scale-x-100 lg:top-[calc(380*var(--u))] lg:block"
          style={{ width: "calc(640 * var(--u, 1px))" }}
        />

        {/* Visi */}
        <div className="relative flex flex-col items-center lg:absolute lg:left-[calc(79*var(--u))] lg:top-[calc(63*var(--u))] lg:items-start">
          <Ribbon
            src={`${asset_dir}/bgTulisanVisiMisi.svg`}
            label="Visi"
            className="h-[69px] w-[146px] lg:h-[calc(140*var(--u))] lg:w-[calc(300*var(--u))]"
            text_class="text-[28px] lg:text-[length:calc(60*var(--u))]"
          />
          <p
            className={`${body_class} mt-[10px] w-[286px] max-w-full lg:ml-[calc(14*var(--u))] lg:mt-[calc(24*var(--u))] lg:w-[calc(856*var(--u))] lg:leading-[calc(36*var(--u))]`}
            style={{ color: body_color }}
          >
            {currentKabinet.visi}
          </p>
        </div>

        {/* Misi */}
        <div className="relative mt-10 flex w-full flex-col items-center lg:absolute lg:right-[calc(79*var(--u))] lg:top-[calc(435*var(--u))] lg:mt-0 lg:w-auto lg:items-end">
          <Ribbon
            src={`${asset_dir}/bgTulisanVisiMisi.svg`}
            label="Misi"
            className="h-[69px] w-[146px] lg:h-[calc(140*var(--u))] lg:w-[calc(300*var(--u))]"
            text_class="text-[28px] lg:text-[length:calc(60*var(--u))]"
          />
          <ol
            className={`${body_class} mt-[10px] w-[286px] max-w-full list-decimal pl-5 lg:mt-[calc(24*var(--u))] lg:w-[calc(856*var(--u))] lg:pl-[calc(26*var(--u))] lg:leading-[calc(36*var(--u))]`}
            style={{ color: body_color }}
          >
            {misi_items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* Peleburan ke warna halaman di dasar section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[120px] lg:h-[calc(200*var(--u))]"
        style={{ background: "linear-gradient(to bottom, transparent, var(--kabinet-bg))" }}
      />
    </section>
  );
}