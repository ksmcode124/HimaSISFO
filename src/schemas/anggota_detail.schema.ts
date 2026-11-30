// src/schemas/anggota-detail.schema.ts
import { z } from "zod";

// params /[id]
export const anggotaDetailIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

// Alias untuk consistency dengan API routes
export const detailIdParamSchema = anggotaDetailIdParamSchema;

// POST /api/anggota_detail
export const createAnggotaDetailSchema = z.object({
  id_anggota: z.coerce.number().int().positive("id_anggota wajib diisi dan berupa angka positif"),
  id_kabinet: z.coerce.number().int().positive("id_kabinet wajib diisi dan berupa angka positif"),
  id_departemen: z.coerce.number().int().positive("id_departemen wajib diisi dan berupa angka positif"),
  nama_jabatan: z.string().trim().min(1, "Jabatan wajib diisi"),
  foto_anggota: z.string().url("Foto anggota harus berupa URL").optional().nullable(),
});

// PATCH /api/anggota_detail/[id]
export const updateAnggotaDetailSchema = z
  .object({
    nama_jabatan: z.string().trim().min(1).optional(),
    id_departemen: z.coerce.number().int().positive().optional(),
    foto_anggota: z.string().url("Foto anggota harus berupa URL").optional().nullable(),
  })
  .refine((v) => Object.keys(v).length > 0, {
    message: "Minimal kirim 1 field untuk diupdate",
  });
