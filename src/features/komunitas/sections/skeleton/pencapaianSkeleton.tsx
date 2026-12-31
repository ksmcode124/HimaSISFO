import { Skeleton } from "@/components/ui/skeleton";

export default function PencapaianSkeleton() {
    return (
        <section className="flex min-h-[105] w-full flex-col items-center overflow-hidden bg-[#90CAF9] px-4 pt-6 pb-10 lg:min-h-[196.75] lg:px-8 lg:pt-14 lg:pb-16">
            <div className="w-full max-w-[263.75]">
                {/* ini buat judul, garis, trophy */}
                <div className="flex items-center gap-3 lg:gap-8">
                    <Skeleton className="h-[7.75] w-44 bg-white/50 lg:h-[23.75] lg:w-[130]" />
                    <div className="h-[0.5] flex-1 bg-white/60" />
                    <Skeleton className="size-[10] shrink-0 rounded-full bg-white/50 lg:size-[17]" />
                </div>

                {/* ini buat card */}
                <div className="mt-6 flex gap-[3.5] overflow-hidden pb-4 lg:mt-14 lg:justify-center lg:gap-[11.25] lg:pb-0">
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            className="w-[57.5] shrink-0 rounded-[20px] bg-white p-[2.5] lg:w-[79.75] lg:p-[3.5]"
                        >
                            <Skeleton className="aspect-291/364 w-full rounded-xl lg:rounded-[16px]" />
                            <div className="flex items-center justify-between px-1 pt-3 pb-1 lg:pt-4">
                                <Skeleton className="h-4 w-24 lg:h-6 lg:w-36" />
                                <Skeleton className="h-3 w-16 lg:h-4 lg:w-20" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
