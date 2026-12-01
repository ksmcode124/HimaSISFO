import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

type Params = {
  params: Promise<{
    id: string
  }>
}

// GET /api/kabinet/[id]/elemenLogo
export async function GET(_: Request, { params }: Params) {
  const { id } = await params
  const kabinetId = Number(id)

  if (Number.isNaN(kabinetId)) {
    return NextResponse.json(
      { message: "ID kabinet tidak valid" },
      { status: 400 }
    )
  }

  const elemenLogo = await prisma.elemen_kabinet.findMany({
    where: { id_kabinet: kabinetId },
    orderBy: {
      id_elemen_kabinet: "asc",
    },
  })

  return NextResponse.json(elemenLogo.map((item) => ({
    id_elemen_logo: item.id_elemen_kabinet,
    id_kabinet: item.id_kabinet,
    nama_elemen: item.nama_elemen,
    deskripsi_elemen: item.deskripsi,
    gambar_elemen: item.gambar_logo,
  })))
}
