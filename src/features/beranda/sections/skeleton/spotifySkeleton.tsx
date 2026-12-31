import { Skeleton } from "@/components/ui/skeleton";
import SkeletonLines from "./skeletonLines";

export default function SpotifySkeleton() {
  return (
    <section className="pr-[31px] pb-[64px] sm:pr-8 md:pb-20 lg:pr-[74px] lg:pb-[109px]">
      <div className="relative w-full max-w-[1516px]">
        <Skeleton
          aria-hidden
          className="absolute top-[100px] -right-[13px] -bottom-[30px] left-0 rounded-l-none rounded-tr-2xl rounded-br-[96px] md:top-4 md:-right-4 md:-bottom-4 lg:top-[79px] lg:-right-[26px] lg:-bottom-[24px]"
        />

        <div className="relative flex flex-col gap-0 overflow-hidden rounded-l-none rounded-tr-2xl rounded-br-[96px] bg-[#1DB954]/80 pt-[6.2%] pr-[12.4%] pb-[9%] pl-[7%] [--cover:min(calc((100vw_-_31px)*0.5),240px)] md:flex-row md:items-center md:gap-10 md:p-8 md:[--cover:220px] lg:h-[462px] lg:px-12 lg:py-10 lg:[--cover:309px]">
          <Skeleton className="h-[27px] w-[89px] md:absolute md:top-6 md:right-8" />

          <div className="mt-[17px] mb-[10px] flex shrink-0 justify-center md:my-0 md:justify-start md:py-[13.5px]">
            <div className="relative mr-[calc(var(--cover)*0.346)] size-[var(--cover)] md:mr-[calc(var(--cover)*0.485)]">
              <Skeleton className="absolute top-[6%] left-[46%] size-[89%] rounded-full md:top-[1.5%] md:left-[51.5%] md:size-[97%]" />
              <Skeleton className="relative z-10 size-full rounded-xl" />
              <Skeleton className="absolute top-1/2 left-0 z-20 size-[calc(var(--cover)*0.285)] -translate-x-1/2 -translate-y-1/2 rounded-full md:size-10" />
              <Skeleton className="absolute top-1/2 right-0 z-20 size-[calc(var(--cover)*0.285)] translate-x-1/2 -translate-y-1/2 rounded-full md:size-10" />
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-3 md:gap-3 md:pr-24 lg:pr-[160px]">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-8 w-full max-w-md" />
            <SkeletonLines lines={3} />
            <div className="flex items-center gap-3">
              <Skeleton className="h-11 w-32 rounded-xl" />
              <Skeleton className="size-[calc(var(--cover)*0.39)] shrink-0 rounded-full md:absolute md:right-10 md:bottom-8 md:size-20 lg:right-[69.88px] lg:bottom-[48.12px] lg:size-[120.75px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
