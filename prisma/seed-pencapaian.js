
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const dataPencapaian = [
    {
      id_komunitas: 1,
      foto_pencapaian: "https://example.com/foto-juara.jpg",
      judul: "Juara 1 Turnamen Futsal",
      tanggal_pencapaian: new Date("2025-08-15"),
      deskripsi: "Berhasil meraih juara pertama turnamen futsal.",
    },
    {
      id_komunitas: 1,
      foto_pencapaian: "https://example.com/foto-kompetisi.jpg",
      judul: "Juara 2 Kompetisi Basket",
      tanggal_pencapaian: new Date("2025-09-20"),
      deskripsi: "Berhasil meraih juara kedua kompetisi basket.",
    },
  ];

  const hasil = await prisma.komunitas_pencapaian.createMany({
    data: dataPencapaian,
  });

  console.log(`${hasil.count} data pencapaian berhasil ditambahkan.`);
}

main()
  .catch((error) => {
    console.error("Gagal menambahkan data:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
