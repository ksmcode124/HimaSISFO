import RepeatingBackground from "@/features/administrasi/components/repeatingBackground";
import { GapGelombang } from "@/features/administrasi/components/gapGelombang";
import { YudisiumSection } from "@/features/administrasi/sections/yudisium";
import { KerjaPraktikSection } from "@/features/administrasi/sections/kerjapraktik";
import HeroSection from "@/features/administrasi/sections/heroSection";
import Blanko from "@/features/administrasi/sections/blanko";
import SuratKeteranganAktif from "@/features/administrasi/sections/suratKeteranganAktifKuliah";
import DaftarSidangTugasAkhir from "@/features/administrasi/sections/sidangTugasAkhir";
import SanggahUkt from "@/features/administrasi/sections/sanggahUkt";
import DaftarSeminar from "@/features/administrasi/sections/daftarSeminar";


export default function AdministrasiPage() {
  return (
  
    <section className="relative overflow-hidden flex min-h-[100svh] flex-col items-center justify-center">
      <RepeatingBackground className="max-w-full relative">
      <HeroSection />
      <GapGelombang className="z-20 absolute mt-[-78px] md:mt-[-200px] lg:mt-[-210px] xl:mt-[-330px]"/>
      <SuratKeteranganAktif />
      <GapGelombang className="h-auto w-full" />
      <SanggahUkt />
      <GapGelombang className="h-auto w-full" />
      <YudisiumSection />
      <GapGelombang className="h-auto w-full" />
      <KerjaPraktikSection />
      <GapGelombang className="h-auto w-full" />
      <DaftarSeminar />
      <GapGelombang className="h-auto w-full" />
      <DaftarSidangTugasAkhir/>

      <Blanko />
      </RepeatingBackground>
    </section>
  );
}