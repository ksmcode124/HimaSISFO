export interface administrasi_link {
  label: string;
  href: string;
}

export interface administrasi_step {
  number: string;
  title: string;
  sub_items?: string[];
  links?: administrasi_link[];
}

export interface administrasi_section {
  slug: string;
  title: string;
  subtitle?: string;
  steps: administrasi_step[];
  persyaratan?: string[];
  note?: string;
}

export interface blanko_item {
  id: string;
  title: string;
  image: string;
  filepath: string;
}

export interface administrasi_hero_data {
  title: string;
  subtitle: string;
  description: string;
}

export const mock_administrasi_hero: administrasi_hero_data = {
  title: "ADMINISTRASI",
  subtitle: "Panduan Alur & Layanan Administrasi Akademik",
  description:
    "Informasi lengkap mengenai alur pengajuan surat keterangan, sanggah UKT, yudisium, kerja praktik, seminar, sidang tugas akhir, serta kumpulan blanko resmi Program Studi Sistem Informasi UPN \"Veteran\" Yogyakarta.",
};

export const surat_keterangan_data: administrasi_section = {
  slug: "surat-keterangan",
  title: "Surat Keterangan Aktif Kuliah",
  subtitle: "Alur pengajuan Surat Keterangan Aktif Kuliah melalui SADEWA",
  steps: [
    {
      number: "01",
      title: "Membuka web SADEWA",
      links: [{ label: "SADEWA", href: "https://sadewa.upnyk.ac.id/" }],
    },
    {
      number: "02",
      title: "Pilih menu Kemahasiswaan dan klik sub menu Surat Aktif Kuliah",
    },
    {
      number: "03",
      title:
        "Pilih Permohonan Surat Keterangan Aktif lalu pilih keperluan permohonan",
      sub_items: [
        "Beasiswa",
        "Kehilangan Kartu Tanda Mahasiswa (KTM)",
        "Kehilangan KRP / Slip Pembayaran UKT",
        "Tunjangan gaji orang tua",
        "Tunjangan kesehatan / BPJS",
        "Tunjangan paspor",
      ],
    },
    {
      number: "04",
      title:
        "Isi data yang diperlukan dan unggah screenshot sejarah pembayaran UKT pada web SI-UKT",
      links: [{ label: "SI-UKT", href: "https://siukt.upnyk.ac.id/" }],
    },
    {
      number: "05",
      title:
        "Submit data lalu tunggu hingga status pengajuan berubah menjadi selesai dan download Surat Keterangan Aktif Kuliah",
    },
  ],
  note: "Apabila keperluan untuk membuat surat aktif kuliah tidak tersedia, maka dapat langsung mengunjungi Binwa (Kemahasiswaan) di Gedung Rektorat Kampus 1 UPNVY lantai dasar.",
};

export const pengajuan_sanggah_data: administrasi_section = {
  slug: "pengajuan-sanggah",
  title: "Pengajuan Sanggah UKT",
  subtitle: "Alur pengajuan sanggah UKT melalui laman SI-UKT",
  steps: [
    {
      number: "01",
      title: "Login pada web SI-UKT dengan memasukkan NIM dan PIN",
      links: [{ label: "SI-UKT", href: "https://siukt.upnyk.ac.id" }],
    },
    {
      number: "02",
      title: "Setelah login, pilih menu Pengajuan",
    },
    {
      number: "03",
      title: "Klik \"Saya mengajukan sanggah\" untuk memulai pengajuan sanggah",
    },
    {
      number: "04",
      title: "Pilih alasan pengajuan sanggah yang sesuai",
      // sub_items: [
      //   "Penetapan ulang: perubahan kemampuan ekonomi (penurunan) orang tua/wali/mahasiswa penanggung UKT",
      //   "Pembebasan karena bencana: bencana alam yang mengakibatkan hilangnya kemampuan membayar UKT",
      //   "Pembebasan karena telah menyelesaikan studi atau cuti kuliah",
      //   "Pengajuan angsuran UKT",
      //   "Pengurangan paling banyak 50% bagi mahasiswa yang mengambil Tugas Akhir dan/atau matkul selain TA < 7 SKS",
      // ],
    },
    {
      number: "05",
      title:
        "Klik \"Isi Data\" untuk mengisi data sanggah yang diperlukan sesuai alasan pengajuan",
    },
    {
      number: "06",
      title: "Cek kembali data yang diinputkan sebelum mengunci data",
    },
    {
      number: "07",
      title: "Klik YAKIN jika sudah tidak ada perubahan data",
    },
    {
      number: "08",
      title: "Pengumuman hasil pengajuan sanggah dapat dilihat melalui web SI-UKT",
    },
  ],
};

