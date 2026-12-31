export type ColorMap = Partial<Record<string, string>>

// Elemen logo kabinet
export interface ElemenLogo {
  id: number;
  nama_elemen: string;
  gambar_elemen: string | null;
  deskripsi_elemen: string | null;
}

// Elemen departemen
export interface ElemenDepartemen {
  id: number;
  nama_elemen: string;
  gambar_elemen: string | null;
  deskripsi_elemen: string | null;
}

// Nested interface untuk reuse
export interface Departemen {
  nama_departemen: string;
  deskripsi_departemen: string | null;
  foto_departemen: string | null;
  logo_departemen: string | null;
  elemen_departemen: ElemenDepartemen[];
}

export interface Proker {
  id: number;
  nama_proker: string;
  foto_proker: string | null;
  deskripsi_proker: string | null;
}

export interface Anggota {
  id: number;
  nama_anggota: string;
  jabatan: string;
  foto_anggota: string | null;
}

// Departemen inti
export interface DepartemenInti {
  id: number;
  nama_departemen: string;
  logo_departemen: string | null;
  anggota: Anggota[];
}

// Departemen biasa
export interface DepartemenListItem {
  id_departemen: number;
  nama_departemen: string;
  logo_departemen: string | null;
}

// Untuk daftar kabinet singkat
export interface KabinetListItem {
  id_kabinet: number;
  nama_kabinet: string;
  tahun_kerja: string;
  tagline: string | null;
}

// Kabinet utama
export interface Kabinet {
  id: number;
  nama_kabinet: string;
  tahun_kerja: string;
  tagline: string | null;
  visi: string | null;
  misi: string | null;
  foto_kabinet: string[];
  deskripsi: string | null;
  logo: string | null;
  elemen_logo: ElemenLogo[];
  departemenInti: DepartemenInti;
}

// Response akhir
export interface KabinetResponse {
  kabinet: Kabinet;
  departemen: DepartemenListItem[];
  kabinetList: KabinetListItem[];
}

// Response API
export interface DepartemenResponse {
  departemen: Departemen;
  proker: Proker[];
  anggota: Anggota[];
}

import type { Kabinet as KabinetApi } from "@/lib/types/interface";

export type KabinetDisplay = Omit<KabinetApi, "foto_kabinet"> & {
  foto_kabinet: string[];
};