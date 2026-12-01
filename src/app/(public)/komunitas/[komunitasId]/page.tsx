import HeroSection from "@/features/komunitas/sections/hero";
import { komunitas_list } from "@/features/komunitas/data/komunitas";
import { notFound } from "next/navigation";
import Jersey from "@/features/komunitas/sections/jersey";
import { get_komunitas } from "@/features/komunitas/data/komunitas";
import { notFound } from "next/navigation";
import Pencapaian from "@/features/komunitas/sections/pencapaian";
import Dokumentasi from "@/features/komunitas/sections/dokumentasi";
import JoinCTA from "@/features/komunitas/sections/joinCTA";

interface KomunitasDetailPageProps {
  params: Promise<{
    komunitasId: string;
  }>;
}

export default async function KomunitasDetailPage({
  params,
}: KomunitasDetailPageProps) {
  const { komunitasId } = await params;
  const decodedId = decodeURIComponent(komunitasId).toLowerCase();
  const data = komunitas_list.find(
    (komunitas) => komunitas.slug === decodedId
  );
  const data = get_komunitas(decodedId);

  if (!data) {
    notFound();
  }

  return (
    <main>
      <HeroSection
        namaKomunitas={data.name}
        deskripsi={data.desc}
        fotoBanner={data.header}
        iconKomunitas={data.icon}
      />
      <Jersey items={data.jersey} />
      <Dokumentasi komunitasId={decodedId} />
        titleFontSize={data.slug === "arak-arakan" ? "86px" : "96px"}
      />
      <Pencapaian komunitasId={data.slug} />
      <Dokumentasi komunitasId={data.slug} />
      <JoinCTA komunitasId={data.slug}/>
    </main>
  );
}