import DokumentasiSkeleton from "../sections/skeleton/dokumentasiSkeleton";
import HeroSkeleton from "../sections/skeleton/heroSkeleton";
import JerseySkeleton from "../sections/skeleton/jerseySkeleton";
import JoinCTASkeleton from "../sections/skeleton/joinCTASkeleton";
import PencapaianSkeleton from "../sections/skeleton/pencapaianSkeleton";

export default function KomunitasPageSkeleton() {
    return (
        <div aria-busy="true" aria-label="Memuat halaman komunitas">
            <HeroSkeleton />
            <PencapaianSkeleton />
            <JerseySkeleton />
            <DokumentasiSkeleton />
            <JoinCTASkeleton />
        </div>
    );
}
