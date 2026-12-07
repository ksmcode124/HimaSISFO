import { NextResponse } from "next/server";
import { getKomunitasById } from "@/features/komunitas/komunitas.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _req: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;
    const komunitasId = Number(id);

    if (!Number.isInteger(komunitasId) || komunitasId <= 0) {
      return NextResponse.json(
        { message: "ID komunitas tidak valid" },
        { status: 400 }
      );
    }

    const data = await getKomunitasById(komunitasId);

    if (!data) {
      return NextResponse.json(
        { message: "Komunitas tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("GET Detail Komunitas Error:", error);

    return NextResponse.json(
      { message: "Gagal mengambil detail komunitas" },
      { status: 500 }
    );
  }
}