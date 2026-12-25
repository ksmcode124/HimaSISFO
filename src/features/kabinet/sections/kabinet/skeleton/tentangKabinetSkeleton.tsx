import { Skeleton } from "@/components/ui/skeleton";

function TextLines({
  lines = 5,
  className = "",
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton
          key={i}
          className={`h-3.5 ${i === lines - 1 ? "w-3/4" : "w-full"}`}
        />
      ))}
    </div>
  );
}

export default function TentangKabinetSkeleton() {
  return (
    <section className="@container relative w-full overflow-x-clip [--u:1px] lg:[--u:calc(100cqw/1280)]">
      {/* Tentang Kabinet */}
      <div className="relative z-10 flex flex-col items-center px-6 pt-10 pb-8 lg:px-0 lg:pt-[calc(18*var(--u))] lg:pb-[calc(28*var(--u))]">
        <Skeleton className="h-[82px] w-full max-w-[390px] lg:h-[calc(162*var(--u))] lg:w-[calc(700*var(--u))]" />
        <div className="mt-6 flex w-full flex-col items-center gap-4 lg:mt-[calc(24*var(--u))] lg:w-[calc(1121*var(--u))] lg:flex-row lg:items-stretch lg:justify-between">
          <TextLines className="w-[271px] max-w-full lg:w-[calc(440*var(--u))]" />
          <TextLines className="w-[271px] max-w-full lg:w-[calc(440*var(--u))]" />
        </div>
      </div>

      {/* Visi & Misi */}
      <div className="relative z-10 px-6 pt-4 pb-8 lg:h-[calc(1255*var(--u))] lg:px-0 lg:pt-0 lg:pb-0">
        <div className="relative flex flex-col items-center lg:absolute lg:top-[calc(63*var(--u))] lg:left-[calc(79*var(--u))] lg:items-start">
          <Skeleton className="h-[69px] w-[146px] lg:h-[calc(140*var(--u))] lg:w-[calc(300*var(--u))]" />
          <TextLines
            lines={3}
            className="mt-3 w-[286px] max-w-full lg:mt-[calc(24*var(--u))] lg:ml-[calc(14*var(--u))] lg:w-[calc(856*var(--u))]"
          />
        </div>

        <div className="relative mt-10 flex w-full flex-col items-center lg:absolute lg:top-[calc(435*var(--u))] lg:right-[calc(79*var(--u))] lg:mt-0 lg:w-auto lg:items-end">
          <Skeleton className="h-[69px] w-[146px] lg:h-[calc(140*var(--u))] lg:w-[calc(300*var(--u))]" />
          <TextLines
            lines={5}
            className="mt-3 w-[286px] max-w-full lg:mt-[calc(24*var(--u))] lg:w-[calc(856*var(--u))]"
          />
        </div>
      </div>
    </section>
  );
}
