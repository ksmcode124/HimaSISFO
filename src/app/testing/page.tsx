import Card from "../../features/kegiatan/components/card";
import { mockKegiatan } from "../../features/kegiatan/data/mockKegiatan";

export default function Page() {
    return (
        <div className="bg-blue-100 w-full min-h-screen flex flex-col justify-center items-center gap-4 py-8">
            {mockKegiatan.map((kegiatan) => (
                <Card key={kegiatan.id} {...kegiatan} />
            ))}
        </div>
    )
}