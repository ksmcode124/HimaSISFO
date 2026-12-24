/*
  Warnings:

  - The primary key for the `detail_anggota` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_detail` on the `detail_anggota` table. All the data in the column will be lost.
  - You are about to drop the column `id_jabatan` on the `detail_anggota` table. All the data in the column will be lost.
  - You are about to drop the column `deskripsi` on the `kabinet` table. All the data in the column will be lost.
  - You are about to drop the column `id_kabinet` on the `proker` table. All the data in the column will be lost.
  - You are about to drop the `elemen_logo` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `event` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `jabatan` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `nama_jabatan` to the `detail_anggota` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_detail_anggota` to the `proker` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "detail_anggota" DROP CONSTRAINT "detail_anggota_id_anggota_fkey";

-- DropForeignKey
ALTER TABLE "detail_anggota" DROP CONSTRAINT "detail_anggota_id_departemen_fkey";

-- DropForeignKey
ALTER TABLE "detail_anggota" DROP CONSTRAINT "detail_anggota_id_jabatan_fkey";

-- DropForeignKey
ALTER TABLE "detail_anggota" DROP CONSTRAINT "detail_anggota_id_kabinet_fkey";

-- DropForeignKey
ALTER TABLE "elemen_logo" DROP CONSTRAINT "elemen_logo_id_kabinet_fkey";

-- DropForeignKey
ALTER TABLE "event" DROP CONSTRAINT "event_id_kabinet_fkey";

-- DropForeignKey
ALTER TABLE "proker" DROP CONSTRAINT "proker_id_departemen_fkey";

-- DropForeignKey
ALTER TABLE "proker" DROP CONSTRAINT "proker_id_kabinet_fkey";

-- AlterTable
ALTER TABLE "anggota" ADD COLUMN     "NIM" TEXT;

-- AlterTable
ALTER TABLE "departemen" ADD COLUMN     "foto_departemen" TEXT;

-- AlterTable
ALTER TABLE "detail_anggota" DROP CONSTRAINT "detail_anggota_pkey",
DROP COLUMN "id_detail",
DROP COLUMN "id_jabatan",
ADD COLUMN     "id_detail_anggota" SERIAL NOT NULL,
ADD COLUMN     "nama_jabatan" TEXT NOT NULL,
ADD CONSTRAINT "detail_anggota_pkey" PRIMARY KEY ("id_detail_anggota");

-- AlterTable
ALTER TABLE "kabinet" DROP COLUMN "deskripsi",
ADD COLUMN     "foto_kabinet" TEXT,
ADD COLUMN     "tentang_kabinet" TEXT;

-- AlterTable
ALTER TABLE "proker" DROP COLUMN "id_kabinet",
ADD COLUMN     "id_detail_anggota" INTEGER NOT NULL;

-- DropTable
DROP TABLE "elemen_logo";

-- DropTable
DROP TABLE "event";

-- DropTable
DROP TABLE "jabatan";

-- CreateTable
CREATE TABLE "elemen_kabinet" (
    "id_elemen_kabinet" SERIAL NOT NULL,
    "id_kabinet" INTEGER NOT NULL,
    "nama_elemen" TEXT NOT NULL,
    "gambar_logo" TEXT,
    "deskripsi" TEXT,

    CONSTRAINT "elemen_kabinet_pkey" PRIMARY KEY ("id_elemen_kabinet")
);

-- CreateTable
CREATE TABLE "elemen_departemen" (
    "id_elemen_departemen" SERIAL NOT NULL,
    "id_departemen" INTEGER NOT NULL,
    "nama_elemen" TEXT NOT NULL,
    "gambar_logo" TEXT,
    "deskripsi" TEXT,

    CONSTRAINT "elemen_departemen_pkey" PRIMARY KEY ("id_elemen_departemen")
);

-- CreateTable
CREATE TABLE "agenda" (
    "id_agenda" SERIAL NOT NULL,
    "id_kabinet" INTEGER NOT NULL,
    "kategori" TEXT NOT NULL,
    "gambar_agenda" TEXT,
    "deskripsi" TEXT,
    "judul" TEXT NOT NULL,
    "tanggal_mulai" TIMESTAMP(3) NOT NULL,
    "tanggal_berakhir" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "agenda_pkey" PRIMARY KEY ("id_agenda")
);

-- CreateTable
CREATE TABLE "komunitas" (
    "id_komunitas" SERIAL NOT NULL,
    "id_kabinet" INTEGER NOT NULL,
    "nama_komunitas" TEXT NOT NULL,
    "foto_komunitas" TEXT,
    "deskripsi" TEXT,
    "link_gabung" TEXT,
    "foto_jersey" TEXT,

    CONSTRAINT "komunitas_pkey" PRIMARY KEY ("id_komunitas")
);

-- CreateTable
CREATE TABLE "dokumentasi_komunitas" (
    "id_dok_komunitas" SERIAL NOT NULL,
    "id_komunitas" INTEGER NOT NULL,
    "foto_komunitas" TEXT NOT NULL,
    "nama_kegiatan" TEXT NOT NULL,

    CONSTRAINT "dokumentasi_komunitas_pkey" PRIMARY KEY ("id_dok_komunitas")
);

-- CreateTable
CREATE TABLE "komunitas_pencapaian" (
    "id_pencapaian" SERIAL NOT NULL,
    "id_komunitas" INTEGER NOT NULL,
    "foto_pencapaian" TEXT,
    "judul" TEXT NOT NULL,
    "tanggal_pencapaian" TIMESTAMP(3) NOT NULL,
    "deskripsi" TEXT,

    CONSTRAINT "komunitas_pencapaian_pkey" PRIMARY KEY ("id_pencapaian")
);

-- CreateTable
CREATE TABLE "aspirasi" (
    "id_aspirasi" SERIAL NOT NULL,
    "id_kabinet" INTEGER NOT NULL,
    "nama" TEXT,
    "isi_aspirasi" TEXT NOT NULL,
    "tanggal_dibuat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "aspirasi_pkey" PRIMARY KEY ("id_aspirasi")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id_auditlog" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "module" TEXT,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id_auditlog")
);

-- AddForeignKey
ALTER TABLE "elemen_kabinet" ADD CONSTRAINT "elemen_kabinet_id_kabinet_fkey" FOREIGN KEY ("id_kabinet") REFERENCES "kabinet"("id_kabinet") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "elemen_departemen" ADD CONSTRAINT "elemen_departemen_id_departemen_fkey" FOREIGN KEY ("id_departemen") REFERENCES "departemen"("id_departemen") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detail_anggota" ADD CONSTRAINT "detail_anggota_id_anggota_fkey" FOREIGN KEY ("id_anggota") REFERENCES "anggota"("id_anggota") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detail_anggota" ADD CONSTRAINT "detail_anggota_id_kabinet_fkey" FOREIGN KEY ("id_kabinet") REFERENCES "kabinet"("id_kabinet") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detail_anggota" ADD CONSTRAINT "detail_anggota_id_departemen_fkey" FOREIGN KEY ("id_departemen") REFERENCES "departemen"("id_departemen") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "proker" ADD CONSTRAINT "proker_id_departemen_fkey" FOREIGN KEY ("id_departemen") REFERENCES "departemen"("id_departemen") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "proker" ADD CONSTRAINT "proker_id_detail_anggota_fkey" FOREIGN KEY ("id_detail_anggota") REFERENCES "detail_anggota"("id_detail_anggota") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agenda" ADD CONSTRAINT "agenda_id_kabinet_fkey" FOREIGN KEY ("id_kabinet") REFERENCES "kabinet"("id_kabinet") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "komunitas" ADD CONSTRAINT "komunitas_id_kabinet_fkey" FOREIGN KEY ("id_kabinet") REFERENCES "kabinet"("id_kabinet") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dokumentasi_komunitas" ADD CONSTRAINT "dokumentasi_komunitas_id_komunitas_fkey" FOREIGN KEY ("id_komunitas") REFERENCES "komunitas"("id_komunitas") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "komunitas_pencapaian" ADD CONSTRAINT "komunitas_pencapaian_id_komunitas_fkey" FOREIGN KEY ("id_komunitas") REFERENCES "komunitas"("id_komunitas") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "aspirasi" ADD CONSTRAINT "aspirasi_id_kabinet_fkey" FOREIGN KEY ("id_kabinet") REFERENCES "kabinet"("id_kabinet") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
