import RepeatingBackground from "@/features/administrasi/components/repeatingBackground";
import { GapGelombang } from "@/features/administrasi/components/gapGelombang";
import { YudisiumSection } from "@/features/administrasi/sections/yudisium";

export default function AdministrasiPage() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center">
      <RepeatingBackground className="max-w-full">
        <GapGelombang className="h-auto w-full" />
        <YudisiumSection />
        <GapGelombang className="h-auto w-full" />
      </RepeatingBackground>
    </section>
  );
}