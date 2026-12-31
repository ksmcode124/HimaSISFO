import { Skeleton } from "@/components/ui/skeleton"

export default function HeroSkeleton() {
    return (
        <section
            className="relative w-full overflow-hidden px-7.5 pb-12 pt-22.5 md:px-8 md:pt-32.5 lg:px-16"
            style={{
                background:
                    "linear-gradient(180deg, #E6F3FD 0%, #D8EDFD 50%, #CDE7FC 100%)"
            }}
        >
            <div className="mx-auto w-full md:max-w-180 lg:max-w-263.75">
                {/* ini buat breadcrumbs */}
                <Skeleton className="mb-3 h-4 w-48 md:mb-6 md:h-6 md:w-72 lg:h-8 lg:w-96" />

                {/* ini buat foto banner */}
                <Skeleton className="aspect-331/230 w-full rounded-xl md:aspect-1055/734 md:rounded-2xl lg:max-h-183.5" />

                {/* header - ikon - nama */}
                <div className="mt-3 flex items-center justify-between gap-1.5 sm:mt-4 sm:gap-3 md:mt-6 lg:mt-8">
                    <Skeleton className="h-[calc((100vw-60)*96/1055)] w-[42%] md:h-16.25 lg:h-24" />
                    <Skeleton className="size-[calc((100vw-60px)*68/1055)] shrink-0 rounded-full md:size-11.5 lg:size-17" />
                    <Skeleton className="h-[calc((100vw-60px)*96/1055)] w-[32%] md:h-16.25 lg:h-24" />
                </div>

                {/* ini buat desc */}
                <div className="mt-3 flex flex-col gap-2 sm:nt-6">
                    {Array.from({ length: 6 }, (_, i) => (
                        <Skeleton
                            key={i}
                            className={`h-3.5 lg:h-4 ${i === 5 ? "w-2/3" : "w-full"}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}