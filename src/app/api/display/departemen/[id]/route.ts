import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { DepartemenResponse } from '@/lib/types/interface';

type DepartemenWithRelations = Prisma.departemenGetPayload<{
  include: {
    detailAnggota: { include: { anggota: true } };
    proker: true;
    elemen_departemen: true;
  };
}>;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    if (!/^\d+$/.test(id)) {
      return NextResponse.json(
        { success: false, message: "ID departemen tidak valid" },
        { status: 400 }
      );
    }

    const departemenId = Number(id);
    if (!Number.isSafeInteger(departemenId) || departemenId <= 0) {
      return NextResponse.json(
        { success: false, message: "ID departemen tidak valid" },
        { status: 400 }
      );
    }

    const departemen = (await prisma.departemen.findUnique({
      where: {
        id_departemen: departemenId,
      },
      include: {
        detailAnggota: {
          include: {
            anggota: true,
          },
          orderBy: [
            { nama_jabatan: 'asc' },
            { anggota: { nama_anggota: 'asc' } },
          ],
        },
        proker: true,
        elemen_departemen: true,
      },
    })) as DepartemenWithRelations | null;

    if (!departemen) {
      return NextResponse.json(
        { success: false, message: 'Departemen tidak ditemukan' },
        { status: 404 }
      );
    }

    // mapping response
    const response: DepartemenResponse = {
      departemen: {
        nama_departemen: departemen.nama_departemen,
        deskripsi_departemen: departemen.deskripsi_departemen,
        foto_departemen: departemen.foto_departemen,
        logo_departemen: departemen.logo_departemen,
        elemen_departemen: departemen.elemen_departemen.map((e) => ({
          id: e.id_elemen_departemen,
          nama_elemen: e.nama_elemen,
          gambar_elemen: e.gambar_logo,
          deskripsi_elemen: e.deskripsi,
        })),
      },
      proker: departemen.proker.map((p) => ({
        id: p.id_proker,
        nama_proker: p.nama_proker,
        foto_proker: p.foto_proker,
        deskripsi_proker: p.deskripsi,
      })),
      anggota: departemen.detailAnggota.map((d) => ({
        id: d.id_detail_anggota,
        nama_anggota: d.anggota.nama_anggota,
        jabatan: d.nama_jabatan,
        foto_anggota: d.foto_anggota,
      })),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: 'Gagal mengambil data' },
      { status: 500 }
    );
  }
}