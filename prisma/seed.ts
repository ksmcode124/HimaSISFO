
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const komunitasData = [
  {
    nama_komunitas: "Komunitas Futsal",
    foto_komunitas: "/assets/komunitas/futsal/foto/header.webp",
    deskripsi:
      "Komunitas Futsal HIMASISFO merupakan salah satu komunitas mahasiswa yang berada di bawah naungan Departemen Minat dan Bakat HIMASISFO. Komunitas ini dibentuk sebagai ruang bagi mahasiswa Sistem Informasi yang memiliki minat dan bakat di bidang olahraga bola futsal. Komunitas ini bertujuan menyalurkan hobi secara positif, meningkatkan prestasi dan kebugaran jasmani, serta menyeimbangkan kegiatan akademik dan nonakademik. Selain itu, komunitas ini menanamkan nilai sportivitas, disiplin, kerja sama tim, dan solidaritas, serta terbuka bagi seluruh mahasiswa tanpa memandang tingkat kemampuan.",
    link_gabung:
      "https://chat.whatsapp.com/Ijlxmm7vhRm6dpRaCflNwV",
    foto_jersey:
      "/assets/komunitas/badminton/jersey/jerseyFutsal.webp",
    dokumentasi: [
      {
        foto_komunitas: "/assets/komunitas/futsal/foto/futsal1.webp",
        nama_kegiatan: "Dokumentasi Futsal 1",
      },
      {
        foto_komunitas: "/assets/komunitas/futsal/foto/header.webp",
        nama_kegiatan: "Dokumentasi Futsal 2",
      },
      {
        foto_komunitas: "/assets/komunitas/futsal/foto/futsal1.webp",
        nama_kegiatan: "Dokumentasi Futsal 3",
      },
    ],
  },
  {
    nama_komunitas: "Komunitas Basket",
    foto_komunitas: "/assets/komunitas/basket/foto/header.webp",
    deskripsi:
      "Komunitas Bola Basket HIMASISFO merupakan salah satu komunitas mahasiswa yang berada di bawah naungan Departemen Minat dan Bakat HIMASISFO. Komunitas ini dibentuk sebagai ruang bagi mahasiswa Sistem Informasi yang memiliki minat dan bakat di bidang olahraga bola basket. Komunitas Basket bertujuan untuk menyalurkan hobi olahraga mahasiswa secara positif sekaligus mengembangkan kemampuan teknis, fisik, dan mental dalam bermain basket. Selain sebagai sarana berolahraga dan menjaga kebugaran, komunitas ini juga berperan dalam membangun sikap sportivitas, disiplin, kerja sama tim, serta rasa solidaritas antaranggota. Melalui berbagai kegiatan rutin dan partisipasi dalam kompetisi, Komunitas Basket HIMASISFO diharapkan mampu menjadi ruang pengembangan diri bagi mahasiswa sekaligus membawa nama baik Program Studi Sistem Informasi di tingkat fakultas maupun universitas.",
    link_gabung:
      "https://chat.whatsapp.com/KY8CqLnEruGHLoP4weLlqt?s=cl&p=i&mlu=4&ilr=4&iam=2",
    foto_jersey:
      "/assets/komunitas/badminton/jersey/jerseyBasket.webp",
    dokumentasi: [
      {
        foto_komunitas: "/assets/komunitas/basket/foto/basket1.webp",
        nama_kegiatan: "Dokumentasi Basket 1",
      },
      {
        foto_komunitas: "/assets/komunitas/basket/foto/header.webp",
        nama_kegiatan: "Dokumentasi Basket 2",
      },
      {
        foto_komunitas: "/assets/komunitas/basket/foto/basket1.webp",
        nama_kegiatan: "Dokumentasi Basket 3",
      },
    ],
  },
  {
    nama_komunitas: "Komunitas Badminton",
    foto_komunitas: "/assets/komunitas/badminton/foto/header.webp",
    deskripsi:
      "Komunitas Badminton HIMASISFO merupakan salah satu komunitas minat dan bakat yang berada di bawah naungan Departemen Minat dan Bakat HIMASISFO. Komunitas ini menjadi wadah bagi mahasiswa Sistem Informasi yang memiliki ketertarikan dan hobi dalam olahraga badminton. Komunitas Badminton secara rutin mengadakan kegiatan latihan bersama dalam suasana yang santai, sportif, dan menyenangkan. Selain sebagai sarana berolahraga dan menjaga kebugaran, komunitas ini juga bertujuan untuk mempererat hubungan antaranggota serta membangun semangat kebersamaan di lingkungan HIMASISFO. Melalui komunitas ini, mahasiswa dapat mengembangkan kemampuan bermain badminton, baik secara teknik maupun mental, serta menyalurkan energi positif sebagai bentuk refreshing dari aktivitas perkuliahan.",
    link_gabung:
      "https://chat.whatsapp.com/BOMgZiDPMEa1gIieRH6Ssb",
    foto_jersey: null,
    dokumentasi: [
      {
        foto_komunitas: "/assets/komunitas/badminton/foto/header.webp",
        nama_kegiatan: "Dokumentasi Badminton 1",
      },
      {
        foto_komunitas: "/assets/komunitas/badminton/foto/header.webp",
        nama_kegiatan: "Dokumentasi Badminton 2",
      },
      {
        foto_komunitas: "/assets/komunitas/badminton/foto/header.webp",
        nama_kegiatan: "Dokumentasi Badminton 3",
      },
    ],
  },
  {
    nama_komunitas: "Komunitas Arak-Arakan",
    foto_komunitas: "/assets/komunitas/arakArakan/foto/header.webp",
    deskripsi:
      "Komunitas Arak-Arakan Sistem Informasi merupakan salah satu komunitas yang berada di bawah naungan Departemen Minat dan Bakat HIMASISFO. Komunitas ini dibentuk sebagai wadah bagi mahasiswa Sistem Informasi yang memiliki minat dalam bidang dukungan, kreativitas, dan partisipasi aktif pada berbagai kegiatan internal maupun eksternal HIMASISFO. Komunitas Arak-Arakan berdiri sejajar dengan komunitas lain yang ada di HIMASISFO, seperti komunitas futsal, basket, dan bulutangkis. Peran utama komunitas ini adalah memberikan dukungan moral, semangat, dan apresiasi kepada komunitas maupun tim yang sedang mengikuti kegiatan, pertandingan, atau kompetisi. Selain itu, komunitas ini juga terlibat dalam berbagai kegiatan yang berkaitan dengan pengapresiasian, penyambutan, serta penguatan solidaritas antaranggota HIMASISFO, sehingga tercipta rasa kebersamaan dan kekompakan di lingkungan organisasi.",
    link_gabung:
      "https://chat.whatsapp.com/DaIkHTdZKWL7ncSpXcUkDB",
    foto_jersey: null,
    dokumentasi: [
      {
        foto_komunitas:
          "/assets/komunitas/arakArakan/foto/DSC08218.webp",
        nama_kegiatan: "Dokumentasi Arak-Arakan 1",
      },
      {
        foto_komunitas:
          "/assets/komunitas/arakArakan/foto/DSC08344.webp",
        nama_kegiatan: "Dokumentasi Arak-Arakan 2",
      },
      {
        foto_komunitas:
          "/assets/komunitas/arakArakan/foto/DSC08362.webp",
        nama_kegiatan: "Dokumentasi Arak-Arakan 3",
      },
    ],
  },
];

async function main() {
  for (const item of komunitasData) {
    const existing = await prisma.komunitas.findFirst({
      where: {
        id_kabinet: 3,
        nama_komunitas: item.nama_komunitas,
      },
    });

    if (existing) {
      console.log(`${item.nama_komunitas} sudah ada, dilewati.`);
      continue;
    }

    await prisma.komunitas.create({
      data: {
        id_kabinet: 3,
        nama_komunitas: item.nama_komunitas,
        foto_komunitas: item.foto_komunitas,
        deskripsi: item.deskripsi,
        link_gabung: item.link_gabung,
        foto_jersey: item.foto_jersey,
        dokumentasi: {
          create: item.dokumentasi,
        },
      },
    });

    console.log(`${item.nama_komunitas} berhasil ditambahkan.`);
  }
}

main()
  .catch((error) => {
    console.error("Gagal melakukan seeding:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });