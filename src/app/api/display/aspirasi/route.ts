import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const createAspirasiSchema = z.object({
  nama: z.string().trim().max(100).optional().nullable(),
  isi_aspirasi: z.string().trim().min(1).max(1000),
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = createAspirasiSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Isi aspirasi tidak valid" },
        { status: 400 },
      );
    }

    const kabinet = await prisma.kabinet.findFirst({
      orderBy: [
        { tahun_kerja: "desc" },
        { id_kabinet: "desc" },
      ],
      select: { id_kabinet: true },
    });

    if (!kabinet) {
      return NextResponse.json(
        { success: false, message: "Kabinet belum tersedia" },
        { status: 503 },
      );
    }

    const aspirasi = await prisma.aspirasi.create({
      data: {
        id_kabinet: kabinet.id_kabinet,
        nama: parsed.data.nama?.trim() || null,
        isi_aspirasi: parsed.data.isi_aspirasi,
      },
      select: { id_aspirasi: true },
    });

    return NextResponse.json(
      { success: true, id_aspirasi: aspirasi.id_aspirasi },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/display/aspirasi error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan aspirasi" },
      { status: 500 },
    );
  }
}
