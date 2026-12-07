import { NextResponse } from "next/server";
import { getAllKomunitas } from "@/features/komunitas/komunitas.service";

export async function GET() {
  try {
    const data = await getAllKomunitas();

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("GET Display Komunitas Error:", error);

    return NextResponse.json(
      { message: "Gagal mengambil data komunitas" },
      { status: 500 }
    );
  }
}
