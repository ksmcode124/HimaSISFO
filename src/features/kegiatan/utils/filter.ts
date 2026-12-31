import { statusKegiatan } from '../data/mockKegiatan';

export function getStatusKegiatan(dateString: string): statusKegiatan | null {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const eventDate = new Date(dateString);
  eventDate.setHours(0, 0, 0, 0);

  const diffDays = Math.round(
    (eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays >= -5 && diffDays < 0) return 'sebelum';
  if (diffDays >= 0 && diffDays <= 5) return 'terkini';
  if (diffDays > 5 && diffDays <= 10) return 'mendatang';
  return null;
}

export function formatTanggal(dateString: string): string {
  const [year, month, day] = dateString.split('-');
  return `${day}/${month}/${year}`;
}