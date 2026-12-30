"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const fotoKabinet = [
  {
    id: 1,
    src: "/assets/kabinet/advayaCita/kabinet1.webp",
    alt: "Kabinet Advaya Cita",
    fit: "cover",
    position: "100% 50%",
  },
  {
    id: 2,
    src: "/assets/kabinet/advayaCita/Advo.webp",
    alt: "Kabinet Advaya Cita",
    fit: "cover",
    position: "55% 50%",
  },
  {
    id: 3,
    src: "/assets/kabinet/advayaCita/Akpro.webp",
    alt: "Kabinet Advaya Cita",
    fit: "contain",
    position: "50% 50%",
  },
  {
    id: 4,
    src: "/assets/kabinet/advayaCita/Ekraf.webp",
    alt: "Kabinet Advaya Cita",
    fit: "cover",
    position: "50% 50%",
  },
  {
    id: 5,
    src: "/assets/kabinet/advayaCita/Humas.webp",
    alt: "Kabinet Advaya Cita",
    fit: "contain",
    position: "50% 50%",
  },
  {
    id: 6,
    src: "/assets/kabinet/advayaCita/Internal.webp",
    alt: "Kabinet Advaya Cita",
    fit: "contain",
    position: "50% 50%",
  },
  {
    id: 7,
    src: "/assets/kabinet/advayaCita/Inti.webp",
    alt: "Kabinet Advaya Cita",
    fit: "cover",
    position: "50% 60%",
  },
  {
    id: 8,
    src: "/assets/kabinet/advayaCita/Medkom.webp",
    alt: "Kabinet Advaya Cita",
    fit: "cover",
    position: "50% 45%",
  },
  {
    id: 9,
    src: "/assets/kabinet/advayaCita/Mikat.webp",
    alt: "Kabinet Advaya Cita",
    fit: "cover",
    position: "50% 51%",
  },
  {
    id: 10,
    src: "/assets/kabinet/advayaCita/Psdm.webp",
    alt: "Kabinet Advaya Cita",
    fit: "cover",
    position: "60% 37%",
  },
];

const fotoLogo = [
  {
    id: 1,
    src: "/assets/kabinet/advayaCita/logo/logo.webp",
    alt: "Logo Kabinet Advaya Cita",
  },
];

