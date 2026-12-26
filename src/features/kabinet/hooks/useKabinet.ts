import { useQuery } from "@tanstack/react-query";
import { getKabinetDisplay } from "@/features/kabinet/services/kabinet";
import { KabinetListItem, DepartemenListItem } from "../types";
import { KabinetResponse } from "@/lib/types/interface";
import type { KabinetDisplay } from "../types";

const mapToKabinetDisplay = (data: KabinetResponse) => {
const currentKabinet: KabinetDisplay = {
  ...data.kabinet,
  foto_kabinet: data.kabinet.foto_kabinet
    ? [data.kabinet.foto_kabinet]
    : [],
};

  const kabinetList: KabinetListItem[] = data.kabinetList.map((kabinet) => ({
    ...kabinet,
    tahun_kerja:
      "tahun_kerja" in kabinet ? (kabinet.tahun_kerja as string) : "",
  }));

  const departemenList: DepartemenListItem[] = data.departemen
    .filter((d) => d.id_departemen !== data.kabinet.departemenInti.id)
    .map((d) => ({
      id_departemen: d.id_departemen,
      nama_departemen: d.nama_departemen,
      logo_departemen: d.logo_departemen,
  }));

  return { currentKabinet, kabinetList, departemenList, raw: data };
};

export function useKabinetDisplay(kabinetId: string) {
  const query = useQuery<KabinetResponse>({
    queryKey: ["kabinet-display", kabinetId],
    queryFn: () => getKabinetDisplay(kabinetId),
    enabled: !!kabinetId,
  });

  // Transformasi data hanya jika fetch berhasil
  const displayData = query.data ? mapToKabinetDisplay(query.data) : null;

  return {
    ...query,
    displayData,
    isEmpty: !query.isLoading && !query.data,
  };
}