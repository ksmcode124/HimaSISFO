import { Skeleton } from "@/components/ui/skeleton";

export default function DepartemenListSkeleton() {
  return (
    <section
      className="relative w-full overflow-hidden pt-14 pb-16 md:pt-20 md:pb-[281px]"
      style={{ backgroundColor: "var(--kabinet-departemen-bg, #F0D7CB)" }}
    >
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4">
        <Skeleton className="mb-10 h-12 w-[230px] sm:w-[280px] md:mb-16 md:h-[120px] md:w-[644px]" />

        <div className="grid w-full max-w-[272px] grid-cols-2 justify-items-center gap-6 md:hidden">
          {Array.from({ length: 9 }, (_, i) => (
            <Skeleton
              key={i}
              className={`size-[120px] rounded-full ${i === 8 ? "col-span-2" : ""}`}
            />
          ))}
        </div>

        <div className="hidden w-full flex-col items-center gap-12 md:flex">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="flex w-full flex-nowrap items-center justify-center gap-8 lg:gap-12"
            >
              {[0, 1, 2].map((col) => (
                <Skeleton
                  key={col}
                  className="size-[240px] shrink-0 rounded-full"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
