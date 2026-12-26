import { Skeleton } from "@/components/ui/skeleton";

export default function DokumentasiSkeleton() {
    return (
        <section className="flex min-h-79 w-full flex-col items-center bg-[#90CAF9] lg:min-h-153.25 lg:gap-6">
            {/* ini buat judul */}
            <div className="mt-1.25 mb-2.75 flex h-13.25 w-full max-w-83 items-center lg:mt-6.75 lg:mb-3.5 lg:h-24 lg:max-w-263.75">
                <Skeleton className="h-8 w-full bg-white/50 lg:h-23.75" />
            </div>

            {/* ini buat foto */}
            <div className="grid h-55.25 w-full max-w-85 grid-cols-1 gap-3.5 md:h-75 md:max-w-263.75 md:grid-cols-2 lg:h-92.5 lg:max-w-273">
                <div className="hidden grid-rows-2 gap-3 md:grid">
                    <Skeleton className="rounded-2xl bg-white/50" />
                    <Skeleton className="rounded-2xl bg-white/50" />
                </div>
                <Skeleton className="h-full rounded-2xl bg-white/50" />
            </div>
        </section>
    );
}
