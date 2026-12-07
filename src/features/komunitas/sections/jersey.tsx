
import Image from "next/image";

type JerseySectionProps = {
  fotoJersey: string | null;
};

export default function JerseySection({
  fotoJersey,
}: JerseySectionProps) {
  if (!fotoJersey) return null;

  return (
    <section className="flex min-h-[300px] w-full flex-col items-center justify-start bg-gradient-to-b from-[#E4F3FF] via-[#B8DDF8] to-[#8CC9F5] px-0 pb-6 lg:min-h-[580px] lg:pb-10">

      {/* JUDUL */}
      <div className="mb-3 mt-3 flex items-center justify-center gap-2 lg:mb-5 lg:mt-8 lg:gap-4">
        <h1
          style={{
            fontFamily: "'Coolvetica', 'Coolvetica Rg', sans-serif",
            textShadow: "4px 4px 19px rgba(0, 0, 0, 0.3)",
          }}
          className="text-[calc((100vw-60px)*96/1055)] leading-none tracking-normal text-[#1E87DB] lg:text-[96px]"
        >
          JERSEY
        </h1>

        <div className="flex h-[calc((100vw-60px)*68/1055)] w-[calc((100vw-60px)*68/1055)] items-center justify-center rounded-full border-2 border-[#1E87DB] bg-[#EAF6FF] lg:h-[68px] lg:w-[68px]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1E87DB"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[75%] w-[75%]"
          >
            <path d="M8 4 4 6 2 11l4 2 2-3v10h8V10l2 3 2 3 4-2-2-5-4-2c-.5 2-1.5 3-4 3S8.5 6 8 4Z" />
          </svg>
        </div>

        <h1
          style={{
            fontFamily: "'Coolvetica', 'Coolvetica Rg', sans-serif",
            textShadow: "4px 4px 19px rgba(0, 0, 0, 0.3)",
          }}
          className="text-[calc((100vw-60px)*96/1055)] leading-none tracking-normal text-[#1E87DB] lg:text-[96px]"
        >
          KAMI
        </h1>
      </div>

      {/* AREA JERSEY */}
      <div className="relative flex min-h-[240px] w-full items-center justify-center overflow-hidden lg:min-h-[480px]">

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
        <div className="relative z-10 flex min-h-[240px] w-full items-center justify-center px-6 py-5 lg:min-h-[480px] lg:px-16 lg:py-8">
          <div className="relative h-[210px] w-full max-w-[700px] lg:h-[460px]">
            <Image
              src={fotoJersey}
              alt="Jersey komunitas"
              fill
              sizes="(max-width: 768px) 90vw, 700px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
