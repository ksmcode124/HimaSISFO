import { Skeleton } from "@/components/ui/skeleton";

export default function HeroKabinetSkeleton() {
  return (
    <section className="@container relative w-full overflow-hidden [--u:1px] lg:[--u:calc(100cqw/1280)]">
      <div className="relative h-[506px] w-full lg:h-[calc(842*var(--u))]">
        <Skeleton className="absolute inset-0 rounded-none" />

        <div className="relative flex h-full w-full flex-col items-center px-6 pt-[110px] text-center lg:items-start lg:px-[calc(80*var(--u))] lg:pt-[calc(220*var(--u))] lg:text-left">
          <div className="flex w-full max-w-[297px] flex-col items-center gap-2 lg:max-w-[calc(437*var(--u))] lg:items-start lg:gap-0">
            <Skeleton className="h-[100px] w-full lg:h-[calc(168*var(--u))]" />
            <Skeleton className="h-4 w-40 lg:mt-2 lg:h-[calc(22*var(--u))] lg:w-[calc(280*var(--u))]" />
            <Skeleton className="mt-2 h-[35px] w-32 rounded-lg lg:mt-[calc(16*var(--u))] lg:h-[calc(35*var(--u))] lg:w-[calc(150*var(--u))] lg:rounded-[calc(8*var(--u))]" />
          </div>
        </div>
      </div>
    </section>
  );
}
