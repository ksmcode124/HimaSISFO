import { createKabinetSchema } from "@/schemas/kabinet.schema"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { isZodError, isPrismaError } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // Validasi request
    const data = createKabinetSchema.parse(body)
    const { deskripsi, ...kabinetData } = data

    // Simpan ke database
    const kabinet = await prisma.kabinet.create({
      data: { ...kabinetData, tentang_kabinet: deskripsi },
    })

    return NextResponse.json(kabinet, { status: 201 })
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

// GET /api/kabinet (LIST)
export async function GET() {
  try {
    const data = await prisma.kabinet.findMany({
      include: {
        elemen_kabinet: true,
        departemen: { include: { proker: true } },
        detailAnggota: {
          include: {
            anggota: true,
            departemen: true,
          },
        },
        agenda: true,
      },
    })

    return NextResponse.json(data.map((kabinet) => ({
      ...kabinet,
      deskripsi: kabinet.tentang_kabinet,
      elemen_logo: kabinet.elemen_kabinet.map((item) => ({
        id_elemen_logo: item.id_elemen_kabinet,
        id_kabinet: item.id_kabinet,
        nama_elemen: item.nama_elemen,
        deskripsi_elemen: item.deskripsi,
        gambar_elemen: item.gambar_logo,
      })),
      event: kabinet.agenda.map((item) => ({
        id_event: item.id_agenda,
        id_kabinet: item.id_kabinet,
        judul: item.judul,
        deskripsi: item.deskripsi,
        tanggal_mulai: item.tanggal_mulai,
        tanggal_berakhir: item.tanggal_berakhir,
        gambar_event: item.gambar_agenda,
        kategori: item.kategori,
      })),
      proker: kabinet.departemen.flatMap((department) =>
        department.proker.map((item) => ({
          ...item,
          id_kabinet: kabinet.id_kabinet,
        }))
      ),
    })))
  } catch (error: unknown) {
    if (isPrismaError(error)) {
      return NextResponse.json(
        { message: "Gagal mengambil data kabinet" },
        { status: 400 },
      );
    }

    console.error("GET Kabinet List Error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
