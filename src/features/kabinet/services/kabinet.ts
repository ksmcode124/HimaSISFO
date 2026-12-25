import { api } from "@/lib/services/api";
import { KabinetResponse } from "@/lib/types/interface";
import { MOCK_BY_KABINET_ID } from "../data/mockKabinet";

const USE_MOCK = false; // ubah jadi false aja kalo udah ada api

export const getKabinetDisplay = async (id: string): Promise<KabinetResponse> => {
  if (USE_MOCK) {
    const mock = MOCK_BY_KABINET_ID[id];
    if (!mock) throw new Error("Kabinet tidak ditemukan pada mock data.");
    return mock;
  }

  const { data } = await api.get(`/api/display/kabinet/${id}`);
  return data;
};