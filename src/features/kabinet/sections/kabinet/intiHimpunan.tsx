import WaveDivider from "../../components/ornaments/waveDivider";
import CarouselPeople from "../../components/carouselPeople";
import type { IntiMember } from "../../components/personCard";
import type { DepartemenInti } from "@/lib/types/interface";
import Image from "next/image";

export type IntiColorMap = {
  text?: string;
  carouselButton?: string;
  pagination?: string;
  ornament1?: string;
  ornament4?: string;
  gradientIntiBackground?: string;
  borderBottom?: string;
};

type Props = {
  data?: DepartemenInti;
  colorMap?: IntiColorMap;
  anggota?: IntiMember[];
  logoSrc?: string;
};

const default_logo = "/assets/kabinet/advayaCita/logo/logoInti.webp";
const default_bg = "/assets/kabinet/advayaCita/inti/backgroundInti.webp";

const default_anggota: IntiMember[] = [
  { id: 1, nama_anggota: "M. Ghaffari", jabatan: "Ketua Himpunan", foto_anggota: "/assets/kabinet/advayaCita/inti/orang/Muhammad Ghaffari (Kahim) 1.webp" },
  { id: 2, nama_anggota: "Anita Rahma", jabatan: "Wakil Ketua Himpunan", foto_anggota: "/assets/kabinet/advayaCita/inti/orang/Anita Deni Rahmawati (Wakahim) 1.webp" },
  { id: 3, nama_anggota: "Ikke Surya N.", jabatan: "Sekretaris I", foto_anggota: "/assets/kabinet/advayaCita/inti/orang/Ikke Surya Ningsih (Sekretaris I) 1.webp" },
  { id: 4, nama_anggota: "Robihul Ihsan L.", jabatan: "Sekretaris II", foto_anggota: "/assets/kabinet/advayaCita/inti/orang/Robihul Ihsan Lavano (Sekretaris II) 1.webp" },
  { id: 5, nama_anggota: "Aleyda Azkia F.", jabatan: "Bendahara I", foto_anggota: "/assets/kabinet/advayaCita/inti/orang/Aleyda Azkia Firani Masyithah (Bendahara I) 1.webp" },
  { id: 6, nama_anggota: "Anindya Z. A.", jabatan: "Bendahara II", foto_anggota: "/assets/kabinet/advayaCita/inti/orang/Anindya Zahir Adianputri (Bendahara II) 1.webp" },
];

export default function IntiHimpunanSection({ data, colorMap, anggota, logoSrc }: Props) {
  const members = data?.anggota?.length ? data.anggota : (anggota ?? default_anggota);
  const resolvedLogo = data?.logo_departemen || logoSrc || default_logo;

  return (
    <section
      className="@container relative w-full overflow-hidden pb-18 md:pb-32 [--u:1px] lg:[--u:calc(100cqw/1280)]" style={{
        background:
          "linear-gradient(180deg, var(--kabinet-bg, #FDF0E9) 65%, var(--kabinet-departemen-bg, #F0D7CB) 100%)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 select-none [--inti-fade-stop:94%] md:[--inti-fade-stop:84%]"
        style={{
          top: "35vw",
          backgroundImage: `url('${default_bg}')`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          maskImage: "linear-gradient(to bottom, black 0%, black var(--inti-fade-stop), transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black var(--inti-fade-stop), transparent 100%)",
        }}
      />
      <WaveDivider className="relative z-10" />

      <div className="relative z-20 mx-auto -mt-[20vw] flex max-w-6xl flex-col items-center px-4 pt-4 md:-mt-[10vw] md:pt-8 lg:max-w-none">
        {resolvedLogo ? (
          <Image
            src={resolvedLogo}
            alt="Logo Inti Himpunan"
            draggable={false}
            width={300}
            height={300}
            className="pointer-events-none mb-3 h-37.5 w-37.5 select-none object-contain lg:h-[calc(150*var(--u))] lg:w-[calc(150*var(--u))]"
          />
        ) : (
          <div className="mb-3 h-17.5 w-17.5" aria-hidden />
        )}

        <h2
          className="mb-6 bg-clip-text text-center text-4xl font-bold tracking-tight text-transparent md:mb-10 md:text-5xl lg:text-[calc(48*var(--u))]"
          style={{
            backgroundImage: "linear-gradient(180deg, #4F384D 0%, #994D93 100%)",
          }}
        >
          Inti Himpunan
        </h2>

        <CarouselPeople anggota={members} colorMap={colorMap} />
      </div>
    </section>
  );
}
