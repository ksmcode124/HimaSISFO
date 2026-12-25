import { ShellLayer } from "@/components/layout/shellLayer";
import BackgroundWave from "@/components/layout/backgroundWave";
import HeroSkeleton from "@/features/beranda/sections/skeleton/heroSkeleton";
import HimpunanSkeleton from "@/features/beranda/sections/skeleton/himpunanSkeleton";
import InformationSkeleton from "@/features/beranda/sections/skeleton/informationSkeleton";
import KabinetSkeleton from "@/features/beranda/sections/skeleton/kabinetSkeleton";
import EkosistemSkeleton from "@/features/beranda/sections/skeleton/ekosistemSkeleton";
import KomunitasSkeleton from "@/features/beranda/sections/skeleton/komunitasSkeleton";
import AspirasiSkeleton from "@/features/beranda/sections/skeleton/aspirasiSkeleton";
import SpotifySkeleton from "@/features/beranda/sections/skeleton/spotifySkeleton";
import ProfileIdentitasSkeleton from "@/features/beranda/sections/skeleton/profileIdentitasSkeleton";

export default function BerandaPageSkeleton() {
  return (
    <ShellLayer>
      <div role="status" aria-busy="true" aria-label="Memuat halaman beranda">
        <HeroSkeleton />
        <HimpunanSkeleton />
        <InformationSkeleton />
        <BackgroundWave>
          <ProfileIdentitasSkeleton />
          <KabinetSkeleton />
          <EkosistemSkeleton />
          <KomunitasSkeleton />
          <AspirasiSkeleton />
          <SpotifySkeleton />
        </BackgroundWave>
      </div>
    </ShellLayer>
  );
}