export const yudisium_daftar_data: administrasi_section = {
  slug: "yudisium-daftar",
  title: "INFORMASI YUDISIUM",
  subtitle: "APA SAJA PERSYARATAN YUDISIUM?",
  steps: [
    {
      number: "01",
      title:
        "MELENGKAPI BERKAS DAN MEMBAWA SURAT KETERANGAN BERHAK MENGIKUTI YUDISIUM YANG TELAH DICETAK SEBELUMNYA KE TU JURUSAN INFORMATIKA UNTUK DISAHKAN.",
      links: [
        {
          label: "Surat Keterangan Berhak Mengikuti Yudisium",
          href: "https://bakpk.upnyk.ac.id/public/assets/upload/surat-keterangan-berhak-mengikuti-yudisium-fti.pdf",
        },
      ],
    },
    {
      number: "02",
      title:
        "MENYERAHKAN SEMUA BERKAS KE TU JURUSAN INFORMATIKA DALAM MAP RAPI UNTUK DIVERIFIKASI KELENGKAPAN FISIK DAN ARSIP PROGRAM STUDI.",
    },
    {
      number: "03",
      title:
        "MENDAFTAR YUDISIUM MELALUI WEB SADEWA MENGGUNAKAN AKUN SSO MAHASISWA MASING-MASING SESUAI PERIODE BUKA PENDAFTARAN.",
      links: [{ label: "SADEWA", href: "https://sadewa.upnyk.ac.id/" }],
    },
    {
      number: "04",
      title:
        "PILIH MENU AKADEMIK LALU KLIK SUB MENU PENGAJUAN YUDISIUM PADA SIDEBAR DASBOR SADEWA UNTUK MEMULAI ENTRI DATA KELULUSAN.",
    },
    {
      number: "05",
      title:
        "ISI DATA DENGAN BENAR DAN UPLOAD SURAT KETERANGAN BERHAK MENGIKUTI YUDISIUM YANG TELAH DISAHKAN OLEH KAPRODI/KAJUR.",
    },
  ],
  persyaratan: [
    "Telah menempuh 144 SKS dengan nilai D maksimum 20% dari jumlah SKS dan tidak mempunyai nilai E, dibuktikan dengan melampirkan KHS yang disahkan oleh dosen wali (Template KHS Kurikulum 2021).",
    "Bukti jurnal telah dinyatakan diterima oleh reviewer (PTA.04).",
    "Bukti unggah naskah jurnal ke portal publikasi ilmiah (Open Journal System / repositori yang ditentukan jurusan) beserta screenshot tanda terima naskah final.",
    "Persetujuan bebas revisi dari penguji (SP.05) yang telah ditandatangani lengkap oleh Dosen Penguji 1, Penguji 2, dan Dosen Pembimbing.",
    "CD Dokumentasi Tugas Akhir berisi: Naskah TA lengkap format PDF dan DOCX (dilengkapi Bookmark/Heading); Scan lembar pengesahan pembimbing dan penguji; Source Code Program mentah dan kompilasi; Dokumen penunjang Tugas Akhir; serta Naskah Publikasi Ilmiah/Jurnal format PDF dan DOCX.",
    "Hasil tes TOEFL di UPT Lab. Bahasa UPN \"Veteran\" Yogyakarta dengan batas minimum skor capaian: 375.",
    "Surat keterangan bebas tanggungan peminjaman buku dan administrasi dari Perpustakaan Fakultas Teknik Industri (FTI).",
    "Fotocopy surat keterangan bebas pinjaman koleksi dan tanggungan dari UPT Perpustakaan Pusat Universitas (Gedung Perpustakaan UPNVY).",
    "Fotocopy ijazah pendidikan terakhir (SMA / SMK / MA / Sederajat) yang telah dilegalisasi basah sebanyak 2 (dua) lembar.",
    "Pasfoto hitam putih ukuran 4x6 dicetak di kertas doff berkualitas tinggi sebanyak 6 (enam) lembar (pakaian resmi jas dan berdasi).",
    "Fotocopy Kartu Tanda Penduduk (e-KTP) yang masih aktif dan terbaca jelas NIK serta data identitas diri sebanyak 2 (dua) lembar.",
    "Transkrip nilai akademik komprehensif terbaru yang dicetak dari portal akademik sebanyak 2 (dua) lembar resmi.",
    "Lembar pengesahan pembimbing dan dosen penguji asli bertanda tangan basah asli sebanyak 2 (dua) lembar cetak berkualitas.",
    "Bukti unggah Yudisium secara online ke naskah tugas akhir yang dijilid menyatu sebanyak 4 (empat) eksemplar naskah.",
  ],
};

