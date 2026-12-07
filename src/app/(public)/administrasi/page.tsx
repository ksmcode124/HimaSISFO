import { StepCard } from "@/features/administrasi/components/stepCard";
import RepeatingBackground from "@/features/administrasi/components/repeatingBackground";
import { GapGelombang } from "@/features/administrasi/components/gapGelombang";

export default function AdministrasiPage() {
  return (
  
    <section className="flex min-h-[100svh] flex-col items-center justify-center">
      <RepeatingBackground className="max-w-full">
      {/* <StepCard/> */}
      <GapGelombang className="w-full h-auto" />
      <></>
    
      </RepeatingBackground>
    </section>
    
  );
}