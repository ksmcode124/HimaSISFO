export type statusKegiatan = 'sebelum' | 'terkini' | 'mendatang';
export type kategoriKegiatan = 'Kegiatan HIMASISFO' | 'Info Lomba' | 'Info Beasiswa';

export interface kegiatanItem {
    id: number;
    headline: string;
    description: string;
    image: string;
    date: string;
    status: statusKegiatan;
    kategori: kategoriKegiatan;
}

export const kategoriColor: Record<kategoriKegiatan, string> = {
  'Kegiatan HIMASISFO': '#0A2593', 
  'Info Lomba': '#FF0000',        
  'Info Beasiswa': '#006400',      
};

export const mockKegiatan: kegiatanItem[] = [
  {
    id: 1,
    headline: 'Headline',
    description: 'Penjelasan tentang teknologi AI',
    image: '/assets/kegiatan/demo.webp',
    date: '2026/12/25', 
    status: 'sebelum',
    kategori: 'Kegiatan HIMASISFO',
  },
  {
    id: 2,
    headline: 'Rapat Evaluasi Semester',
    description: 'Penjelasan tentang evaluasi semester',
    image: '/assets/kegiatan/demo.webp',
    date: '2026/12/7', 
    status: 'sebelum',
    kategori: 'Kegiatan HIMASISFO',
  },
  {
    id: 3,
    headline: 'Donor Darah Kampus',
    description: 'Kegiatan donor darah di kampus',
    image: '/assets/kegiatan/demo.webp',
    date: '2026/12/28', 
    status: 'sebelum',
    kategori: 'Kegiatan HIMASISFO',
  },
  {
    id: 4,
    headline: 'Workshop React & TypeScript',
    description: 'Penjelasan tentang React dan TypeScript',
    image: '/assets/kegiatan/demo.webp',
    date: '2026/12/29', 
    status: 'terkini',
    kategori: 'Kegiatan HIMASISFO',
  },
  {
    id: 5,
    headline: 'Pelatihan Public Speaking & Kompetisi',
    description: 'Penjelasan tentang public speaking dan persiapan lomba',
    image: '/assets/kegiatan/demo.webp',
    date: '2026/12/31', 
    status: 'terkini',
    kategori: 'Info Lomba',
  },
  {
    id: 6,
    headline: 'Webinar Persiapan Karier & Hackathon',
    description: 'Penjelasan tentang persiapan karier dan info lomba',
    image: '/assets/kegiatan/demo.webp',
    date: '2027/01/02', 
    status: 'terkini',
    kategori: 'Info Lomba',
  },
  {
    id: 7,
    headline: 'Orientasi Mahasiswa Baru',
    description: 'Penjelasan tentang orientasi mahasiswa baru',
    image: '/assets/kegiatan/demo.webp',
    date: '2027/01/04', 
    status: 'mendatang',
    kategori: 'Kegiatan HIMASISFO',
  },
  {
    id: 8,
    headline: 'Expo Inovasi & Riset',
    description: 'Penjelasan tentang expo inovasi dan kompetisi riset',
    image: '/assets/kegiatan/demo.webp',
    date: '2027/01/06', 
    status: 'mendatang',
    kategori: 'Info Lomba',
  },
  {
    id: 9,
    headline: 'Pameran Karya Seni & Beasiswa',
    description: 'Penjelasan tentang pameran karya seni dan info beasiswa',
    image: '/assets/kegiatan/demo.webp',
    date: '2027/01/08', 
    status: 'mendatang',
    kategori: 'Info Beasiswa',
  },
];