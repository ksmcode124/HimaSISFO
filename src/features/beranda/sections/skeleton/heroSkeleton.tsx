import { Skeleton } from "@/components/ui/skeleton";

export default function HeroSkeleton() {
  return (
    <section className="relative h-[494px] w-full overflow-hidden md:h-[650px] lg:h-screen">
      <Skeleton className="absolute inset-0 rounded-none" />
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <div className="mx-auto flex w-[353px] flex-col items-center gap-y-2 md:w-[450px] md:gap-y-4 lg:w-[700px] lg:gap-y-6">
          <Skeleton className="h-10 w-64 md:h-12 md:w-80" />
          <Skeleton className="h-14 w-72 md:h-20 md:w-96 lg:h-24 lg:w-[520px]" />
          <Skeleton className="h-5 w-full md:h-7" />
        </div>
        <Skeleton className="mt-2 h-11 w-40 rounded-full" />
      </div>
    </section>
  );
}
