import { FormField } from "../formModal";

export const anggotaCreateFields: FormField[] = [
  { name: 'nama_anggota', label: 'NAMA ANGGOTA', type: 'text', required: true, side: 'left', placeholder: 'Nama Anggota' },
  { name: 'nama_jabatan', label: 'JABATAN', type: 'text', required: true, side: 'left', placeholder: 'Jabatan anggota' },
  { name: 'foto_anggota', label: 'UPLOAD FOTO', type: 'file', side: 'right' },
];

export const anggotaEditFields: FormField[] = [
  { name: 'nama_anggota', label: 'NAMA ANGGOTA', type: 'text', required: true, side: 'left', placeholder: 'Nama Anggota' },
  { name: 'nama_jabatan', label: 'JABATAN', type: 'text', required: true, side: 'left', placeholder: 'Jabatan anggota' },
  { name: 'foto_anggota', label: 'UPLOAD FOTO', type: 'file', side: 'right' },
];
