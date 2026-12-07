
import Image from "next/image";

type DokumentasiItem = {
  id_dok_komunitas: number;
  foto_komunitas: string;
  nama_kegiatan: string;
};

type DokumentasiProps = {
  namaKomunitas: string;
  dokumentasi: DokumentasiItem[];
};

export default function Dokumentasi({
  namaKomunitas,
  dokumentasi,
}: DokumentasiProps) {
  if (dokumentasi.length === 0) return null;

  // Maksimal tiga foto untuk mengikuti layout desain sebelumnya
  const firstPhoto = dokumentasi[0];
  const secondPhoto = dokumentasi[1] ?? firstPhoto;
  const thirdPhoto = dokumentasi[2] ?? secondPhoto;

  return (
    <section className="flex min-h-[316px] w-full flex-col items-center bg-[#90CAF9] lg:min-h-[613px] lg:gap-6">
      <div className="mb-[11px] mt-[5px] flex h-[53px] w-full max-w-[332px] items-center lg:mb-[14px] lg:mt-[27px] lg:h-[96px] lg:max-w-[1055px]">
        <h1
          style={{ fontFamily: "'Coolvetica', 'Coolvetica Rg', sans-serif" }}
          className="flex w-full items-center justify-between whitespace-nowrap text-[31px] leading-none tracking-[0.02em] text-[#EEF7FE] drop-shadow-[2px_2px_7px_rgba(0,0,0,0.3)] lg:text-[95px]"
        >
          <span>DOKUMENTASI</span>
          <span>KEGIATAN</span>
        </h1>
      </div>

      <div className="grid h-[221px] w-full max-w-[340px] grid-cols-1 gap-[14px] md:h-[300px] md:max-w-[1055px] md:grid-cols-2 lg:h-[370px] lg:max-w-[1092px]">
        {/* Kiri: tampil di desktop */}
        <div className="hidden grid-rows-2 gap-3 md:grid">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src={firstPhoto.foto_komunitas}
              alt={`${firstPhoto.nama_kegiatan} - ${namaKomunitas}`}
              fill
              sizes="50vw"
              className="object-cover"
            />
          </div>

          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src={secondPhoto.foto_komunitas}
              alt={`${secondPhoto.nama_kegiatan} - ${namaKomunitas}`}
              fill
              sizes="50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Kanan: tampil di desktop dan menjadi foto utama di HP */}
        <div className="relative overflow-hidden rounded-2xl">
          <Image
            src={thirdPhoto.foto_komunitas}
            alt={`${thirdPhoto.nama_kegiatan} - ${namaKomunitas}`}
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