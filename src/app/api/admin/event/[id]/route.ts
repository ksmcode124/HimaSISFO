import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@/lib/prisma";
import { updateEventSchema } from "@/schemas/event.schema";

type RouteParams = {
  params: Promise<{ id: string }>;
};

// GET /api/event/[id]
export async function GET(_req: NextRequest, { params }: RouteParams) {
  try {
    const id = Number((await params).id);
    if (Number.isNaN(id)) {
      return NextResponse.json({ message: "ID tidak valid" }, { status: 400 });
    }

    const event = await prisma.agenda.findUnique({
       where: { id_agenda: id },
       include: { kabinet: true },
    });

    if (!event) {
      return NextResponse.json(
        { message: "event tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      id_event: event.id_agenda,
      id_kabinet: event.id_kabinet,
      judul: event.judul,
      deskripsi: event.deskripsi,
      tanggal_mulai: event.tanggal_mulai,
      tanggal_berakhir: event.tanggal_berakhir,
      gambar_event: event.gambar_agenda,
      kategori: event.kategori,
      kabinet: event.kabinet,
    });
  } catch (error) {
    console.error("GET /api/event/[id] error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// PUT /api/event/[id]
export async function PUT(req: NextRequest, { params }: RouteParams) {
  try {
    const id = Number((await params).id);
    if (Number.isNaN(id)) {
      return NextResponse.json({ message: "ID tidak valid" }, { status: 400 });
    }

    const body = await req.json();

    // partial: supaya bisa update sebagian field saja
    const parsed = updateEventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Validasi gagal",
          errors: parsed.error.format(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const updated = await prisma.agenda.update({
      where: { id_agenda: id },
      data: {
        ...(data.judul !== undefined ? { judul: data.judul } : {}),
        ...(data.deskripsi !== undefined ? { deskripsi: data.deskripsi } : {}),
        ...(data.tanggal_mulai !== undefined ? { tanggal_mulai: data.tanggal_mulai } : {}),
        ...(data.tanggal_berakhir !== undefined ? { tanggal_berakhir: data.tanggal_berakhir } : {}),
        ...(data.kategori !== undefined ? { kategori: data.kategori } : {}),
        ...(data.id_kabinet !== undefined ? { id_kabinet: data.id_kabinet } : {}),
        ...(data.gambar_event !== undefined ? { gambar_agenda: data.gambar_event || null } : {}),
      },
      include: { kabinet: true },
    });

    return NextResponse.json({
      id_event: updated.id_agenda,
      id_kabinet: updated.id_kabinet,
      judul: updated.judul,
      deskripsi: updated.deskripsi,
      tanggal_mulai: updated.tanggal_mulai,
      tanggal_berakhir: updated.tanggal_berakhir,
      gambar_event: updated.gambar_agenda,
      kategori: updated.kategori,
      kabinet: updated.kabinet,
    });
  } catch (error) {
    console.error("PUT /api/event/[id] error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// DELETE /api/event/[id]
export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  try {
    const id = Number((await params).id);
    if (Number.isNaN(id)) {
      return NextResponse.json({ message: "ID tidak valid" }, { status: 400 });
    }

    await prisma.agenda.delete({
      where: { id_agenda: id },
    });

    return NextResponse.json({ message: "Event berhasil dihapus" });
  } catch (error: unknown) {
    console.error("DELETE /api/event/[id] error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}