export const kerja_praktik_data: administrasi_section = {
  slug: "kerja-praktik",
  title: "Daftar Kerja Praktik",
  subtitle: "Alur pengajuan, pelaksanaan, hingga pelaporan Kerja Praktik (KP)",
  steps: [
    {
      number: "01",
      title:
        "MAHASISWA MENENTUKAN JENIS KP YANG DIPILIH, LOKASI PELAKSANAAN, TOPIK MASALAH YANG AKAN DIKERJAKAN ATAU DIBAHAS, DAN TELAH MENJALIN KOMUNIKASI DENGAN PIMPINAN/CONTACT PERSON DI LOKASI PELAKSANAAN KP.",
    },
    {
      number: "02",
      title:
        "MAHASISWA MENYIAPKAN BERKAS ADMINISTRASI KP: SURAT PERNYATAAN PENGAMBILAN MK KP[1], PROPOSAL KP[2], KRS DAN TRANSKRIP TERBARU, SERTA SERTIFIKAT KOMPETENSI TEKNIS.",
      sub_items: [
        "Surat pernyataan pengambilan MK KP",
        "Proposal KP untuk perusahaan sesuai format",
        "Kartu Rencana Studi (KRS) terbaru",
        "Transkrip nilai terbaru",
        "Sertifikat kompetensi teknis",
      ],
      links: [
        {
          label: "Surat Pernyataan Pengambilan MK KP",
          href: "https://docs.google.com/document/d/1F_IT8TdcL-Tpth22t7Qt9hXYbPjh3FnN/",
        },
        {
          label: "Format Proposal KP",
          href: "https://docs.google.com/document/d/1kmL2szxSuop-HslRFtuMs5ubMuw9dbmL/",
        },
      ],
    },
    {
      number: "03",
      title:
        "MAHASISWA MELAKUKAN PENDAFTARAN PADA WEB SADEWA DENGAN MENGINPUT PENGAJUAN KP DAN MELENGKAPI DOKUMEN DAN DATA YANG DIPERLUKAN",
      links: [{ label: "SADEWA", href: "https://sadewa.upnyk.ac.id/" }],
    },
    {
      number: "04",
      title:
        "MAHASISWA MENUNGGU DOSEN WALI MEMERIKSA KELENGKAPAN BERKAS DAN PERSYARATAN",
    },
    {
      number: "05",
      title:
        "DOSEN WALI MEMVERIFIKASI KELENGKAPAN DOKUMEN DAN MEMBERIKAN PERSETUJUAN KP APABILA PERSYARATAN TELAH SESUAI",
    },
    {
      number: "06",
      title:
        "MAHASISWA MENGINPUT INFORMASI DETAIL MENGENAI INSTANSI KP SETELAH MENERIMA PERSETUJUAN DARI DOSEN WALI",
    },
    {
      number: "07",
      title:
        "MAHASISWA MENUNGGU KOORDINATOR KP MEMERIKSA KELENGKAPAN BERKAS, PERSYARATAN, DAN KELAYAKAN INSTANSI YANG DIPILIH UNTUK PELAKSANAAN KP",
    },
    {
      number: "08",
      title:
        "KOORDINATOR KP MEMVERIFIKASI KELENGKAPAN DOKUMEN DAN INFORMASI INSTANSI YANG DIBERIKAN OLEH MAHASISWA, SERTA MEMBERIKAN PERSETUJUAN PELAKSANAAN KP APABILA INFORMASI MENGENAI INSTANSI KP, PERSYARATAN DAN KELENGKAPAN TELAH SESUAI",
    },
    {
      number: "09",
      title: "FAKULTAS MEMPROSES SURAT PENGANTAR PERMOHONAN KP",
    },
    {
      number: "10",
      title:
        "MAHASISWA MENGIRIMKAN SURAT PENGANTAR PERMOHONAN KP DISERTAI DENGAN PROPOSAL KP (APABILA DIBUTUHKAN) KE PERUSAHAAN TEMPAT PELAKSANAAN KP",
    },
    {
      number: "11",
      title:
        "SETELAH MENERIMA BALASAN PERUSAHAAN, MAHASISWA MENGUNGGAH SURAT BALASAN DAN MENGISI JADWAL KP DI SISTEM KP; JIKA DITOLAK, TETAP UNGGAH SURAT, PILIH OPSI \"DITOLAK\", LALU ULANGI PENGAJUAN DARI TAHAP KE-6.",
      sub_items: [
        "Unggah surat balasan dari perusahaan",
        "Input informasi waktu pelaksanaan KP sesuai persetujuan perusahaan",
        "Jika ditolak, tetap unggah surat balasan, pilih opsi \"ditolak\", lalu ulang pengajuan pada tahap ke-6",
      ],
    },
    {
      number: "12",
      title:
        "KOORDINATOR KP MENUNJUK SEORANG DOSEN SEBAGAI DOSEN PEMBIMBING KP SESUAI DENGAN KESESUAIAN KOMPETENSI DOSEN DENGAN OBJEK KP DAN DISTRIBUSI BEBAN MINIMAL KP DOSEN",
    },
    {
      number: "13",
      title:
        "DOSEN PEMBIMBING KP MEMBERIKAN PERSETUJUAN DAN REVIEW MENGENAI RENCANA PELAKSANAAN KP YANG DIUSULKAN MAHASISWA",
    },
    {
      number: "14",
      title: "FAKULTAS MEMPROSES SURAT TUGAS KP",
    },
    {
      number: "15",
      title:
        "MAHASISWA MELAKSANAKAN KP SESUAI JADWAL DENGAN MEMBAWA SALINAN SURAT TUGAS, MENGISI LOGBOOK DAN DOKUMENTASI DI SISTEM KP UNTUK LAPORAN AKHIR SERTA SEMINAR, SERTA RUTIN BIMBINGAN DENGAN MENGISI LEMBAR KONSULTASI LAPANGAN DAN MENJADWALKAN KONSULTASI BERKALA DENGAN DOSEN PEMBIMBING DI SISTEM KP.",
      sub_items: [
        "Membawa salinan surat tugas KP",
        "Mengisi catatan harian (logbook) dan dokumentasi kegiatan pada sistem KP",
        "Mempersiapkan dokumentasi kegiatan untuk seminar KP",
        "Rutin bimbingan dengan pembimbing lapangan dan dosen pembimbing",
      ],
      links: [
        {
          label: "Lembar Konsultasi Pembimbing Lapangan",
          href: "https://docs.google.com/document/d/1_T_4hQtqnS6po6bBqU_8gzsdrO6GTz1X/",
        },
      ],
    },
    {
      number: "16",
      title:
        "MAHASISWA YANG TELAH SELESAI MELAKUKAN KP WAJIB MEMBUAT LAPORAN KP DAN MENUNJUKKAN KEPADA DOSEN PEMBIMBING DAN PEMBIMBING LAPANGAN UNTUK DIEVALUASI",
    },
    {
      number: "17",
      title:
        "MAHASISWA MENYERAHKAN FORMULIR NILAI KE PEMBIMBING LAPANGAN UNTUK DIBERIKAN PENILAIAN KP",
    },
    {
      number: "18",
      title:
        "MAHASISWA MENGUNGGAH LAPORAN KP FINAL SETELAH MEMPEROLEH PERSETUJUAN DARI DOSEN PEMBIMBING KP UNTUK DILAKUKAN PENILAIAN",
    },
  ],
};

