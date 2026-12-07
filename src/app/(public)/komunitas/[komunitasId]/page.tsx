import HeroSection from "@/features/komunitas/sections/hero";
import { getKomunitasById } from "@/features/komunitas/komunitas.service";
import { notFound } from "next/navigation";
import Dokumentasi from "@/features/komunitas/sections/dokumentasi";
import JoinCTA from "@/features/komunitas/sections/joinCTA";

interface KomunitasDetailPageProps {
  params: Promise<{
    komunitasId: string;
  }>;
}

const komunitasIcons: Record<string, string> = {
  futsal: "/assets/beranda/komunitas/fa_futbol-o.svg",
  basket: "/assets/beranda/komunitas/fluent_sport-basketball-24-regular.svg",
  badminton: "/assets/beranda/komunitas/boxicons_shuttlecock.svg",
  "arak-arakan": "/assets/beranda/komunitas/lucide_drum.svg",
};

export default async function KomunitasDetailPage({
  params,
}: KomunitasDetailPageProps) {
  const { komunitasId } = await params;
  const id = Number(komunitasId);

  if (!Number.isInteger(id) || id <= 0) {
    notFound();
  }

  const data = await getKomunitasById(id);

  if (!data) {
    notFound();
  }

  const shortName = data.nama_komunitas
    .replace(/^komunitas\s+/i, "")
    .toLowerCase();

  return (
    <main>
      <HeroSection
        namaKomunitas={data.nama_komunitas}
        deskripsi={data.deskripsi ?? ""}
        fotoBanner={data.foto_komunitas}
        iconKomunitas={komunitasIcons[shortName]}
        titleFontSize={shortName === "arak-arakan" ? "86px" : "96px"}
      />

      <Dokumentasi
        namaKomunitas={data.nama_komunitas}
        dokumentasi={data.dokumentasi}
      />

      <JoinCTA
        deskripsi={data.deskripsi ?? ""}
        linkGabung={
          shortName === "arak-arakan" ? null : data.link_gabung
        }
      />
    </main>
  );
}