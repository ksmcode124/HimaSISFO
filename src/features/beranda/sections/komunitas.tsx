
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface Komunitas {
  id_komunitas: number;
  nama_komunitas: string;
  foto_komunitas: string | null;
  deskripsi: string | null;
}

const komunitasIcons: Record<string, string> = {
  Futsal: "/assets/beranda/komunitas/fa_futbol-o.svg",
  Basket: "/assets/beranda/komunitas/fluent_sport-basketball-24-regular.svg",
  Badminton: "/assets/beranda/komunitas/boxicons_shuttlecock.svg",
  "Arak-Arakan":
    "/assets/beranda/komunitas/lucide_drum.svg",
};

async function getKomunitas(): Promise<Komunitas[]> {
  const response = await axios.get("/api/display/komunitas");
  return response.data;
}

export default function Komunitas() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["display-komunitas"],
    queryFn: getKomunitas,
  });

  if (isLoading) {
    return (
      <section id="komunitas" className="px-8 py-12">
        Memuat komunitas...
      </section>
    );
  }

  if (isError || !data) {
    return (
      <section id="komunitas" className="px-8 py-12">
        Gagal memuat komunitas.
      </section>
    );
  }

  return (
    <section
      id="komunitas"
      className="relative overflow-hidden px-[49px] py-12 sm:px-8 md:py-20 lg:px-16"
    >
      <div className="relative mx-auto w-full max-w-md md:max-w-3xl lg:max-w-[782px]">
        <h2 className="mx-auto mb-9 w-fit whitespace-nowrap bg-gradient-to-r from-[#5B93C6] via-[#145A92] to-[#5B93C6] bg-clip-text font-heading text-[28px] font-bold leading-[35px] text-transparent md:text-[48px] md:leading-[60px]">
          Komunitas Kami
        </h2>

        <div className="relative grid grid-cols-1 auto-rows-[243px] gap-4 md:grid-cols-2 md:gap-3">
          {data.map((item, index) => {
            const nama = item.nama_komunitas.replace(/^Komunitas\s+/i, "");
            const icon = komunitasIcons[nama];
            const photoKanan = index % 2 === 1;

            return (
              <article
                key={item.id_komunitas}
                className={`flex h-full w-full overflow-hidden rounded-xl bg-white-light shadow-sm ${
                  photoKanan ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div className="relative h-full w-[165px] shrink-0 md:w-[170px] lg:w-[190px]">
                  <div
                    className={`absolute top-1/2 h-[300px] w-[300px] -translate-y-1/2 overflow-hidden rounded-full border-[4px] border-secondary-blue-normal ${
                      photoKanan ? "left-0" : "right-0"
                    }`}
                  >
                    {item.foto_komunitas && (
                      <Image
                        src={item.foto_komunitas}
                        alt={item.nama_komunitas}
                        fill
                        sizes="300px"
                        className="object-cover"
                      />
                    )}
                  </div>
                </div>

                <div
                  className={`flex min-w-0 flex-1 flex-col items-start justify-center p-3 md:py-2 ${
                    photoKanan ? "md:pl-6 md:pr-4" : "md:pl-4 md:pr-6"
                  }`}
                >
                <div className="flex items-center gap-2">
                  {icon && (
                    <Image
                      src={icon}
                      alt={`Icon ${nama}`}
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  )}

                  <h3 className="font-heading text-xl font-bold leading-[30px] text-primary-blue-normal">
                    {nama}
                  </h3>
                </div>

                  <p className="body4 mt-2 line-clamp-6 shrink-0 leading-4 text-black-normal">
                    {item.deskripsi ?? ""}
                  </p>

                  <Button
                    href={`/komunitas/${item.id_komunitas}`}
                    with_arrow
                    className="mt-4 font-medium [&_svg]:size-6"
                  >
                    Selengkapnya
                  </Button>
                </div>
              </article>
            );
          })}

          <div className="absolute left-1/2 top-1/2 hidden h-[53.25px] w-[53.25px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-blue-light-active md:flex">
            <Image
              src="/assets/beranda/komunitas/mdi_account-group.svg"
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
          </div>
        </div>

        <div className="absolut lg:mt-25 mt-15 md:mt-18">
          <div className="mx-auto h-0 w-[280px] border-t border-[#6E6B6B] md:w-[400px] lg:w-[500px]" />
        </div>
      </div>
    </section>
  );
}