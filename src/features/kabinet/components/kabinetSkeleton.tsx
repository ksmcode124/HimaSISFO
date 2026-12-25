import HeroKabinetSkeleton from "@/features/kabinet/sections/kabinet/skeleton/heroKabinetSkeleton";
import ProfileKabinetSkeleton from "@/features/kabinet/sections/kabinet/skeleton/profileKabinetSkeleton";
import TentangKabinetSkeleton from "@/features/kabinet/sections/kabinet/skeleton/tentangKabinetSkeleton";
import IntiHimpunanSkeleton from "@/features/kabinet/sections/kabinet/skeleton/intiHimpunanSkeleton";
import DepartemenListSkeleton from "@/features/kabinet/sections/kabinet/skeleton/departemenListSkeleton";

export default function KabinetPageSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Memuat halaman kabinet">
      <HeroKabinetSkeleton />
      <ProfileKabinetSkeleton />
      <TentangKabinetSkeleton />
      <IntiHimpunanSkeleton />
      <DepartemenListSkeleton />
    </div>
  );
}
