import { Skeleton } from "@/components/ui/skeleton";
import SkeletonLines from "./skeletonLines";

export default function HimpunanSkeleton() {
  return (
    <section className="relative px-[49px] pt-12 md:px-8 md:pt-20 lg:px-16">
      <div className="mx-auto grid w-full max-w-md grid-cols-1 md:max-w-3xl md:grid-cols-2 xl:max-w-[956px] xl:grid-cols-3">
        <div className="col-span-full mb-[10px] flex flex-col items-center md:mb-8 xl:mb-10">
          <div className="mb-8 hidden h-0 w-[calc(100%-1.5rem)] border-t border-[#6E6B6B] md:mb-12 md:block xl:mb-24 xl:w-[894px]" />
          <Skeleton className="h-[35px] w-48 md:h-[60px] md:w-72" />
        </div>

        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="grid grid-cols-[73px_1fr] items-center gap-x-4 gap-y-3 border-b border-gray-300 px-3 pt-3 pb-2 md:border-b-0 md:py-5 xl:min-h-[140px] xl:border-x-[1px] xl:last:border-r-0"
          >
            <Skeleton className="h-[70px] w-[73px] rounded-xl" />
            <Skeleton className="h-[30px] w-32" />
            <SkeletonLines
              lines={2}
              className="col-span-2 min-h-[72px] md:min-h-0 xl:min-h-[72px]"
            />
          </div>
        ))}

        <div className="col-span-full mt-8 hidden h-0 border-t border-[#6E6B6B] md:mt-12 md:block xl:mt-[72px] xl:w-[894px]" />
      </div>
    </section>
  );
}
