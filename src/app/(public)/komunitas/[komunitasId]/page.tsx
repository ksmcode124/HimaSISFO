<<<<<<< HEAD
import { notFound } from "next/navigation";
import KomunitasDetail from "@/features/komunitas/komunitas-detail";
=======
import HeroSection from "@/features/komunitas/sections/hero";
import { komunitas_list } from "@/features/komunitas/data/komunitas";
import { notFound } from "next/navigation";
import Jersey from "@/features/komunitas/sections/jersey";
import { get_komunitas } from "@/features/komunitas/data/komunitas";
import Pencapaian from "@/features/komunitas/sections/pencapaian";
import Dokumentasi from "@/features/komunitas/sections/dokumentasi";
import JoinCTA from "@/features/komunitas/sections/joinCTA";
>>>>>>> origin/new-FE

interface KomunitasDetailPageProps {
  params: Promise<{
    komunitasId: string;
  }>;
}

export default async function KomunitasDetailPage({
  params,
}: KomunitasDetailPageProps) {
  const { komunitasId } = await params;
<<<<<<< HEAD
  const id = Number(komunitasId);
=======
  const decodedId = decodeURIComponent(komunitasId).toLowerCase();
  // const data = komunitas_list.find(
  //   (komunitas) => {
  //     return komunitas.slug === decodedId;
  //   }
  // );
  const data = get_komunitas(decodedId);
>>>>>>> origin/new-FE

  if (!Number.isInteger(id) || id <= 0) {
    notFound();
  }

<<<<<<< HEAD
  return <KomunitasDetail komunitasId={id} />;
=======
  return (
    <main>
      <HeroSection
        namaKomunitas={data.name}
        deskripsi={data.desc}
        fotoBanner={data.header}
        iconKomunitas={data.icon}
        titleFontSize={data.slug === "arak-arakan" ? "86px" : "96px"}
      />
      <Pencapaian komunitasId={data.slug} />
      <Jersey items={data.jersey} />
      <Dokumentasi komunitasId={data.slug} />
      <JoinCTA komunitasId={data.slug}/>
    </main>
  );
>>>>>>> origin/new-FE
}