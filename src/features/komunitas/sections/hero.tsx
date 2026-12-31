import Image from "next/image";
import Link from "next/link";

interface HeroSectionProps {
  namaKomunitas: string;
  deskripsi: string;
  fotoBanner: string;
  iconKomunitas?: string;
  titleFontSize?: string;
}

export default function HeroSection({
  namaKomunitas,
  deskripsi,
  fotoBanner,
  iconKomunitas,
  titleFontSize,
}: HeroSectionProps) {
  const shortName = namaKomunitas.replace(/^komunitas\s+/i, "");
  const resolvedFontSize =
    titleFontSize ?? (shortName.toLowerCase() === "arak-arakan" ? "86px" : "96px");
  const numericFontSize = parseInt(resolvedFontSize, 10) || 96;
  const mobileFontSize = `calc((100vw - 60px) * ${numericFontSize} / 1055)`;
  const mdFontSize = `${Math.round((numericFontSize * 720) / 1055)}px`;

  return (
    <section
      className="@container relative w-full overflow-hidden px-[30px] pb-12 pt-[90px] [--u:1px] md:px-8 md:pt-[130px] lg:px-[calc(64*var(--u))] lg:pb-[calc(48*var(--u))] lg:pt-[calc(130*var(--u))] lg:[--u:calc(100cqw/1280)]"
      style={{
        background: "linear-gradient(180deg, #E6F3FD 0%, #D8EDFD 50%, #CDE7FC 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] md:h-[620px] lg:h-[calc(620*var(--u))]"
        style={{
          maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
        }}
      >
        <Image
          src="/assets/komunitas/hero-bg.svg"
          alt=""
          fill
          className="object-cover object-top opacity-50"
          priority
        />
      </div>

      <div className="relative mx-auto w-full md:max-w-[720px] lg:max-w-[calc(1055*var(--u))]">
        <div className="mb-3 flex items-center font-title text-sm font-medium leading-none tracking-normal sm:text-base md:mb-6 md:text-2xl lg:mb-[calc(24*var(--u))] lg:text-[length:calc(32*var(--u))]">
          <Link href="/#komunitas" className="text-[#1A78C2] no-underline">
            Beranda
          </Link>
          <span className="mx-2 text-[#1A78C2] lg:mx-[calc(8*var(--u))]">/</span>
          <span className="text-[#0F446D]">Komunitas {shortName}</span>
        </div>

        <div className="relative w-full aspect-[331/230] md:aspect-[1055/734] lg:max-w-[calc(1055*var(--u))] lg:max-h-[calc(734*var(--u))] overflow-hidden rounded-xl md:rounded-2xl lg:rounded-[calc(16*var(--u))] shadow-md">
          <Image
            src={fotoBanner}
            alt={`Foto Komunitas ${shortName}`}
            fill
            sizes="(max-width: 768px) calc(100vw - 60px), (max-width: 1055px) 100vw, 1055px"
            className="object-cover"
            priority
          />
        </div>

        <div
          className="mt-3 flex w-full items-center justify-between gap-1.5 sm:mt-4 sm:gap-3 md:mt-6 lg:mt-[calc(32*var(--u))] lg:gap-[calc(8*var(--u))]"
          style={
            {
              "--title-fs-mobile": mobileFontSize,
              "--title-fs-md": mdFontSize,
              "--title-fs-lg": `calc(${numericFontSize} * var(--u))`,
            } as React.CSSProperties
          }
        >
          <h1
            className="font-normal uppercase tracking-normal text-[#1E87DB] leading-none text-left whitespace-nowrap text-[length:var(--title-fs-mobile)] md:text-[length:var(--title-fs-md)] lg:text-[length:var(--title-fs-lg)]"
            style={{
              fontFamily: "'Coolvetica', 'Coolvetica Rg', sans-serif",
              textShadow: "4px 4px 19px rgba(0, 0, 0, 0.3)",
            }}
          >
            KOMUNITAS
          </h1>

          {iconKomunitas && (
            <div className="flex flex-1 items-center justify-center">
              <div
                className="relative size-[calc((100vw-60px)*68/1055)] md:size-[46px] lg:size-[calc(68*var(--u))] shrink-0 rounded-full"
                style={{ boxShadow: "4px 4px 19px 0px rgba(0, 0, 0, 0.3)" }}
              >
                <Image
                  src={iconKomunitas}
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          )}

          <h1
            className="font-normal uppercase tracking-normal text-[#1E87DB] leading-none text-right whitespace-nowrap text-[length:var(--title-fs-mobile)] md:text-[length:var(--title-fs-md)] lg:text-[length:var(--title-fs-lg)]"
            style={{
              fontFamily: "'Coolvetica', 'Coolvetica Rg', sans-serif",
              textShadow: "4px 4px 19px rgba(0, 0, 0, 0.3)",
            }}
          >
            {shortName}
          </h1>
        </div>

        <p className="mt-3 text-justify text-sm leading-relaxed text-[#2B2B2B] sm:mt-4 sm:text-base md:mt-6 lg:mt-[calc(24*var(--u))] lg:text-[length:calc(18*var(--u))]">
          {deskripsi}
        </p>
      </div>
    </section>
  );
}

