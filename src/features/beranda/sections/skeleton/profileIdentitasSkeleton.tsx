import { Skeleton } from "@/components/ui/skeleton";
import SkeletonLines from "./skeletonLines";

export default function ProfileIdentitasSkeleton() {
  return (
    <section className="mx-auto w-full max-w-[1055px] px-4 md:pt-[68px]">
      <Skeleton className="mx-auto mb-8 h-9 w-60 md:mb-14 md:h-12 md:w-80" />

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-[1fr_auto_1fr] md:gap-x-0 md:gap-y-0">
        <Skeleton className="col-span-2 mx-auto size-40 rounded-full md:col-start-2 md:row-start-2 md:size-[300px] md:px-10" />

        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`flex flex-col gap-3 md:max-w-[316px] ${
              i === 0
                ? "md:col-start-1 md:row-start-1"
                : i === 1
                  ? "md:col-start-1 md:row-start-3 md:pl-[30px]"
                  : i === 2
                    ? "md:col-start-3 md:row-start-1 md:justify-self-end"
                    : "md:col-start-3 md:row-start-3 md:justify-self-end md:pr-10"
            }`}
          >
            <div className="flex items-center gap-3 md:gap-8">
              <Skeleton className="h-12 w-14 md:h-[60px] md:w-[70px]" />
              <Skeleton className="h-5 w-36" />
            </div>
            <SkeletonLines lines={3} />
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-9 md:mt-[74px] md:gap-[92px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="mx-auto flex w-full max-w-[269px] flex-col gap-4 md:mx-0 md:max-w-[350px]">
            <Skeleton className="h-9 w-24" />
            <SkeletonLines lines={4} />
          </div>
          <Skeleton className="hidden h-[548px] w-full max-w-[501px] justify-self-end rounded-[52px] md:block" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0">
          <Skeleton className="h-[444px] w-full max-w-[482px] rounded-[26px] md:ml-5 md:block md:self-center" />
          <div className="mx-auto flex w-full max-w-[269px] flex-col gap-4 md:mx-0 md:min-h-[444px] md:max-w-[400px] md:justify-self-end">
            <Skeleton className="h-9 w-24" />
            <SkeletonLines lines={5} />
          </div>
        </div>
      </div>

      <div className="mt-8 h-0 border-t border-[#6E6B6B] md:mt-12 xl:mt-[72px] xl:w-[894px]" />
    </section>
  );
}
