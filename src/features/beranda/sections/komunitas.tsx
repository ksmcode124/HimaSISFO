import Image from "next/image";
import { Button } from "@/components/ui/button"; // sesuaikan path file Button kamu

const dataKomunitas = [
  {
    title: "Futsal",
    description:
      "Komunitas olahraga futsal mahasiswa di bawah naungan Departemen Minat dan Bakat HIMASISFO.",
    icon: "/assets/beranda/komunitas/fa_futbol-o.svg",
    photo: "/assets/beranda/komunitas/futsal.webp", // GANTI dengan foto kamu
    href: "/komunitas/futsal",
  },
  {
    title: "Basket",
    description:
      "Komunitas olahraga basket mahasiswa di bawah naungan Departemen Minat dan Bakat HIMASISFO.",
    icon: "/assets/beranda/komunitas/fluent_sport-basketball-24-regular.svg", // sesuaikan nama file
    photo: "/assets/beranda/komunitas/basket.webp", // GANTI dengan foto kamu
    href: "/komunitas/basket",
  },
  {
    title: "Badminton",
    description:
      "Komunitas olahraga badminton mahasiswa di bawah naungan Departemen Minat dan Bakat HIMASISFO.",
    icon: "/assets/beranda/komunitas/boxicons_shuttlecock.svg", // sesuaikan nama file
    photo: "/assets/beranda/komunitas/badminton.webp", // GANTI dengan foto kamu
    href: "/komunitas/badminton",
  },
  {
    title: "Arak-Arakan",
    description:
      "Komunitas arak-arakan maahsiswa di bawah naungan Departemen Minat dan Bakat HIMASISFO.",
    icon: "/assets/beranda/komunitas/lucide_drum.svg",
    photo: "/assets/beranda/komunitas/arak_arakan.webp", // GANTI dengan foto kamu
    href: "/komunitas/arak-arakan",
  },
];

export default function Komunitas() {
  return (
    <section
      id="komunitas"
      className="@container relative w-full overflow-hidden px-[49px] py-12 sm:px-8 md:py-20 lg:px-[calc(64*var(--u))] lg:py-[calc(80*var(--u))] [--u:1px] lg:[--u:calc(100cqw/1280)]"
    >
      {/* Container: desktop dikunci 782px = 385 + 12 (gap) + 385 */}
      <div className="relative mx-auto w-full max-w-md md:max-w-3xl lg:max-w-[calc(782*var(--u))]">
        {/* Heading */}
        <h2 className="mx-auto mb-9 w-fit whitespace-nowrap bg-gradient-to-r from-[#5B93C6] via-[#145A92] to-[#5B93C6] bg-clip-text font-heading text-[28px] font-bold leading-[35px] text-transparent md:text-[48px] md:leading-[60px] lg:mb-[calc(36*var(--u))] lg:text-[length:calc(48*var(--u))] lg:leading-[calc(60*var(--u))]">
          Komunitas Kami
        </h2>

        {/* Grid kartu: mobile 1 kolom, tablet/desktop 2 kolom.
            auto-rows-[243px] = tinggi semua kartu sama (sesuai Figma) */}
        <div className="relative grid grid-cols-1 auto-rows-[243px] gap-4 md:grid-cols-2 md:gap-3 lg:auto-rows-[calc(243*var(--u))] lg:gap-[calc(12*var(--u))]">
          {dataKomunitas.map((item, index) => {
            // Genap: foto di kiri | Ganjil: foto di kanan
            const photoKanan = index % 2 === 1;

            return (
              <article
                key={item.title}
                className={`flex h-full w-full overflow-hidden rounded-xl bg-white-light shadow-sm lg:rounded-[calc(12*var(--u))] ${photoKanan ? "flex-row-reverse" : "flex-row"
                  }`}
              >
                {/* Foto: lingkaran 300px yang dipotong oleh kartu
                    (overflow-hidden di <article>), sama seperti Figma.
                    Lebar area: Mobile 165px | Tablet 170px | Desktop 190px */}
                <div className="relative h-full w-[165px] shrink-0 md:w-[170px] lg:w-[calc(190*var(--u))]">
                  <div
                    className={`absolute top-1/2 h-[300px] w-[300px] -translate-y-1/2 overflow-hidden rounded-full border-[4px] border-secondary-blue-normal lg:h-[calc(300*var(--u))] lg:w-[calc(300*var(--u))] lg:border-[calc(4*var(--u))] ${photoKanan ? "left-0" : "right-0"
                      }`}
                  >
                    <Image
                      src={item.photo}
                      alt={item.title}
                      fill
                      sizes="300px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Konten
                    Mobile: p-3
                    Tablet+: atas-bawah 16px, sisi luar 24px, sisi dekat foto 16px (Figma) */}
                <div
                  className={`flex min-w-0 flex-1 flex-col items-start justify-center p-3 md:py-2 lg:py-[calc(8*var(--u))] ${photoKanan ? "md:pl-6 md:pr-4 lg:pl-[calc(24*var(--u))] lg:pr-[calc(16*var(--u))]" : "md:pl-4 md:pr-6 lg:pl-[calc(16*var(--u))] lg:pr-[calc(24*var(--u))]"
                    }`}
                >
                  {/* Icon 32x32 */}
                  <Image
                    src={item.icon}
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 shrink-0 object-contain lg:h-[calc(32*var(--u))] lg:w-[calc(32*var(--u))]"
                  />

                  {/* Icon ke judul: 4px */}
                  <h3 className="mt-1 font-heading text-xl font-bold leading-[30px] text-primary-blue-normal lg:mt-[calc(4*var(--u))] lg:text-[length:calc(20*var(--u))] lg:leading-[calc(30*var(--u))]">
                    {item.title}
                  </h3>

                  {/* Judul ke paragraf: 8px */}
                  <p className="body4 mt-2 line-clamp-6 shrink-0 leading-4 text-black-normal lg:mt-[calc(8*var(--u))] lg:text-[length:calc(12*var(--u))] lg:leading-[calc(16*var(--u))]">
                    {item.description}
                  </p>

                  {/* Paragraf ke tombol: 16px */}
                  <Button
                    href={item.href}
                    with_arrow
                    className="mt-4 font-medium [&_svg]:size-6 lg:mt-[calc(16*var(--u))] lg:text-[length:calc(14*var(--u))] lg:[&_svg]:size-[calc(24*var(--u))]"
                  >
                    Selengkapnya
                  </Button>
                </div>
              </article>
            );
          })}

          {/* Icon di tengah antar kartu (hanya tablet/desktop) */}
          <div className="absolute left-1/2 top-1/2 hidden h-[53.25px] w-[53.25px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-blue-light-active md:flex lg:h-[calc(53.25*var(--u))] lg:w-[calc(53.25*var(--u))]">
            <Image
              src="/assets/beranda/komunitas/mdi_account-group.svg" // sesuaikan nama file
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 object-contain lg:h-[calc(44*var(--u))] lg:w-[calc(44*var(--u))]"
            />
          </div>
        </div>

        {/* Garis bawah */}
        <div className="absolut lg:mt-[calc(100*var(--u))] mt-15 md:mt-18">
          <div className="mx-auto h-0 w-[280px] border-t border-[#6E6B6B] md:w-[400px] lg:w-[calc(500*var(--u))]" />
        </div>
      </div>
    </section>
  );
}