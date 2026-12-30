import Image from "next/image";

type JerseySectionProps = {
  items?: string[];
};

export default function JerseySection({
  items = [],
}: JerseySectionProps) {
  const jerseyImages = items.filter((src) => src.trim() !== "");

  if (jerseyImages.length === 0) return null;

  return (
    <section className="@container relative flex min-h-[300px] w-full flex-col items-center justify-start bg-gradient-to-b from-[#E4F3FF] via-[#B8DDF8] to-[#8CC9F5] px-0 pb-6 [--u:1px] lg:min-h-[calc(580*var(--u))] lg:pb-[calc(40*var(--u))] lg:[--u:calc(100cqw/1280)]">

      {/* JUDUL */}
      <div className="mb-3 mt-3 flex items-center justify-center gap-2 lg:mb-[calc(20*var(--u))] lg:mt-[calc(32*var(--u))] lg:gap-[calc(16*var(--u))]">
        <h1
          style={{
            fontFamily: "'Coolvetica', 'Coolvetica Rg', sans-serif",
            textShadow: "4px 4px 19px rgba(0, 0, 0, 0.3)",
          }}
          className="text-[calc((100vw-60px)*96/1055)] leading-none tracking-normal text-[#1E87DB] lg:text-[length:calc(96*var(--u))]"
        >
          JERSEY
        </h1>

        <div className="flex h-[calc((100vw-60px)*68/1055)] w-[calc((100vw-60px)*68/1055)] items-center justify-center rounded-full border-2 border-[#1E87DB] bg-[#EAF6FF] lg:h-[calc(68*var(--u))] lg:w-[calc(68*var(--u))]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1E87DB"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[75%] w-[75%]"
          >
            <path d="M8 4 4 6 2 11l4 2 2-3v10h8V10l2 3 4-2-2-5-4-2c-.5 2-1.5 3-4 3S8.5 6 8 4Z" />
          </svg>
        </div>

        <h1
          style={{
            fontFamily: "'Coolvetica', 'Coolvetica Rg', sans-serif",
            textShadow: "4px 4px 19px rgba(0, 0, 0, 0.3)",
          }}
          className="text-[calc((100vw-60px)*96/1055)] leading-none tracking-normal text-[#1E87DB] lg:text-[length:calc(96*var(--u))]"
        >
          KAMI
        </h1>
      </div>

      {/* AREA JERSEY */}
      <div className="relative flex min-h-[240px] w-full items-center justify-center overflow-hidden lg:min-h-[calc(480*var(--u))]">

        {/* BACKGROUND WEBP */}
        <Image
          src="/assets/komunitas/backgroundJersey.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-fill"
        />

        {/* GAMBAR JERSEY */}
        <div className="relative z-10 flex min-h-[240px] w-full items-center justify-center gap-2 px-6 py-5 lg:min-h-[calc(480*var(--u))] lg:gap-[calc(32*var(--u))] lg:px-[calc(64*var(--u))] lg:py-[calc(32*var(--u))]">
          {jerseyImages.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="relative h-[210px] min-w-0 flex-1 max-w-[700px] lg:h-[calc(460*var(--u))] lg:max-w-[calc(700*var(--u))]"
            >
              <Image
                src={src}
                alt={`Jersey komunitas ${index + 1}`}
                fill
                sizes="(max-width: 768px) 45vw, 700px"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}