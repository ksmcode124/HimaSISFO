import Image from "next/image";
import { FaTrophy } from "react-icons/fa";
import { get_komunitas } from "../data/komunitas";

type PencapaianProps = {
  komunitasId: string;
};

export default function Pencapaian({ komunitasId }: PencapaianProps) {
  const komunitas = get_komunitas(komunitasId);

  if (!komunitas) return null;

  // buang entri kosong (photos: '') supaya next/image tidak error
  const items = (komunitas.achivement ?? [])
    .filter((item) => item.photos)
    .slice(0, 3);

  if (items.length === 0) return null;

  return (
    <section className="@container relative flex min-h-[420px] w-full flex-col items-center overflow-hidden bg-[#90CAF9] px-4 pb-10 pt-6 [--u:1px] lg:min-h-[calc(787*var(--u))] lg:px-[calc(32*var(--u))] lg:pb-[calc(64*var(--u))] lg:pt-[calc(56*var(--u))] lg:[--u:calc(100cqw/1280)]">
      {/* Background pola: kanan atas, di-blur, di-fade */}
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

      {/* Konten di atas background */}
      <div className="relative z-10 w-full max-w-[1055px] lg:max-w-[calc(1055*var(--u))]">
        {/* Judul + garis + ikon trophy */}
        <div className="flex items-center gap-3 lg:gap-[calc(32*var(--u))]">
          <h2
            style={{ fontFamily: "'Coolvetica', 'Coolvetica Rg', sans-serif" }}
            className="whitespace-nowrap text-[31px] leading-none tracking-[0.02em] text-[#EEF7FE] drop-shadow-[2px_2px_7px_rgba(0,0,0,0.3)] lg:text-[length:calc(95*var(--u))]"
          >
            PENCAPAIAN
          </h2>

          <div className="h-[2px] flex-1 bg-white/90 lg:h-[calc(2*var(--u))]" />

          <div
            className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-white lg:size-[calc(68*var(--u))]"
            style={{ boxShadow: "4px 4px 19px 0px rgba(0, 0, 0, 0.3)" }}
          >
            <FaTrophy className="text-[18px] text-[#1E6BB8] lg:text-[length:calc(30*var(--u))]" />
          </div>
        </div>

        {/* Kartu: scroll horizontal di HP, 3 kolom di desktop */}
        <div className="mt-6 flex snap-x snap-mandatory gap-[14px] overflow-x-auto pb-4 lg:mt-[calc(56*var(--u))] lg:justify-center lg:gap-[calc(45*var(--u))] lg:overflow-visible lg:pb-0">
          {items.map((item, index) => (
            <article
              key={`${item.photos}-${index}`}
              className="w-[230px] shrink-0 snap-center rounded-[20px] bg-white p-[10px] shadow-[0_8px_24px_rgba(0,0,0,0.15)] lg:w-[calc(319*var(--u))] lg:rounded-[calc(20*var(--u))] lg:p-[calc(14*var(--u))]"
            >
              <div className="relative aspect-[291/364] w-full overflow-hidden rounded-[14px] lg:rounded-[calc(16*var(--u))]">
                <Image
                  src={item.photos}
                  alt={item.name || `Pencapaian ${komunitas.name}`}
                  fill
                  sizes="(max-width: 1024px) 230px, 291px"
                  className="object-cover"
                />
              </div>

              <div className="flex items-center gap-3 px-1 pb-1 pt-3 text-[#0F446D] lg:gap-[calc(57*var(--u))] lg:px-[calc(4*var(--u))] lg:pb-[calc(4*var(--u))] lg:pt-[calc(16*var(--u))]">
                <h3 className="min-w-0 flex-1 font-['Poppins'] text-[14px] font-semibold leading-tight lg:text-[length:calc(24*var(--u))]">
                    {item.name}
                </h3>
                <span className="shrink-0 whitespace-nowrap font-['Poppins'] text-[11px] font-normal lg:text-[length:calc(18*var(--u))]">
                    {item.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}