import { Skeleton } from "@/components/ui/skeleton";

const elemen_cards = [
  "lg:min-h-[calc(359*var(--u))] lg:w-[calc(440*var(--u))]",
  "lg:min-h-[calc(359*var(--u))] lg:w-[calc(440*var(--u))]",
  "lg:min-h-[calc(286*var(--u))] lg:w-[calc(532*var(--u))]",
];

export default function ProfileKabinetSkeleton() {
  return (
    <section className="@container relative w-full overflow-x-clip [--u:1px] lg:overflow-hidden lg:[--u:calc(100cqw/1280)]">
      <div className="relative z-10 mx-auto flex w-full flex-col items-center px-6 pt-[110px] pb-[150px] lg:px-0 lg:pt-[calc(180*var(--u))] lg:pb-[calc(132*var(--u))]">
        <Skeleton className="h-9 w-64 lg:h-[calc(64*var(--u))] lg:w-[calc(420*var(--u))]" />

        <Skeleton className="mt-8 size-[215px] rounded-full lg:mt-[calc(43*var(--u))] lg:size-[calc(420*var(--u))]" />

        <div className="mt-12 flex w-full flex-col items-center gap-14 lg:mt-[calc(346*var(--u))] lg:w-[calc(934*var(--u))] lg:flex-row lg:flex-wrap lg:items-stretch lg:justify-center lg:gap-x-[calc(54*var(--u))] lg:gap-y-[calc(41*var(--u))]">
          {elemen_cards.map((size_class, i) => (
            <div
              key={i}
              className={`flex w-full max-w-[329px] flex-col items-center justify-center rounded-2xl px-[38px] py-6 lg:max-w-none lg:rounded-[calc(16*var(--u))] lg:px-[calc(36*var(--u))] lg:py-[calc(24*var(--u))] ${size_class}`}
            >
              <Skeleton className="h-[72px] w-[72px] lg:h-[calc(72*var(--u))] lg:w-[calc(72*var(--u))]" />
              <Skeleton className="mt-3 h-5 w-32 lg:h-[calc(20*var(--u))]" />
              <div className="mt-3 flex w-full flex-col items-center gap-2">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-11/12" />
                <Skeleton className="h-3.5 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
