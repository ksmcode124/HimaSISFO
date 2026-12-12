import { FormField } from "../formModal";

export const createKomunitasFields: FormField[] = [
  { name: "id_kabinet", label: "ID KABINET", type: "number", side: "left", required: true, placeholder: "Masukkan ID Kabinet" },
  { name: "nama_komunitas", label: "NAMA KOMUNITAS", type: "text", side: "left", required: true, placeholder: "Nama Komunitas" },
  { name: "deskripsi", label: "DESKRIPSI", type: "textarea", side: "left", rows: 3, placeholder: "Deskripsi komunitas" },
  { name: "foto_komunitas", label: "URL FOTO KOMUNITAS", type: "text", side: "left", placeholder: "https://example.com/foto-komunitas.webp" },
  { name: "foto_jersey", label: "URL FOTO JERSEY", type: "text", side: "left", placeholder: "https://example.com/foto-jersey.webp" },
  { name: "link_gabung", label: "LINK GABUNG", type: "text", side: "left", placeholder: "https://example.com/join" },
];

export const updateKomunitasFields: FormField[] = [
  { name: "id_kabinet", label: "ID KABINET", type: "number", side: "left", required: true, placeholder: "Masukkan ID Kabinet" },
  { name: "nama_komunitas", label: "NAMA KOMUNITAS", type: "text", side: "left", required: true, placeholder: "Nama Komunitas" },
  { name: "deskripsi", label: "DESKRIPSI", type: "textarea", side: "left", rows: 3, placeholder: "Deskripsi komunitas" },
  { name: "foto_komunitas", label: "URL FOTO KOMUNITAS", type: "text", side: "left", placeholder: "https://example.com/foto-komunitas.webp" },
  { name: "foto_jersey", label: "URL FOTO JERSEY", type: "text", side: "left", placeholder: "https://example.com/foto-jersey.webp" },
  { name: "link_gabung", label: "LINK GABUNG", type: "text", side: "left", placeholder: "https://example.com/join" },
];