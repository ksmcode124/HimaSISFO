import type { CSSProperties } from "react";
import Image from "next/image";
import type { Departemen, ElemenDepartemen } from "@/lib/types/interface";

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

const mask = (css: string): CSSProperties => ({
  maskImage: css,
  WebkitMaskImage: css,
});

// ribbon untuk judul "Filosofi Logo"
function Ribbon({ label, className }: { label: string; className: string }) {
  return (
    <div className={`relative flex max-w-full items-center justify-center ${className}`}>
      <Image
        src={`${asset_dir}/bgTulisanDepartemen.svg`}
        alt=""
        aria-hidden
        fill
        unoptimized
        draggable={false}
        className="pointer-events-none select-none object-fill"
      />
      <div className="relative z-10 flex w-full items-center justify-center px-9 py-2.5 lg:px-[calc(68*var(--u))]">
        <span
          className="pb-1 text-center font-['Plus_Jakarta_Sans'] text-[25px] font-bold leading-[1.25] lg:pb-[calc(6*var(--u))] lg:text-[length:calc(60*var(--u))] lg:leading-[1.2]"
          style={ribbon_text_style}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

// Jumlah kartu per baris untuk desktop.
function getRowSizes(count: number): number[] {
  if (count <= 0) return [];
  if (count <= 3) return [count];
  if (count === 4) return [2, 2];
  if (count === 5) return [2, 3];

  const sizes: number[] = [];
  let sisa = count;
  while (sisa > 0) {
    const ambil = Math.min(3, sisa);
    sizes.push(ambil);
    sisa -= ambil;
  }
  return sizes;
}

export default function FilosofiLogoSection({ data }: { data: Departemen }) {
  const elemen: ElemenDepartemen[] = data.elemen_departemen ?? [];

  // pecah kartu menjadi baris-baris sesuai aturan di atas
  const rows: ElemenDepartemen[][] = [];
  let cursor = 0;
  for (const size of getRowSizes(elemen.length)) {
    rows.push(elemen.slice(cursor, cursor + size));
    cursor += size;
  }

  return (
    <section
      className="@container relative w-full overflow-x-clip [--u:1px] lg:[--u:calc(100cqw/1280)]"
      style={
        {
          "--dept-bg":
            "color-mix(in srgb, var(--kabinet-primary) 12%, var(--kabinet-bg))",
          background: "var(--dept-bg)",
        } as CSSProperties
      }
    >
      {/* elemen tidak absolut, jadi tidak menumpuk dengan hero/awan */}
      <div className="relative flex flex-col items-center px-6 pt-24 pb-44 lg:block lg:px-0 lg:pt-[calc(310*var(--u))] lg:pb-[calc(520*var(--u))]">
        {/* pola latar: bersih di area atas/ribbon, lalu memudar masuk mulai tengah logo ke bawah */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src={`${asset_dir}/blobOverlay.webp`}
            alt=""
            fill
            unoptimized
            className="object-cover opacity-30 mix-blend-overlay"
            style={{
              filter: "blur(calc(6 * var(--u, 1px)))",
              ...mask(
                "linear-gradient(to bottom, transparent 40%, #000 52%)",
              ),
            }}
          />
        </div>

        {/* Judul ribbon */}
        <Ribbon
          label="Filosofi Logo"
          className="relative z-10 h-[58px] w-[342px] lg:mx-auto lg:h-[calc(162*var(--u))] lg:w-[calc(830*var(--u))]"
        />

        {/* Logo: mobile 208x208, desktop 440x440 (geser +25px sesuai Figma) */}
        {data.logo_departemen && (
          <Image
            src={data.logo_departemen}
            alt={`Logo ${data.nama_departemen}`}
            width={440}
            height={440}
            draggable={false}
            className="pointer-events-none relative z-10 mt-10 h-[208px] w-[208px] select-none object-contain lg:mx-auto lg:mt-[calc(64*var(--u))] lg:block lg:h-[calc(440*var(--u))] lg:w-[calc(440*var(--u))] lg:left-[calc(25*var(--u))]"
          />
        )}

        {/* Kartu: mobile satu kolom, desktop mengikuti pola baris. Semua ukurannya sama */}
        <div className="relative z-10 mt-8 flex w-full flex-col items-center gap-6 lg:mt-[calc(40*var(--u))] lg:gap-[calc(41*var(--u))]">
          {rows.map((row, r) => (
            <ul
              key={r}
              className={`flex w-full flex-col items-center gap-6 lg:flex-row lg:justify-center ${row.length === 2 ? "lg:gap-[calc(118*var(--u))]" : "lg:gap-[calc(54*var(--u))]"
                }`}
            >
              {row.map((item) => (
                <li
                  key={item.id}
                  className="flex min-h-0 w-full max-w-[342px] flex-col justify-center rounded-[16px] px-5 py-4 text-left lg:h-[calc(280*var(--u))] lg:w-[calc(360*var(--u))] lg:max-w-none lg:rounded-[calc(16*var(--u))] lg:px-[calc(36*var(--u))] lg:py-[calc(24*var(--u))] lg:text-center"
                  style={{
                    background: "var(--kabinet-bg)",
                    borderWidth: "calc(3 * var(--u))",
                    borderStyle: "solid",
                    borderColor: "var(--color-primary-brown-dark, #AF4B1B)",
                  }}
                >
                  <h3
                    className="font-['Poppins'] text-[18px] font-bold leading-[1.2] lg:text-[length:calc(24*var(--u))]"
                    style={{ color: "var(--color-primary-brown-dark, #AF4B1B)" }}
                  >
                    {item.nama_elemen}
                  </h3>
                  {item.deskripsi_elemen && (
                    <p
                      className="mt-2.5 text-justify font-['Poppins'] text-[14px] leading-[1.45] lg:mt-[calc(14*var(--u))] lg:text-[length:calc(16*var(--u))] lg:leading-[calc(24*var(--u))]"
                      style={{ color: "var(--color-primary-brown-dark, #AF4B1B)" }}
                    >
                      {item.deskripsi_elemen}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>

      </div>
    </section>
  );
}