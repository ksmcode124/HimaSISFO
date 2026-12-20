import RepeatingBackground from "@/features/administrasi/components/repeatingBackground";
import { GapGelombang } from "@/features/administrasi/components/gapGelombang";
import SanggahUkt from "@/features/administrasi/sections/sanggahUkt";
import DaftarSeminar from "@/features/administrasi/sections/daftarSeminar";

export default function AdministrasiPage() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col overflow-hidden">
      <RepeatingBackground>
        <SanggahUkt />

        <GapGelombang className="h-auto w-full" />

        <DaftarSeminar />
      </RepeatingBackground>
    </section>
  );
}