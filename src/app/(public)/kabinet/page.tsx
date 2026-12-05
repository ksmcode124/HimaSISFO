/**
 * Page ini secara otomatis mengarahkan user ke kabinet dengan tahun kepengurusan terbaru.
 */

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { KabinetResponse } from "@/features/kabinet/types";
import { useKabinetDisplay } from "@/features/kabinet/hooks/useKabinet";

export default function KabinetPage() {
  const router = useRouter();
  const { displayData } = useKabinetDisplay("1");

  useEffect(() => {
    const list = displayData?.kabinetList || [];
    if (list.length === 0) return;

    const terbaru = [...list].sort((a, b) => {
      const tahunA = parseInt(a.tahun_kerja?.split("/")[0] || "0");
      const tahunB = parseInt(b.tahun_kerja?.split("/")[0] || "0");
      return tahunB - tahunA;
    })[0];

    if (terbaru) {
      router.replace(`/kabinet/${terbaru.id_kabinet}`);
    }
  }, [displayData, router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Spinner className="size-12" />
    </div>
  );
}
