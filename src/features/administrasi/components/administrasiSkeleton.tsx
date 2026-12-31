import { Skeleton } from "@/components/ui/skeleton";
import RepeatingBackground from "@/features/administrasi/components/repeatingBackground";
import { GapGelombang } from "@/features/administrasi/components/gapGelombang";

function AdministrasiHeroSkeleton() {
  return (
    <section className="relative flex h-[375px] w-full flex-col items-center overflow-hidden sm:h-[400px] md:h-[500px] lg:h-[738px] xl:h-[750px] 2xl:h-[820px]">
      <div className="relative z-10 mt-[100px] flex flex-col items-center gap-4 text-center lg:mt-[182px] lg:gap-[60px]">
        <div className="flex h-[136px] flex-col items-center gap-2 lg:h-[315px] lg:gap-4">
          <Skeleton className="h-7 w-64 md:h-12 md:w-[480px] lg:h-[70px] lg:w-[640px]" />
          <Skeleton className="h-6 w-8 md:h-12 lg:h-[70px]" />
          <Skeleton className="h-7 w-56 md:h-12 md:w-[400px] lg:h-[70px] lg:w-[540px]" />
        </div>
        <div className="flex w-[300px] flex-col items-center gap-2 lg:w-[919px]">
          <Skeleton className="h-4 w-full lg:h-6" />
          <Skeleton className="h-4 w-5/6 lg:h-6" />
        </div>
      </div>
    </section>
  );
}

function FlowSectionSkeleton({
  titleWidth = "w-64 md:w-96 lg:w-[600px]",
  steps = 4,
  requirements = false,
}: {
  titleWidth?: string;
  steps?: number;
  requirements?: boolean;
}) {
  return (
    <section className="relative z-10 w-full px-4 pt-4 pb-10 sm:px-8 sm:pb-14 lg:px-12 lg:pb-20">
      <div className="mx-auto flex w-full max-w-[1147px] flex-col items-center text-center">
        <Skeleton className={`h-9 md:h-12 lg:h-[80px] ${titleWidth}`} />
        <div className="mt-4 flex w-full max-w-[1079px] flex-col items-center gap-2 lg:mt-6">
          <Skeleton className="h-4 w-full md:h-5" />
          <Skeleton className="h-4 w-4/5 md:h-5" />
        </div>

        {requirements && (
          <div className="mt-5 grid w-full max-w-[1024px] grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-8 lg:mt-[78px] lg:gap-x-14 lg:gap-y-6">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex items-start gap-2">
                <Skeleton className="h-4 w-6 shrink-0" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mx-auto mt-8 grid w-full max-w-[720px] grid-cols-2 justify-items-center gap-4 sm:gap-8 lg:mt-14 lg:max-w-[1147px] lg:grid-cols-4 lg:gap-x-10 lg:gap-y-[47px]">
        {Array.from({ length: steps }, (_, i) => (
          <Skeleton
            key={i}
            className={`h-[100px] w-full max-w-[473px] rounded-xl sm:h-[130px] lg:h-[171px] ${i === steps - 1 && steps % 2 === 1 ? "col-span-2" : ""}`}
          />
        ))}
      </div>
    </section>
  );
}

function BlankoSkeleton() {
  return (
    <section className="relative mt-20 h-[165px] w-full overflow-hidden sm:h-[300px] md:h-[420px] lg:mt-40 lg:h-[560px] xl:mt-50 xl:h-[600px] 2xl:h-[700px]">
      <div className="absolute inset-0 bg-[#F4DFD4]" />
      <div className="relative z-20 flex h-full w-full flex-row items-center">
        <div className="flex h-full w-[45%] items-center justify-center">
          <Skeleton className="h-[42%] w-[45%] rounded-2xl sm:h-[55%] md:h-[60%]" />
        </div>
        <div className="flex h-full w-[55%] flex-col items-center justify-center gap-2 px-2 sm:gap-4 sm:px-6 md:gap-5 md:px-10">
          <Skeleton className="h-6 w-24 sm:h-9 sm:w-36 md:h-12 md:w-48 lg:h-14" />
          <Skeleton className="h-3 w-32 sm:h-5 sm:w-64 md:h-6 md:w-80" />
          <Skeleton className="mt-1 h-7 w-28 rounded-full sm:h-10 sm:w-36 md:h-12 md:w-44" />
        </div>
      </div>
    </section>
  );
}

export default function AdministrasiPageSkeleton() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden">
      <RepeatingBackground className="relative max-w-full">
        <div
          role="status"
          aria-busy="true"
          aria-label="Memuat halaman administrasi"
        >
          <AdministrasiHeroSkeleton />
          <GapGelombang className="absolute z-20 mt-[-78px] md:mt-[-200px] lg:mt-[-210px] xl:mt-[-330px]" />

          <FlowSectionSkeleton
            titleWidth="w-[350px] sm:w-[650px] lg:w-[938px]"
            steps={5}
          />
          <GapGelombang className="h-auto w-full" />

          <FlowSectionSkeleton
            titleWidth="w-56 sm:w-80 lg:w-[420px]"
            steps={4}
          />
          <GapGelombang className="h-auto w-full" />

          <FlowSectionSkeleton
            titleWidth="w-64 sm:w-80 lg:w-[500px]"
            steps={5}
            requirements
          />
          <GapGelombang className="h-auto w-full" />

          <FlowSectionSkeleton
            titleWidth="w-64 sm:w-80 lg:w-[500px]"
            steps={5}
          />
          <GapGelombang className="h-auto w-full" />

          <FlowSectionSkeleton
            titleWidth="w-64 sm:w-80 lg:w-[500px]"
            steps={4}
          />
          <GapGelombang className="h-auto w-full" />

          <FlowSectionSkeleton
            titleWidth="w-64 sm:w-80 lg:w-[500px]"
            steps={4}
          />

          <BlankoSkeleton />
        </div>
      </RepeatingBackground>
    </section>
  );
}
