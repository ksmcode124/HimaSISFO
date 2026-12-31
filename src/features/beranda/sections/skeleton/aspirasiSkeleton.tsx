import { Skeleton } from "@/components/ui/skeleton";
import SkeletonLines from "./skeletonLines";

export default function AspirasiSkeleton() {
  return (
    <section className="relative overflow-hidden px-[49px] pb-12 sm:pb-8 md:pb-20 lg:pb-16">
      <div className="relative mx-auto w-full max-w-[1006px]">
        <Skeleton className="mx-auto mb-9 h-[35px] w-64 md:h-[60px] md:w-96" />

        <div className="mx-auto grid min-h-[1037.5px] w-full grid-cols-1 grid-rows-[auto_auto] gap-2 overflow-hidden rounded-[28px] bg-white shadow-[0_8px_25px_rgba(0,0,0,0.12)] md:h-[572.1875px] md:min-h-0 md:max-w-[982px] md:grid-cols-[42%_1fr] md:grid-rows-1 md:gap-3">
          <div className="flex min-h-[487.6px] w-full shrink-0 flex-col rounded-[20px] bg-[#DCE8F6] p-6 md:min-h-0 md:px-7 md:py-7">
            <Skeleton className="h-5 w-28 rounded-full" />
            <Skeleton className="mt-4 h-14 w-48" />
            <SkeletonLines lines={2} className="mt-3 max-w-[280px]" />
            <div className="mt-6 flex flex-col gap-4 md:mt-7 md:gap-5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-start gap-3">
                  <Skeleton className="size-8 shrink-0 rounded-full" />
                  <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-4 w-32" />
                    <SkeletonLines lines={2} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-5 px-5 py-6 md:px-7 md:py-7">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="min-h-[180px] w-full flex-1 rounded-lg md:min-h-[150px]" />
            </div>
            <Skeleton className="h-[52px] w-full rounded-xl md:w-44" />
          </div>
        </div>

        <div className="mx-auto mt-8 h-0 w-[280px] border-t border-[#6E6B6B] md:mt-10 md:w-[400px] lg:w-[500px]" />
      </div>
    </section>
  );
}
