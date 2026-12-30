import type { CSSProperties } from "react";
import Image from "next/image";
import WaveDivider from "../../components/ornaments/waveDivider";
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

// Ribbon = gambar SVG + teks gradasi di atasnya (pola sama dengan Tentang Departemen)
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
          className="text-center font-['Plus_Jakarta_Sans'] text-[25px] font-bold leading-[1.2] lg:text-[length:calc(60*var(--u))] lg:leading-none"
          style={ribbon_text_style}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

// Jumlah kartu per baris untuk desktop.
// 1-3 kartu: satu baris. 4: 2+2. 5: 2+3. Lebih dari 5: maksimal 3 per baris.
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

  // Pecah kartu menjadi baris-baris sesuai aturan di atas
  const rows: ElemenDepartemen[][] = [];
  let cursor = 0;
  for (const size of getRowSizes(elemen.length)) {
    rows.push(elemen.slice(cursor, cursor + size));
    cursor += size;
  }

  return (
    <section
      className="@container relative isolate w-full overflow-x-clip [--u:1px] lg:[--u:calc(100cqw/1280)]"
      style={
        {
          "--dept-bg":
            "color-mix(in srgb, var(--kabinet-primary) 12%, var(--kabinet-bg))",
          background: "var(--dept-bg)",
        } as CSSProperties
      }
    >
      {/* Semua elemen mengalir normal (tanpa absolut), jadi tidak menumpuk dengan hero */}
      <div className="relative flex flex-col items-center px-6 pt-8 lg:block lg:px-0 lg:pt-0">
        {/* Pola latar: sama dengan hero */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src={`${asset_dir}/blobOverlay.webp`}
            alt=""
            fill
            unoptimized
            className="object-cover opacity-70 mix-blend-overlay"
            style={{
              filter: "blur(calc(8 * var(--u, 1px)))",
              ...mask("linear-gradient(to bottom, #000 25%, transparent 70%)"),
            }}
          />
          <Image
            src={`${asset_dir}/blobOverlay.webp`}
            alt=""
            fill
            unoptimized
            className="object-cover opacity-70 mix-blend-overlay"
            style={{
              filter: "blur(calc(35 * var(--u, 1px)))",
              ...mask(
                "linear-gradient(to bottom, transparent 25%, #000 75%, #000 calc(100% - 120 * var(--u, 1px)), transparent 100%)",
              ),
            }}
          />
        </div>

        {/* Judul ribbon: mobile 342x58, desktop 830x162 */}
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
            className="relative z-10 mt-6 h-[208px] w-[208px] object-contain lg:mx-auto lg:mt-[calc(23*var(--u))] lg:block lg:h-[calc(440*var(--u))] lg:w-[calc(440*var(--u))] lg:left-[calc(25*var(--u))]"
          />
        )}

        {/* Kartu: mobile satu kolom, desktop mengikuti pola baris. Semua ukurannya sama */}
        <div className="relative z-10 mt-2 flex w-full flex-col items-center gap-6 lg:mt-[calc(-25*var(--u))] lg:gap-[calc(41*var(--u))]">
          {rows.map((row, r) => (
            <ul
              key={r}
              className="flex w-full flex-col items-center gap-6 lg:flex-row lg:justify-center lg:gap-[calc(54*var(--u))]"
            >
              {row.map((item) => (
                <li
                  key={item.id}
                  className="flex min-h-[232px] w-full max-w-[342px] flex-col justify-center rounded-[20px] px-6 py-6 text-left lg:h-[calc(300*var(--u))] lg:min-h-0 lg:w-[calc(360*var(--u))] lg:max-w-none lg:rounded-[calc(16*var(--u))] lg:px-[calc(36*var(--u))] lg:py-[calc(24*var(--u))] lg:text-center"
                  style={{
                    background: "var(--kabinet-bg)",
                    borderWidth: "calc(2 * var(--u))",
                    borderStyle: "solid",
                    borderColor: "var(--kabinet-primary)",
                  }}
                >
                  {/* min-h dua baris supaya isi kartu sejajar */}
                  <h3
                    className="min-h-[43px] font-['Poppins'] text-[18px] font-bold leading-[1.2] lg:min-h-[calc(58*var(--u))] lg:text-[length:calc(24*var(--u))]"
                    style={{ color: "var(--kabinet-primary)" }}
                  >
                    {item.nama_elemen}
                  </h3>
                  {item.deskripsi_elemen && (
                    <p
                      className="mt-2 font-['Poppins'] text-[14px] leading-[22px] lg:mt-[calc(12*var(--u))] lg:text-[length:calc(18*var(--u))] lg:leading-[calc(27*var(--u))]"
                      style={{ color: body_color }}
                    >
                      {item.deskripsi_elemen}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>

        {/* Gelombang bawah: di aliran setelah kartu, jadi tidak menabrak kartu */}
        <div
          aria-hidden
          className="pointer-events-none relative z-0 mt-12 h-[260px] w-full lg:mt-[calc(60*var(--u))] lg:h-[calc(263*var(--u))]"
        >
          <div className="absolute inset-x-0 bottom-0">
            <WaveDivider />
          </div>
        </div>
      </div>
    </section>
  );
}