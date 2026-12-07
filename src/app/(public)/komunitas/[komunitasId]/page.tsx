import { notFound } from "next/navigation";
import KomunitasDetail from "@/features/komunitas/komunitas-detail";

interface KomunitasDetailPageProps {
  params: Promise<{
    komunitasId: string;
  }>;
}

export default async function KomunitasDetailPage({
  params,
}: KomunitasDetailPageProps) {
  const { komunitasId } = await params;
  const id = Number(komunitasId);

  if (!Number.isInteger(id) || id <= 0) {
    notFound();
  }

  return <KomunitasDetail komunitasId={id} />;
}