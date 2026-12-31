import { KabinetResponse } from '@/lib/types/interface'

const advaya_dir = "/assets/kabinet/advayaCita";
// kalo dipake aja dah awkoakwo
const gelora_dir = "/assets/kabinet/geloraHarmoni";
const aksaya_dir = "/assets/kabinet/aksayaPatra";

const kabinet_list = [
    {
        id_kabinet: 1,
        nama_kabinet: "Advaya Cita",
        tahun_kerja: "2026/2027",
        tagline: "Satu Cita, Satu Gerak, Satu Dampak",
    },
    {
        id_kabinet: 2,
        nama_kabinet: "Gelora Harmoni",
        tahun_kerja: "2025/2026",
        tagline: "Satu Hati untuk Sistem Informasi",
    },
    {
        id_kabinet: 3,
        nama_kabinet: "Aksaya Patra",
        tahun_kerja: "2024/2025",
        tagline: "Sinergikan Potensi, Wujudkan Mimpi",
    },
];

export const MOCK_BY_KABINET_ID: Record<string, KabinetResponse> = {
    // ini buat advaya
    "1": {
        kabinet: {
            id: 1,
            foto_kabinet: `${advaya_dir}/kabinet1.webp`,
            nama_kabinet: "Advaya Cita",
            tagline: "Satu Cita, Satu Gerak, Satu Dampak",
            tahun_kerja: "2026/2027",
            logo: `${advaya_dir}/logo/logo.webp`,
            elemen_logo: [
                {
                    id: 2,
                    nama_elemen: "Jatayu",
                    gambar_elemen: `${advaya_dir}/logo/jatayu.webp`,
                    deskripsi_elemen: "Menegaskan identitas Sistem Informasi melalui simbol konektor alur yang menyatukan berbagai proses berbeda agar tetap sinkron dalam satu sistem yang terintegrasi."
                },
                {
                    id: 1,
                    nama_elemen: "Lingkaran",
                    gambar_elemen: `${advaya_dir}/logo/lingkaran.webp`,
                    deskripsi_elemen: "Melambangkan ajaran Advaita (tiada dualitas), di mana seluruh anggota meleburkan ego pribadi demi pengabdian tunggal yang utuh pada satu jiwa kabinet."
                },
                {
                    id: 3,
                    nama_elemen: "9 Helai Bulu",
                    gambar_elemen: `${advaya_dir}/logo/bulu.webp`,
                    deskripsi_elemen: "Merepresentasikan 9 departemen pilar kabinet yang saling bersinergi membentuk kesatuan sayap yang kokoh untuk menerbangkan visi bersama."
                },
            ],
            deskripsi: "Advaya dalam bahasa Sanskerta berarti “tanpa dualitas” atau “tidak ada dua hal yang berbeda”. Ini sering dipakai untuk menyatakan kesatuan, harmoni, atau keutuhan.\nCita berarti cita-cita, visi, atau keinginan luhur.",
            visi: "Mewujudkan Himpunan Sistem Informasi yang responsif dan mampu memperjuangkan aspirasi mahasiswa/i serta menjadi wadah pengembangan potensi akademik maupun non-akademik, melalui penguatan fondasi internal organisasi.",
            misi: [
                "1. Membangun sistem kerja internal yang profesional dan kolaboratif melalui penyelarasan tugas dan fungsi, penguatan koordinasi antar-departemen, serta penerapan manajemen organisasi yang efektif dan transparan.",
                "2. Mendorong pengembangan potensi non-akademik mahasiswa/i Program Studi Sistem Informasi melalui fasilitas minat dan bakat serta kegiatan kreatif yang berorientasi pada peningkatan daya inovatif.",
                "3. Meningkatkan kedekatan dan keterhubungan himpunan dengan mahasiswa/i Sistem Informasi melalui penguatan peran advokasi serta kajian isu kampus guna memperjuangkan kebutuhan dan aspirasi mahasiswa.",
                "4.  Menyediakan wadah pengembangan diri bagi mahasiswa/ melalui penyelenggaraan kegiatan akademik serta menjalin kerja sama dengan Program Studi Sistem Informasi dalam rangka mendukung peningkatan kualitas akademik mahasiswa.",
            ].join("\n"),
            departemenInti: {
                id: 1,
                nama_departemen: "Inti",
                logo_departemen: `${advaya_dir}/logo/logoInti.webp`,
                anggota: [
                    { id: 1, nama_anggota: "M. Ghaffari", jabatan: "Ketua Himpunan", foto_anggota: `${advaya_dir}/inti/orang/Muhammad Ghaffari (Kahim) 1.webp` },
                    { id: 2, nama_anggota: "Anita Rahma", jabatan: "Wakil Ketua Himpunan", foto_anggota: `${advaya_dir}/inti/orang/Anita Deni Rahmawati (Wakahim) 1.webp` },
                    { id: 3, nama_anggota: "Ikke Surya N.", jabatan: "Sekretaris I", foto_anggota: `${advaya_dir}/inti/orang/Ikke Surya Ningsih (Sekretaris I) 1.webp` },
                    { id: 4, nama_anggota: "Robihul Ihsan L.", jabatan: "Sekretaris II", foto_anggota: `${advaya_dir}/inti/orang/Robihul Ihsan Lavano (Sekretaris II) 1.webp` },
                    { id: 5, nama_anggota: "Aleyda Azkia F.", jabatan: "Bendahara I", foto_anggota: `${advaya_dir}/inti/orang/Aleyda Azkia Firani Masyithah (Bendahara I) 1.webp` },
                    { id: 6, nama_anggota: "Anindya Z. A.", jabatan: "Bendahara II", foto_anggota: `${advaya_dir}/inti/orang/Anindya Zahir Adianputri (Bendahara II) 1.webp` },
                ],
            },
        },
        departemen: [
            { id_departemen: 2, nama_departemen: "Advokasi Kemahasiswaan", logo_departemen: `${advaya_dir}/logo/logoAdvokesma.webp` },
            { id_departemen: 3, nama_departemen: "Akademi & Keprofesian", logo_departemen: `${advaya_dir}/logo/logoAkpro.webp` },
            { id_departemen: 4, nama_departemen: "Ekonomi Kreatif", logo_departemen: `${advaya_dir}/logo/logoEkraf.webp` },
            { id_departemen: 5, nama_departemen: "Hubungan Masyarakat", logo_departemen: `${advaya_dir}/logo/logoHumas.webp` },
            { id_departemen: 6, nama_departemen: "Internal", logo_departemen: `${advaya_dir}/logo/logoInternal.webp` },
            { id_departemen: 7, nama_departemen: "Media & Komunikasi", logo_departemen: `${advaya_dir}/logo/logoMedkominfo.webp` },
            { id_departemen: 8, nama_departemen: "Minat & Bakat", logo_departemen: `${advaya_dir}/logo/logoMikat.webp` },
            { id_departemen: 9, nama_departemen: "PSDM", logo_departemen: `${advaya_dir}/logo/logoPsdm.webp` },
            { id_departemen: 10, nama_departemen: "Sosial Masyarakat", logo_departemen: `${advaya_dir}/logo/logoSosmas.webp` },
        ],
        kabinetList: kabinet_list,
    },
}