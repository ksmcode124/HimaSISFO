
import Image from "next/image";
import { FaTrophy } from "react-icons/fa";

type PencapaianItem = {
  id_pencapaian: number;
  foto_pencapaian: string | null;
  judul: string;
  tanggal_pencapaian: string;
  deskripsi: string | null;
};

type PencapaianProps = {
  namaKomunitas: string;
  pencapaian: PencapaianItem[];
};

export default function Pencapaian({
  namaKomunitas,
  pencapaian,
}: PencapaianProps) {
  const items = (pencapaian ?? [])
    .filter((item) => item.foto_pencapaian)
    .slice(0, 3);

  if (items.length === 0) return null;

  return (
    <section className="relative flex min-h-[420px] w-full flex-col items-center overflow-hidden bg-[#90CAF9] px-4 pb-10 pt-6 lg:min-h-[787px] lg:px-8 lg:pb-16 lg:pt-14">
      {/* Background pola */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-[75%] mix-blend-screen lg:w-[55%]"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 90% at 100% 0%, black 25%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 90% at 100% 0%, black 25%, transparent 75%)",
        }}
      >
        <Image
          src="/assets/komunitas/pencapaian-bg.webp"
          alt=""
          fill
          sizes="(max-width: 1024px) 75vw, 55vw"
          className="object-cover opacity-40 blur-[6px] invert"
        />
      </div>

      {/* Konten */}
      <div className="relative z-10 w-full max-w-[1055px]">
        {/* Judul */}
        <div className="flex items-center gap-3 lg:gap-8">
          <h2
            style={{ fontFamily: "'Coolvetica', 'Coolvetica Rg', sans-serif" }}
            className="whitespace-nowrap text-[31px] leading-none tracking-[0.02em] text-[#EEF7FE] drop-shadow-[2px_2px_7px_rgba(0,0,0,0.3)] lg:text-[95px]"
          >
            PENCAPAIAN
          </h2>

          <div className="h-[2px] flex-1 bg-white/90" />

          <div
            className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-white lg:size-[68px]"
            style={{ boxShadow: "4px 4px 19px 0px rgba(0, 0, 0, 0.3)" }}
          >
            <FaTrophy className="text-[18px] text-[#1E6BB8] lg:text-[30px]" />
          </div>
        </div>

        {/* Kartu pencapaian */}
        <div className="mt-6 flex snap-x snap-mandatory gap-[14px] overflow-x-auto pb-4 lg:mt-14 lg:justify-center lg:gap-[45px] lg:overflow-visible lg:pb-0">
          {items.map((item) => (
            <article
              key={item.id_pencapaian}
              className="w-[230px] shrink-0 snap-center rounded-[20px] bg-white p-[10px] shadow-[0_8px_24px_rgba(0,0,0,0.15)] lg:w-[319px] lg:p-[14px]"
            >
              <div className="relative aspect-[291/364] w-full overflow-hidden rounded-[14px] lg:rounded-[16px]">
                <Image
                  src={item.foto_pencapaian!}
                  alt={item.judul || `Pencapaian ${namaKomunitas}`}
                  fill
                  sizes="(max-width: 1024px) 230px, 291px"
                  className="object-cover"
                />
              </div>

              <div className="flex items-center gap-3 px-1 pb-1 pt-3 text-[#0F446D] lg:gap-[57px] lg:pt-4">
                <h3 className="min-w-0 flex-1 font-['Poppins'] text-[14px] font-semibold leading-tight lg:text-[24px]">
                  {item.judul}
                </h3>

                <span className="shrink-0 whitespace-nowrap font-['Poppins'] text-[11px] font-normal lg:text-[18px]">
                  {new Date(item.tanggal_pencapaian).toLocaleDateString(
                    "id-ID",
                    {
                      month: "short",
                      year: "numeric",
                    }
                  )}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}