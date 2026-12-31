import { z } from "zod"

export const komunitasIdParamSchema = z.object({
  id: z.coerce.number().int().positive("ID komunitas harus berupa angka positif"),
});

export const createKomunitasSchema = z.object({
  id_kabinet: z.coerce.number().int().positive("id_kabinet wajib diisi dan berupa angka positif"),
  nama_komunitas: z.string().trim().min(1, "Nama komunitas wajib diisi"),
  foto_komunitas: z.string().url("Foto komunitas harus berupa URL").optional().nullable(),
  deskripsi: z.string().optional().nullable(),
  link_gabung: z.string().url("Link gabung harus berupa URL").optional().nullable(),
  foto_jersey: z.string().url("Foto jersey harus berupa URL").optional().nullable(),
})

export const updateKomunitasSchema = z.object({
  id_kabinet: z.coerce.number().int().positive().optional(),
  nama_komunitas: z.string().trim().min(1).optional(),
  foto_komunitas: z.string().url("Foto komunitas harus berupa URL").optional().nullable(),
  deskripsi: z.string().optional().nullable(),
  link_gabung: z.string().url("Link gabung harus berupa URL").optional().nullable(),
  foto_jersey: z.string().url("Foto jersey harus berupa URL").optional().nullable(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "Minimal isi 1 field untuk update",
})
