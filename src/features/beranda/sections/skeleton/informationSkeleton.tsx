import { Skeleton } from "@/components/ui/skeleton";
import SkeletonLines from "./skeletonLines";

function InfoCardSkeleton() {
  return (
    <div className="rounded-2xl bg-linear-to-tl from-[#000000] via-[#23445B] to-[#060400] p-4 shadow-lg">
      <Skeleton className="aspect-3/2 w-full rounded-xl" />
      <div className="mt-4 flex gap-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-20" />
      </div>
      <div className="mt-4 flex min-h-20 items-end md:min-h-14">
        <Skeleton className="h-8 w-3/4" />
      </div>
      <SkeletonLines lines={2} className="mt-3" />
    </div>
  );
}

export default function InformationSkeleton() {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden py-10 md:min-h-screen">
      <Skeleton className="h-9 w-64 md:h-10 md:w-96" />

      <div className="relative mx-12 h-100 w-full lg:hidden">
        <div className="absolute top-1/2 left-1/2 w-50 -translate-x-1/2 -translate-y-1/2 sm:w-75">
          <InfoCardSkeleton />
        </div>
      </div>

      <div className="mt-8 hidden w-full grid-cols-3 gap-6 px-12 lg:grid">
        {[0, 1, 2].map((i) => (
          <InfoCardSkeleton key={i} />
        ))}
      </div>

      <Skeleton className="mt-8 h-14 w-36 rounded-full" />
    </section>
  );
}