export const daftar_seminar_data: administrasi_section = {
  slug: "daftar-seminar",
  title: "Daftar Seminar Tugas Akhir",
  subtitle: "Alur pendaftaran Seminar Tugas Akhir melalui SITASI dan TU Jurusan",
  steps: [
    {
      number: "01",
      title:
        "Mengisi dan melengkapi data formulir pendaftaran Seminar Tugas Akhir pada web SITASI",
      links: [{ label: "SITASI", href: "https://siupnyk.online/sitasi/" }],
    },
    {
      number: "02",
      title: "Submit kemudian cetak formulir pendaftaran",
    },
    {
      number: "03",
      title: "Melengkapi berkas persyaratan Seminar Tugas Akhir",
      sub_items: [
        "Formulir pendaftaran Seminar Tugas Akhir",
        "Naskah Tugas Akhir (Bab 1, 2, dan 3) sebanyak 4 eksemplar",
        "Fotocopy Kartu Tanda Mahasiswa (KTM)",
        "Fotocopy KRS bukti sedang menempuh mata kuliah Seminar Tugas Akhir",
        "Halaman persetujuan seminar tugas akhir dari pembimbing (S.02)",
        "Surat keterangan bebas tanggungan dan selesai praktikum dari laboratorium",
        "Fotocopy buku bimbingan bukti telah mengikuti minimal 5 seminar TA dan 3 kali bertanya (S.03)",
        "Lembar transkrip akademik terakhir (telah mencantumkan nilai Kerja Praktik)",
        "Bukti telah mendaftar seminar tugas akhir pada web SITASI",
      ],
      links: [
        {
          label: "Form S.02",
          href: "https://docs.google.com/document/d/1PSW5VDDBmUmnmxIdxnN1hls6qWjqhT7U/",
        },
        {
          label: "Form S.03",
          href: "https://docs.google.com/document/d/1bUNzLt1w_uiXTNgWRQru0S3mQLAKKoWH/",
        },
      ],
    },
    {
      number: "04",
      title:
        "Mengunjungi TU Jurusan Informatika untuk menyerahkan berkas pendaftaran seminar tugas akhir",
    },
  ],
};

