import { Skeleton } from "@/components/ui/skeleton";

export default function KabinetSkeleton() {
  return (
    <section className="mt-6 flex min-h-[326px] w-full flex-col items-center justify-center gap-2 md:mt-10 md:h-[522px] md:gap-6 lg:mt-14 lg:mb-15 lg:min-h-[718px] lg:gap-8">
      <Skeleton className="h-[35px] w-40 md:h-[50px] md:w-64 lg:h-[60px] lg:w-72" />

      <div className="relative flex w-[342px] items-center justify-center md:w-[500px] lg:w-[1031px]">
        <Skeleton className="h-[199px] w-full rounded-[20px] md:h-[300px] md:rounded-[40px] lg:h-[549px] lg:rounded-[50px]" />
        <Skeleton className="absolute -right-2 -bottom-6 z-10 size-[72px] rounded-full md:-right-3 md:-bottom-9 md:size-[110px] lg:-right-4 lg:-bottom-[50px] lg:size-[220px]" />
        <Skeleton className="absolute top-1/2 -left-3 size-[25px] -translate-y-1/2 rounded-md md:-left-5 md:size-[34px] lg:-left-6 lg:size-[41px] lg:rounded-[12px]" />
        <Skeleton className="absolute top-1/2 -right-3 size-[25px] -translate-y-1/2 rounded-md md:-right-5 md:size-[34px] lg:-right-6 lg:size-[41px] lg:rounded-[12px]" />
      </div>

      <div className="flex h-[60px] w-[264px] items-center justify-center md:h-[50px] md:w-[367px] lg:h-[45px] lg:w-[657px]">
        <Skeleton className="h-7 w-full" />
      </div>
    </section>
  );
}
