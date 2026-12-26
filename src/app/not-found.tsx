'use client'

import { BackgroundLayer, ContentLayer } from "@/components/layout/layer";
import { ShellLayer } from "@/components/layout/shellLayer";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

const bg_src = "/assets/conditional/Background.webp";
const logo_src = "/assets/shared/logos/logo-himasisfo.webp";
const fallback_path = "/"; // ini khusus buat di admin nanti

export default function NotFound() {
  const router = useRouter();

  const handle_back = () => {
    if (window.history.length > 1) router.back();
    else router.replace(fallback_path);
  };

  return (
    <ShellLayer className="overflow-hidden">
      <BackgroundLayer>
        <div className="absolute inset-0 bg-linear-to-b from-blue-light-hover to-[#77A2C2]">
          <Image
            src={bg_src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover scale-110 blur-lg opacity-60 mix-blend-overlay" />
        </div>
      </BackgroundLayer>

      <ContentLayer>
        <main className="relative flex min-h-dvh w-full flex-col items-center justify-center px-6">
          {/* logo */}
          <div className="absolute left-6 top-6 flex items-center gap-1.5 lg:left-13.25 lg:top-12">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 shadow-[0_4px_8px_rgba(0,0,0,0.06),inset_1.5px_1.5px_0_rgba(255,255,255,0.95),inset_-1.5px_-1.5px_0_rgba(255,255,255,0.95)] backdrop-blur-md">
              <Image
                src={logo_src}
                alt=""
                width={144}
                height={144}
                className="size-9 object-contain drop-shadow-md"
              />
            </span>
            <span className="text-lg font-semibold text-black lg:text-2xl">
              HIMA<span className="text-[#0F479F]">SISFO</span>
            </span>
          </div>

          {/* main text */}
          <div className="flex w-fit flex-col items-center text-blue-dark-hover lg:w-114.25">
            <div className="flex w-full justify-between text-2xl font-bold text-shadow-lg lg:text-4xl">
              <span><h3>Oops..</h3></span>
              <span><h3>Error</h3></span>
            </div>

            <div className="drop-shadow-lg">
              <h1 className="text-size-[200px] bg-linear-to-b from-[#5186AD] via-blue-dark-hover to-[#5186AD] bg-clip-text text-[8rem] lg:text-[200px] font-extrabold leading-none text-transparent">
                404
              </h1>
            </div>

            <h3 className="whitespace-nowrap text-center text-xl font-bold text-shadow-lg lg:text-4xl">
              Halaman tidak ditemukan.
            </h3>
          </div>

          {/* button */}
          <Button
            type="button"
            onClick={handle_back}
            className="mt-8.25 h-9 w-23 gap-0 rounded-[5px] bg-white px-0 text-sm font-normal text-[#0F479F] shadow-none hover:bg-white/90"
          >
            <ChevronLeft className="size-4 shrink-0" strokeWidth={2} />
            <div className="label2">
              Kembali
            </div>
          </Button>
        </main>
      </ContentLayer>
    </ShellLayer>
  );
}
