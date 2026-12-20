import SanggahUkt from "@/features/administrasi/sections/sanggahUkt";
import DaftarSeminar from "@/features/administrasi/sections/daftarSeminar";
import RepeatingBackground from "@/features/administrasi/components/repeatingBackground";

export default function AdministrasiPage() {
  return (
    <section className="flex min-h-[100svh] w-full flex-col">
      <RepeatingBackground>
        <SanggahUkt />
        <DaftarSeminar />
      </RepeatingBackground>
    </section>
  );
}
