import { prisma } from "@/lib/prisma"
import { createElemenLogoSchema } from "@/schemas/elemenLogo.schema"
import { NextResponse } from "next/server"
import { isZodError, isPrismaError } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // Validasi request
    const data = createElemenLogoSchema.parse(body)

    // Simpan ke database
    const elemen = await prisma.elemen_kabinet.create({
      data: {
        id_kabinet: data.id_kabinet,
        nama_elemen: data.nama_elemen,
        deskripsi: data.deskripsi_elemen,
        gambar_logo: data.gambar_elemen,
      },
    })

    return NextResponse.json({
      id_elemen_logo: elemen.id_elemen_kabinet,
      id_kabinet: elemen.id_kabinet,
      nama_elemen: elemen.nama_elemen,
      deskripsi_elemen: elemen.deskripsi,
      gambar_elemen: elemen.gambar_logo,
    }, { status: 201 })
  } catch (error: unknown) {
    if (isZodError(error)) {
      return NextResponse.json({ errors: error.flatten() }, { status: 400 });
    }

    if (isPrismaError(error)) {
      return NextResponse.json(
        { message: "Gagal menyimpan kabinet" },
        { status: 400 },
      );
    }

    console.error("POST Kabinet Error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

// GET /api/elemen-logo (LIST)
export async function GET() {
  try {
    const data = await prisma.elemen_kabinet.findMany({
      include: {
        kabinet: true,
      },
    })

    return NextResponse.json(data.map((item) => ({
      id_elemen_logo: item.id_elemen_kabinet,
      id_kabinet: item.id_kabinet,
      nama_elemen: item.nama_elemen,
      deskripsi_elemen: item.deskripsi,
      gambar_elemen: item.gambar_logo,
      kabinet: item.kabinet,
    })))
  } catch (error: unknown) {
    if (isPrismaError(error)) {
      return NextResponse.json(
        { message: "Gagal mengambil data elemen logo" },
        { status: 400 },
      );
    }

    console.error("GET elemen logo List Error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
