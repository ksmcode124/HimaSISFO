import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { createProkerSchema } from "@/schemas/proker.schema";
import { isZodError, isPrismaError } from "@/lib/validation";

// ==========================
// CREATE PROKER
// POST /api/proker
// ==========================
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = createProkerSchema.parse(body);

    const owner = await prisma.detail_anggota.findFirst({
      where: {
        id_detail_anggota: data.id_detail_anggota,
        id_departemen: data.id_departemen,
        id_kabinet: data.id_kabinet,
      },
      select: { id_detail_anggota: true },
    });

    if (!owner) {
      return NextResponse.json(
        { message: "Penanggung jawab harus anggota departemen dan kabinet yang dipilih" },
        { status: 400 },
      );
    }

    const proker = await prisma.proker.create({
      data: {
        id_departemen: data.id_departemen,
        id_detail_anggota: data.id_detail_anggota,
        nama_proker: data.nama_proker,
        deskripsi: data.deskripsi,
        foto_proker: data.foto_proker,
      },
    });

    return NextResponse.json(proker, { status: 201 });
  } catch (error: unknown) {
    if (isZodError(error)) {
      return NextResponse.json({ errors: error.flatten() }, { status: 400 });
    }

    if (isPrismaError(error)) {
      if (error.code === "P2003") {
        return NextResponse.json(
          { message: "Relasi kabinet atau departemen tidak valid" },
          { status: 400 },
        );
      }
    }

    console.error("POST Proker Error:", error);
    return NextResponse.json(
      { message: "Gagal membuat proker" },
      { status: 500 },
    );
  }
}

// ==========================
// READ ALL PROKER
// GET /api/proker
// ==========================
export async function GET() {
  try {
    const proker = await prisma.proker.findMany({
      include: {
        departemen: true,
        detail_anggota: {
          select: { id_kabinet: true },
        },
      },
    });

    return NextResponse.json(proker.map((item) => ({
      ...item,
      id_kabinet: item.detail_anggota.id_kabinet,
    })));
  } catch (error: unknown) {
    console.error("GET Proker Error:", error);
    return NextResponse.json(
      { message: "Gagal mengambil data proker" },
      { status: 500 },
    );
  }
}
