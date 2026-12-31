import Image from "next/image";
import { get_komunitas } from "../data/komunitas";

type DokumentasiProps = {
  komunitasId: string;
};

export default function Dokumentasi({ komunitasId }: DokumentasiProps) {
  const komunitas = get_komunitas(komunitasId);

  if (!komunitas) return null;

  const { dokumentasi, name } = komunitas;
  const [firstPhoto, secondPhoto, thirdPhoto] = dokumentasi;
  const alt = `Dokumentasi ${name}`;

  return (
    <section className="@container relative flex min-h-[316px] w-full flex-col items-center bg-[#90CAF9] [--u:1px] lg:min-h-[calc(613*var(--u))] lg:gap-[calc(24*var(--u))] lg:[--u:calc(100cqw/1280)]">
      <div className="mb-[11px] mt-[5px] flex h-[53px] w-full max-w-[332px] items-center lg:mb-[calc(14*var(--u))] lg:mt-[calc(27*var(--u))] lg:h-[calc(96*var(--u))] lg:max-w-[calc(1055*var(--u))]">
        <h1 style={{ fontFamily: "'Coolvetica', 'Coolvetica Rg', sans-serif" }}
          className="tracking-[0.02em] flex w-full items-center justify-between whitespace-nowrap text-[31px] leading-none text-[#EEF7FE] drop-shadow-[2px_2px_7px_rgba(0,0,0,0.3)] lg:text-[length:calc(95*var(--u))]">
          <span>DOKUMENTASI</span>
          <span>KEGIATAN</span>
        </h1>
      </div>

      <div className="grid h-[221px] w-full max-w-[340px] grid-cols-1 gap-[14px] md:h-[300px] md:max-w-[1055px] md:grid-cols-2 lg:h-[calc(370*var(--u))] lg:max-w-[calc(1092*var(--u))] lg:gap-[calc(14*var(--u))]">
        {/* Kiri: hanya tampil di desktop (foto yang sama, 2 kali) */}
        <div className="hidden grid-rows-2 gap-3 md:grid lg:gap-[calc(12*var(--u))]">
          <div className="relative overflow-hidden rounded-2xl lg:rounded-[calc(16*var(--u))]">
            <Image
              src={firstPhoto}
              alt={alt}
              fill
              sizes="50vw"
              className="object-cover"
            />
          </div>
          <div className="relative overflow-hidden rounded-2xl lg:rounded-[calc(16*var(--u))]">
            <Image
              src={secondPhoto}
              alt={alt}
              fill
              sizes="50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Kanan: selalu tampil (satu-satunya foto di HP) */}
        <div className="relative overflow-hidden rounded-2xl lg:rounded-[calc(16*var(--u))]">
          <Image
            src={thirdPhoto}
            alt={alt}
            fill
            sizes="(max-width: 768px) 340px, 50vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}