export default function KabinetPage() {
  const [indexFoto, setIndexFoto] = useState(0);

  const handleNextFoto = () =>
    setIndexFoto((prev) => (prev + 1) % fotoKabinet.length);
  const handlePrevFoto = () =>
    setIndexFoto((prev) => (prev - 1 + fotoKabinet.length) % fotoKabinet.length);

  const [indexLogo] = useState(0);
  const logoKabinet = fotoLogo[indexLogo] || fotoLogo[0];

  return (
    <section className="@container relative flex w-full flex-col items-center justify-center text-center
                        min-h-[326px] gap-2 md:h-[522px] md:gap-6 lg:h-auto lg:min-h-[calc(718*var(--u))] lg:gap-[calc(32*var(--u))]
                        mt-6 md:mt-10 lg:mt-[calc(56*var(--u))] lg:mb-[calc(60*var(--u))] [--u:1px] lg:[--u:calc(100cqw/1280)]">
      <div className="w-full min-h-[35px] md:min-h-[50px] lg:h-[calc(60*var(--u))] lg:min-h-0">
        <h1 className="font-heading text-[28px] leading-[35px] md:text-[48px] md:leading-[60px] lg:text-[length:calc(48*var(--u))] lg:leading-[calc(60*var(--u))] font-bold bg-gradient-to-r from-[#5B93C6] via-[#145A92] to-[#5B93C6] bg-clip-text text-transparent inline-block">
          Kabinet Kami
        </h1>
      </div>

      <div className="relative flex w-[342px] items-center justify-center md:w-[500px] lg:w-[calc(1031*var(--u))]">

        <Card className="relative h-[199px] w-full gap-0 overflow-hidden rounded-[20px] border-none bg-black py-0 shadow-none md:h-[300px] md:rounded-[40px] lg:h-[calc(549*var(--u))] lg:rounded-[calc(50*var(--u))]">
          <CardContent className="relative h-full w-full bg-black p-0">
            {fotoKabinet.map((foto, i) => (
              <Image
                key={foto.id}
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="(max-width: 768px) 342px, (max-width: 1024px) 500px, 1031px"
                priority={i === 0}
                className={`${foto.fit === "contain" ? "object-contain" : "object-cover"} transition-opacity duration-700 ease-in-out ${i === indexFoto ? "opacity-100" : "opacity-0"}`}
                style={{
                  objectPosition: foto.position,
                  transform:
                    foto.fit === "cover"
                      ? "scale(1.08)"
                      : undefined,
                  transformOrigin: foto.position,
                }}
              />
            ))}
          </CardContent>
        </Card>
        <div className="absolute -right-px -bottom-px z-10 h-[61px] w-[61px] overflow-hidden rounded-br-[21px] md:h-[91px] md:w-[91px] md:rounded-br-[41px] lg:h-[calc(181*var(--u))] lg:w-[calc(181*var(--u))] lg:rounded-br-[calc(51*var(--u))]">
          <div className="absolute -right-[11px] -bottom-[11px] flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#F2F2F2] md:-right-[19px] md:-bottom-[19px] md:h-[110px] md:w-[110px] lg:-right-[calc(39*var(--u))] lg:-bottom-[calc(39*var(--u))] lg:h-[calc(220*var(--u))] lg:w-[calc(220*var(--u))]">
            <Image
              src={logoKabinet.src}
              alt={logoKabinet.alt}
              width={141}
              height={141}
              className="mr-1.5 mb-1.5 h-[56%] w-[56%] object-contain drop-shadow-2xl md:mr-2 md:mb-2 lg:mr-[calc(20*var(--u))] lg:mb-[calc(20*var(--u))]"
            />
          </div>
        </div>

        {/* kiri */}
        <Button
          onClick={handlePrevFoto}
          aria-label="Foto Sebelumnya"
          className="absolute -left-3 top-1/2 z-10 flex h-[25px] w-[25px] -translate-y-1/2 items-center justify-center rounded-md bg-[#D4D3D3] p-0 text-black hover:bg-[#b0b0b0] active:bg-[#b0b0b0] md:-left-5 md:h-[34px] md:w-[34px] lg:-left-[calc(24*var(--u))] lg:h-[calc(41*var(--u))] lg:w-[calc(41*var(--u))] lg:rounded-[calc(12*var(--u))]"
        >
          <ChevronLeft className="!size-[85%]" strokeWidth={2} />
        </Button>

        {/* kanan */}
        <Button
          onClick={handleNextFoto}
          aria-label="Foto Selanjutnya"
          className="absolute -right-3 top-1/2 z-10 flex h-[25px] w-[25px] -translate-y-1/2 items-center justify-center rounded-md bg-[#D4D3D3] p-0 text-black hover:bg-[#b0b0b0] active:bg-[#b0b0b0] md:-right-5 md:h-[34px] md:w-[34px] lg:-right-[calc(24*var(--u))] lg:h-[calc(41*var(--u))] lg:w-[calc(41*var(--u))] lg:rounded-[calc(12*var(--u))]"
        >
          <ChevronRight className="!size-[85%]" strokeWidth={2} />
        </Button>
      </div>


      <div className="flex h-[60px] w-[264px] items-center justify-center md:h-[50px] md:w-[367px] lg:h-[calc(45*var(--u))] lg:w-[calc(657*var(--u))]">
        <h2 className="title4 text-xl font-semibold md:text-3xl lg:text-[length:calc(36*var(--u))]">
          Kabinet Advaya Cita 2026/2027
        </h2>
      </div>
    </section>
  );
}