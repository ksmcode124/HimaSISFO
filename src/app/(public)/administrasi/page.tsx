import { StepCard } from "@/features/administrasi/components/stepCard";
import RepeatingBackground from "@/features/administrasi/components/repeatingBackground";
import { GapGelombang } from "@/features/administrasi/components/gapGelombang";
import HeroSection from "@/features/administrasi/sections/heroSection";

export default function AdministrasiPage() {
  return (
  
    <section className="relative overflow-hidden flex min-h-[100svh] flex-col items-center justify-center">
      <RepeatingBackground className="max-w-full relative">
      {/* <StepCard/> */}
      
       <HeroSection />
      {/* <GapGelombang className="w-full h-auto absolute -z-10" /> */}
      <GapGelombang className="z-20 absolute mt-[-75px] lg:mt-[-280px]"/>
      </RepeatingBackground>
    </section>
    
  );
}