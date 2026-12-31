import { z } from "zod"


// Validasi param /api/proker/:id
export const prokerIdParamSchema = z.object({
  id: z.coerce
    .number()
    .int()
    .positive("ID proker harus berupa angka positif"),
})

export const createProkerSchema = z.object({
  id_departemen: z.coerce.number().int().positive("id_departemen wajib diisi dan berupa angka positif"),
  id_kabinet: z.coerce.number().int().positive("id_kabinet wajib diisi dan berupa angka positif"),
  id_detail_anggota: z.coerce.number().int().positive("Penanggung jawab proker wajib dipilih"),
  nama_proker: z.string().min(3, "Nama proker minimal 3 karakter"),
  deskripsi: z.string().optional(),
  foto_proker: z.string().url().optional().nullable(),
})

export const updateProkerSchema = z.object({
  id_detail_anggota: z.coerce.number().int().positive().optional(),
  nama_proker: z.string().min(3).optional(),
  deskripsi: z.string().optional(),
  foto_proker: z.string().url().optional().nullable(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "Minimal isi 1 field untuk update",
})
