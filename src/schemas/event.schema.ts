import { z } from "zod";

export const eventSchema = z.object({
  judul: z.string().min(1, "Judul event wajib diisi"),
  deskripsi: z.string().optional(),
  tanggal_mulai: z.coerce.date(),
  tanggal_berakhir: z.coerce.date(),
  gambar_event: z
    .string()
    .url("Gambar event harus berupa URL yang valid")
    .optional()
    .or(z.literal("")),
  kategori: z.string().min(1, "Kategori event wajib diisi"),
  id_kabinet: z.coerce.number().int().positive("id_kabinet harus angka positif"),
});

export const updateEventSchema = z.object({
  judul: z.string().min(1, "Judul event wajib diisi").optional(),
  deskripsi: z.string().optional(),
  tanggal_mulai: z.coerce.date().optional(),
  tanggal_berakhir: z.coerce.date().optional(),
  gambar_event: z
    .string()
    .url("Gambar event harus berupa URL yang valid")
    .optional()
    .or(z.literal(""))
    .optional(),
  kategori: z.string().min(1).optional(),
  id_kabinet: z.coerce.number().int().positive().optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "Minimal isi 1 field untuk update",
});