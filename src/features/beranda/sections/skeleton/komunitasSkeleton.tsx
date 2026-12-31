import { Skeleton } from "@/components/ui/skeleton";
import SkeletonLines from "./skeletonLines";

export default function KomunitasSkeleton() {
  return (
    <section className="relative overflow-hidden px-[49px] py-12 sm:px-8 md:py-20 lg:px-16">
      <div className="relative mx-auto w-full max-w-md md:max-w-3xl lg:max-w-[782px]">
        <Skeleton className="mx-auto mb-9 h-[35px] w-48 md:h-[60px] md:w-72" />

        <div className="relative grid auto-rows-[243px] grid-cols-1 gap-4 md:grid-cols-2 md:gap-3">
          {[0, 1, 2, 3].map((i) => {
            const photoKanan = i % 2 === 1;
            return (
              <div
                key={i}
                className={`bg-white-light flex h-full w-full overflow-hidden rounded-xl shadow-sm ${photoKanan ? "flex-row-reverse" : "flex-row"}`}
              >
                <div className="relative h-full w-[165px] shrink-0 md:w-[170px] lg:w-[190px]">
                  <Skeleton
                    className={`border-secondary-blue-normal absolute top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full border-[4px] ${photoKanan ? "left-0" : "right-0"}`}
                  />
                </div>
                <div
                  className={`flex min-w-0 flex-1 flex-col items-start justify-center p-3 md:py-2 ${photoKanan ? "md:pr-4 md:pl-6" : "md:pr-6 md:pl-4"}`}
                >
                  <Skeleton className="size-8 shrink-0" />
                  <Skeleton className="mt-1 h-[30px] w-24" />
                  <SkeletonLines lines={3} className="mt-2" />
                  <Skeleton className="mt-4 h-9 w-32 rounded-full" />
                </div>
              </div>
            );
          })}

          <Skeleton className="absolute top-1/2 left-1/2 hidden size-[53.25px] -translate-x-1/2 -translate-y-1/2 rounded-full md:flex" />
        </div>

        <div className="mx-auto mt-15 h-0 w-[280px] border-t border-[#6E6B6B] md:mt-18 md:w-[400px] lg:mt-25 lg:w-[500px]" />
      </div>
    </section>
  );
}
