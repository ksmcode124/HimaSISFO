"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import HeroSection from "@/features/komunitas/sections/hero";
import Jersey from "@/features/komunitas/sections/jersey";
import Pencapaian from "@/features/komunitas/sections/pencapaian";
import Dokumentasi from "@/features/komunitas/sections/dokumentasi";
import JoinCTA from "@/features/komunitas/sections/joinCTA";

interface Props {
  komunitasId: number;
}

const komunitasIcons: Record<string, string> = {
  futsal: "/assets/beranda/komunitas/fa_futbol-o.svg",
  basket: "/assets/beranda/komunitas/fluent_sport-basketball-24-regular.svg",
  badminton: "/assets/beranda/komunitas/boxicons_shuttlecock.svg",
  "arak-arakan": "/assets/beranda/komunitas/lucide_drum.svg",
};

export default function KomunitasDetail({
  komunitasId,
}: Props) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["display-komunitas", komunitasId],
    queryFn: async () => {
      const response = await axios.get(
        `/api/display/komunitas/${komunitasId}`
      );

      return response.data;
    },
  });

  if (isLoading) return <p>Memuat data komunitas...</p>;

  if (isError || !data) return <p>Gagal memuat data komunitas.</p>;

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

      <Pencapaian
        namaKomunitas={data.nama_komunitas}
        pencapaian={data.pencapaian}
      />

      <Jersey
        namaKomunitas={data.nama_komunitas}
        fotoJersey={data.foto_jersey}
      />

      <Dokumentasi
        namaKomunitas={data.nama_komunitas}
        dokumentasi={data.dokumentasi}
      />

      <JoinCTA
        deskripsi="Kembangkan potensi diri dan temukan wadah kebersamaan"
        linkGabung={data.link_gabung}
      />
    </main>
  );
}