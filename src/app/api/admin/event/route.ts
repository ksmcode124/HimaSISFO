import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@/lib/prisma";
import { eventSchema } from "@/schemas/event.schema";

// GET /api/event
export async function GET() {
  try {
    const data = await prisma.agenda.findMany({
      include: { kabinet: true },
    });

    return NextResponse.json(data.map((agenda) => ({
      id_event: agenda.id_agenda,
      id_kabinet: agenda.id_kabinet,
      judul: agenda.judul,
      deskripsi: agenda.deskripsi,
      tanggal_mulai: agenda.tanggal_mulai,
      tanggal_berakhir: agenda.tanggal_berakhir,
      gambar_event: agenda.gambar_agenda,
      kategori: agenda.kategori,
      kabinet: agenda.kabinet,
    })));
  } catch (error) {
    console.error("GET /api/event error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// POST /api/event
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const parsed = eventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Validasi gagal",
          errors: parsed.error.format(),
        },
        { status: 400 }
      );
    }

    const created = await prisma.agenda.create({
      data: {
        id_kabinet: parsed.data.id_kabinet,
        kategori: parsed.data.kategori,
        judul: parsed.data.judul,
        deskripsi: parsed.data.deskripsi,
        tanggal_mulai: parsed.data.tanggal_mulai,
        tanggal_berakhir: parsed.data.tanggal_berakhir,
        gambar_agenda: parsed.data.gambar_event || null,
      },
      include: { kabinet: true },
    });

    return NextResponse.json({
      id_event: created.id_agenda,
      id_kabinet: created.id_kabinet,
      judul: created.judul,
      deskripsi: created.deskripsi,
      tanggal_mulai: created.tanggal_mulai,
      tanggal_berakhir: created.tanggal_berakhir,
      gambar_event: created.gambar_agenda,
      kategori: created.kategori,
      kabinet: created.kabinet,
    }, { status: 201 });
  } catch (error) {
    console.error("POST /api/event error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}