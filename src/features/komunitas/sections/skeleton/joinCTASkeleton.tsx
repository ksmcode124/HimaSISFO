import { Skeleton } from "@/components/ui/skeleton";

export default function JoinCTASkeleton() {
    return (
        <section className="-mt-px flex min-h-[73.25] w-full items-start overflow-x-clip bg-[#90CAF9] px-4 pt-4 pb-8 sm:px-8 sm:pt-6 sm:pb-12 lg:min-h-[124.75] lg:pt-8 lg:pb-14">
            <div className="relative mx-auto w-full max-w-[76.25] lg:max-w-[263.75]">
                {/* ini buat bayangan card */}
                <div className="absolute top-[2] left-[2.5] h-full w-full rounded-4xl bg-sky-normal-hover lg:top-[3.5] lg:left-[3.5]" />

                <div className="relative flex min-h-[54.25] w-full flex-col justify-between gap-4 rounded-4xl bg-white px-5 py-6 lg:min-h-[75.25] lg:flex-row lg:items-end lg:px-10 lg:py-8">
                    <div className="flex w-full max-w-[190] flex-col gap-2 lg:gap-3">
                        <Skeleton className="h-8 w-full lg:h-[21]" />
                        <Skeleton className="h-8 w-5/6 lg:h-[21]" />
                        <Skeleton className="mt-2 h-4 w-3/4 lg:h-6" />
                    </div>
                    <Skeleton className="h-10 w-28 shrink-0 rounded-lg lg:mb-4 lg:h-12 lg:w-40" />
                </div>
            </div>
        </section>
    );
}
