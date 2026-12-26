import { Skeleton } from "@/components/ui/skeleton";

export default function JerseySkeleton() {
    return (
        <section className="flex min-h-75 w-full flex-col items-center bg-linear-to-b from-[#E4F3FF] via-[#B8DDF8] to-[#8CC9F5] pb-6 lg:min-h-145 lg:pb-10">
            {/* ini buat judul */}
            <Skeleton className="my-3 h-8 w-56 bg-white/60 lg:mt-8 lg:mb-5 lg:h-[24] lg:w-[130]" />

            {/* ini buat gambar jersey */}
            <div className="flex min-h-[60] w-full items-center justify-center px-6 py-5 lg:min-h-[120] lg:px-16 lg:py-8">
                <Skeleton className="h-[52.5] w-full max-w-[175] rounded-2xl bg-white/50 lg:h-[115]" />
            </div>
        </section>
    );
}
