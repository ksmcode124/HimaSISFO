import { Skeleton } from "@/components/ui/skeleton";
import SkeletonLines from "./skeletonLines";

export default function EkosistemSkeleton() {
  return (
    <section className="flex w-full flex-col items-center pt-4 sm:pt-6 md:pt-10">
      <Skeleton className="mb-5 h-9 w-56 md:mb-8 md:h-12 md:w-80" />

      <div className="relative mx-auto mt-0 h-[264px] w-[334px] md:h-[574px] md:w-[980px]">
        <Skeleton className="absolute inset-x-0 top-[20.12px] bottom-0 rounded-[30px] md:top-[43px]" />
        <div className="absolute inset-x-0 top-0 z-20 flex justify-center gap-[22px] md:gap-[117px]">
          <Skeleton className="h-[34px] w-[122px] rounded-t-[12px] md:h-[100px] md:w-[360px] md:rounded-t-[30px]" />
          <Skeleton className="h-[34px] w-[122px] rounded-t-[12px] md:h-[100px] md:w-[360px] md:rounded-t-[30px]" />
        </div>

        <div className="relative z-10 flex h-full flex-row items-center gap-3 px-4 pt-8 md:gap-12 md:p-14 md:pt-[64px]">
          <Skeleton className="h-[86px] w-[76px] shrink-0 md:h-[230px] md:w-[230px]" />
          <div className="flex w-full flex-col items-start gap-3 md:gap-6">
            <SkeletonLines lines={4} />
            <Skeleton className="h-[43px] w-[130px] rounded-[12px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
