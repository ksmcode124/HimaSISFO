
import { prisma } from "@/lib/prisma";

// Mengambil semua komunitas
export async function getAllKomunitas() {
  return await prisma.komunitas.findMany({
    include: {
      kabinet: {
        select: {
          id_kabinet: true,
          nama_kabinet: true,
          tahun_kerja: true,
        },
      },
      pencapaian: {
        orderBy: {
          tanggal_pencapaian: "desc",
        },
      },
      dokumentasi: true,
    },
    orderBy: {
      id_komunitas: "desc",
    },
  });
}

// Mengambil detail komunitas berdasarkan ID
export async function getKomunitasById(id: number) {
  return await prisma.komunitas.findUnique({
    where: {
      id_komunitas: id,
    },
    include: {
      kabinet: {
        select: {
          id_kabinet: true,
          nama_kabinet: true,
          tahun_kerja: true,
        },
      },
      pencapaian: {
        orderBy: {
          tanggal_pencapaian: "desc",
        },
      },
      dokumentasi: true,
    },
  });
}