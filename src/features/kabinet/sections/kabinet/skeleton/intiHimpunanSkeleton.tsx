import { Skeleton } from "@/components/ui/skeleton";
import WaveDivider from "@/features/kabinet/components/ornaments/waveDivider";

export default function IntiHimpunanSkeleton() {
  return (
    <section
      className="relative w-full overflow-hidden pb-18 md:pb-32"
      style={{
        background:
          "linear-gradient(180deg, var(--kabinet-bg, #FDF0E9) 65%, var(--kabinet-departemen-bg, #F0D7CB) 100%)",
      }}
    >
      <WaveDivider className="relative z-10" />

      <div className="relative z-20 mx-auto -mt-[20vw] flex max-w-6xl flex-col items-center px-4 pt-4 md:-mt-[10vw] md:pt-8">
        <Skeleton className="mb-3 size-37.5 rounded-full" />
        <Skeleton className="mb-6 h-10 w-64 md:mb-10 md:h-12 md:w-80" />

        <div className="grid w-[359.1px] max-w-full grid-cols-2 items-end gap-3 pt-10 md:w-[720px] md:gap-8 md:pt-[72px] lg:w-[1020.78px] lg:gap-12 lg:pt-24">
          {[0, 1].map((i) => (
            <Skeleton key={i} className="aspect-[430/390] w-full rounded-2xl" />
          ))}
        </div>

        <div className="mt-[22.26px] flex items-center justify-center gap-[17.37px] md:mt-[63.28px] md:gap-[49.37px]">
          <Skeleton className="size-[17.12px] rounded-full md:size-[48.67px]" />
          <Skeleton className="size-[17.12px] rounded-full md:size-[48.67px]" />
        </div>
      </div>
    </section>
  );
}
