import type { CSSProperties } from "react";
import Image from "next/image";
import Cloud from "../../components/ornaments/cloud";
import type { Departemen } from "@/lib/types/interface";
import WaveDivider from "../../components/ornaments/waveDivider";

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
      className="@container relative w-full overflow-x-clip [--u:1px] lg:[--u:calc(100cqw/1280)]"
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
      <div className="relative h-[430px] w-full lg:h-[calc(852*var(--u))]">
        {/* settingan overlay untuk background blobpattern */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[calc(80*var(--u))] bottom-0 overflow-hidden select-none">
          <Image
            src={`${asset_dir}/blobOverlay.webp`}
            alt=""
            fill
            unoptimized
            draggable={false}
            className="pointer-events-none select-none object-cover opacity-70 mix-blend-overlay"
            style={{
              filter: "blur(calc(8 * var(--u, 1px)))",
              ...mask("linear-gradient(to bottom, #000 10%, transparent 65%)"),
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
                "linear-gradient(to bottom, transparent 10%, #000 55%, #000 calc(100% - 120 * var(--u, 1px)), transparent 100%)",
              ),
            }}
          />
        </div>

        {/* gelombang atas */}
        {/* <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] scale-y-[-1] lg:hidden"
        >
          <WaveDivider />
        </div> */}

        {/* judul */}
        <div className="absolute inset-x-0 top-[125px] z-10 flex justify-center px-6 lg:top-[calc(283*var(--u))] lg:px-0">
          <div className="flex w-full items-start justify-center lg:min-h-[calc(322*var(--u))] lg:w-[calc(956*var(--u))]">
            <h1
              className="text-balance text-center font-['Poppins'] font-bold uppercase leading-[1.4] tracking-[2px] text-[length:calc(33px*var(--fs))] lg:font-['Plus_Jakarta_Sans'] lg:font-extrabold lg:leading-none lg:tracking-normal lg:text-[length:calc(128*var(--u)*var(--fs))]"
              style={{
                color: "var(--kabinet-primary)",
                filter:
                  "drop-shadow(calc(3 * var(--u, 1px)) calc(3 * var(--u, 1px)) calc(7 * var(--u, 1px)) rgba(154, 66, 24, 0.7))",
              }}
            >
              {judul}
            </h1>
          </div>
        </div>

        {/* awan */}
        <Cloud
          side="left"
          className="z-[2] max-lg:!left-[-65px] top-[255px] max-lg:!w-[230px] lg:left-[calc(89.5*var(--u))] lg:top-[calc(595*var(--u))] lg:w-[calc(550*var(--u))]"
        />
        <Cloud
          side="right"
          className="z-[2] max-lg:!left-auto max-lg:!right-[-65px] top-[265px] max-lg:!w-[225px] origin-top scale-y-[0.83] lg:right-0 lg:top-[calc(624*var(--u))] lg:w-[calc(527*var(--u))]"
        />
      </div>
    </section>
  );
}