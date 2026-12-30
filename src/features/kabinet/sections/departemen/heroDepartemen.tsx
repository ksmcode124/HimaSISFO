import type { CSSProperties } from "react";
import Image from "next/image";
import Cloud from "../../components/ornaments/cloud";
import type { Departemen } from "@/lib/types/interface";

const asset_dir = "/assets/kabinet/advayaCita/components";

const mask = (css: string): CSSProperties => ({
  maskImage: css, //ngasih efek memudar
  WebkitMaskImage: css, 
});

export default function DepartemenHeroSection({ data }: { data: Departemen }) {
  const nama = (data.nama_departemen ?? "").trim();
  if (!nama) return null;

  const kata_terpanjang = Math.max(
    1,
    ...nama.split(/\s+/).map((k) => k.replace(/[^A-Za-z0-9]/g, "").length),
  );
  const faktor = Math.min(1, 11 / kata_terpanjang);

  // "&" dilekatkan ke kata sebelumnya supaya baris baru dimulai dari kata berikutnya
  const judul = nama.replace(/\s+&\s+/g, "\u00A0& ");

  return (
    <section
      className="@container relative z-10 w-full overflow-x-clip [--u:1px] lg:[--u:calc(100cqw/1280)]"
      style={
        {
          // warna dasar sama dengan section Profil Kabinet
          "--dept-bg":
            "color-mix(in srgb, var(--kabinet-primary) 12%, var(--kabinet-bg))",
          "--fs": faktor,
          background: "var(--dept-bg)",
        } as CSSProperties
      }
    >
      <div className="relative h-[560px] w-full lg:h-[calc(852*var(--u))]">
        {/* settingan overlay untuk background blobpattern */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden select-none">
          <Image
            src={`${asset_dir}/blobOverlay.webp`}
            alt=""
            fill
            unoptimized
            draggable={false}
            className="pointer-events-none select-none object-cover opacity-70 mix-blend-overlay"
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
            draggable={false}
            className="pointer-events-none select-none object-cover opacity-70 mix-blend-overlay"
            style={{
              filter: "blur(calc(35 * var(--u, 1px)))",
              ...mask(
                "linear-gradient(to bottom, transparent 25%, #000 75%, #000 calc(100% - 120 * var(--u, 1px)), transparent 100%)",
              ),
            }}
          />
        </div>

        {/* judul */}
        <div className="absolute inset-x-0 top-[130px] z-10 flex justify-center px-6 lg:top-[calc(283*var(--u))] lg:px-0">
          <div className="flex w-full items-center justify-center lg:h-[calc(322*var(--u))] lg:w-[calc(956*var(--u))]">
            <h1
              className="text-balance text-center font-extrabold uppercase leading-none text-[length:calc(44px*var(--fs))] lg:text-[length:calc(128*var(--u)*var(--fs))]"
              style={{
                fontFamily: "var(--font-jakarta, 'Plus Jakarta Sans'), sans-serif",
                color: "var(--kabinet-primary)",
                filter:
                  "drop-shadow(0 calc(4 * var(--u, 1px)) calc(8 * var(--u, 1px)) rgba(120, 40, 10, 0.35))",
              }}
            >
              {judul}
            </h1>
          </div>
        </div>

        {/* awan */}
        <Cloud
          side="left"
          offset={89.5}
          className="z-[2] hidden lg:block lg:top-[calc(595*var(--u))]"
        />
        <Cloud
          side="right"
          className="z-[2] hidden origin-top scale-y-[0.83] lg:block lg:top-[calc(624*var(--u))]"
        />
      </div>
    </section>
  );
}