export const daftar_sidang_ta_data: administrasi_section = {
  slug: "daftar-sidang-ta",
  title: "Daftar Sidang Tugas Akhir",
  subtitle: "Alur pendaftaran Sidang Tugas Akhir melalui SITASI dan TU Jurusan",
  steps: [
    {
      number: "01",
      title:
        "Mengisi dan melengkapi data formulir pendaftaran Sidang Tugas Akhir pada web SITASI",
      links: [{ label: "SITASI", href: "https://siupnyk.online/sitasi/" }],
    },
    {
      number: "02",
      title: "Submit kemudian cetak formulir pendaftaran",
    },
    {
      number: "03",
      title: "Melengkapi berkas persyaratan Sidang Tugas Akhir",
      sub_items: [
        "Formulir pendaftaran Sidang Tugas Akhir",
        "Fotocopy KTM (2 lembar), Fotocopy KTP, Fotocopy Ijazah terakhir dilegalisir (2 lembar), Fotocopy Akta Kelahiran (2 lembar)",
        "Fotocopy bukti nilai Kerja Praktik / screenshot KHS BIMA (2 lembar)",
        "KRS yang mencantumkan mata kuliah Tugas Akhir",
        "KHS minimal 138 SKS dan Transkrip nilai terakhir ditandatangani dosen wali",
        "Bukti bimbingan minimal 8 kali (buku bimbingan Tugas Akhir)",
        "Halaman persetujuan sidang dari pembimbing (SP.02) dan catatan revisi seminar TA disahkan pembimbing (S.06)",
        "Hasil cek plagiasi naskah Tugas Akhir dan draft jurnal ilmiah",
        "Bukti pembayaran UKT semester berjalan (screenshot sejarah pembayaran SI-UKT)",
        "Bukti telah mendaftar sidang tugas akhir pada web SITASI",
      ],
      links: [
        {
          label: "Template KHS Kurikulum 2021",
          href: "https://docs.google.com/document/d/1KUMJ9_Or0pU3-ZzRyQy6jKU5cDUGaBSV/",
        },
        {
          label: "Form SP.02",
          href: "https://docs.google.com/document/d/15jDcfrhU0Aze0o7Hj3lifK25qBz1GRsB/",
        },
        {
          label: "Form S.06",
          href: "https://docs.google.com/document/d/1JeDyjY5NKmJ63sfwiRrw9J7Lz4mGT_9r/",
        },
        {
          label: "Template Jurnal",
          href: "https://docs.google.com/document/d/1HmklY9svmwZpUep8MLu-96Mfe_F1VPqU",
        },
      ],
    },
    {
      number: "04",
      title:
        "Mengunjungi TU Jurusan Informatika untuk mendaftar sidang tugas akhir",
    },
  ],
};

export const mock_administrasi_sections: administrasi_section[] = [
  surat_keterangan_data,
  pengajuan_sanggah_data,
  yudisium_daftar_data,
  kerja_praktik_data,
  daftar_seminar_data,
  daftar_sidang_ta_data,
];

export const mock_blanko_list: blanko_item[] = [
  {
    id: "cuti-akademik",
    title: "Blanko Pengajuan Cuti Akademik",
    image: "/assets/administrasi/prevAssets/blanko-pengajuan-cuti.webp",
    filepath: "https://docs.google.com/document/d/1rjP7tLK3HeWjX6_cTEYqaa3rf_pQOnRN",
  },
  {
    id: "pemulihan-status",
    title: "Blanko Pemulihan Status Mahasiswa",
    image: "/assets/administrasi/prevAssets/blanko-pemulihan-status.webp",
    filepath: "https://docs.google.com/document/d/1J6gCnvpoYB9g4SGz-Q62xsXIbZ4_jpoK",
  },
  {
    id: "pengunduran-diri",
    title: "Blanko Pengunduran Diri",
    image: "/assets/administrasi/prevAssets/blanko-pengunduran-diri.webp",
    filepath: "https://docs.google.com/document/d/1XEmOhtjAnkO2MlGmpcgnKqrrnh9ttlDT",
  },
  {
    id: "cetak-ijazah",
    title: "Blanko Cetak Ijazah dengan Bahasa Inggris",
    image: "/assets/administrasi/prevAssets/blanko-cetak-ijazah-inggris.webp",
    filepath: "https://docs.google.com/document/d/17YKOt1PJbGy-JRoXwon_JWBBAqUBobyJ",
  },
  {
    id: "cetak-transkrip",
    title: "Blanko Cetak Transkrip dengan Bahasa Inggris",
    image: "/assets/administrasi/prevAssets/blanko-cetak-transkrip-inggris.webp",
    filepath: "https://docs.google.com/document/d/1A9fmuVXR4li-Oh_Ln1TnGNBMGipxlido",
  },
  {
    id: "legalisir-ijazah",
    title: "Blanko Legalisir Ijazah",
    image: "/assets/administrasi/prevAssets/blanko-legalisir-ijazah.webp",
    filepath: "https://docs.google.com/document/d/1hq2y-qNCDjR8E_XKD2jULHP2WDPOJgX5",
  },
  {
    id: "legalisir-transkrip",
    title: "Blanko Legalisir Transkrip Akademik",
    image: "/assets/administrasi/prevAssets/blanko-legalisir-transkrip.webp",
    filepath: "https://docs.google.com/document/d/1B8_dx2odLHDDuamsoFgE10NkF16NE9DW",
  },
  {
    id: "legalisir-skl",
    title: "Blanko Legalisir Surat Keterangan Lulus",
    image: "/assets/administrasi/prevAssets/blanko-legalisir-skl.webp",
    filepath: "https://docs.google.com/document/d/1yLQdd_6VMxaLkbt_qk04gHb_yOsbjisw",
  },
];
