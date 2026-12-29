import Image from "next/image";
import { kategoriColor, type kegiatanItem } from "../data/mockKegiatan";

export default function Card({ headline, image, date, kategori }: kegiatanItem) {
    return (
        <div className="flex flex-col rounded-[20px] p-[12px] bg-[#FFFFFF] h-[438.6px] w-[318.97px]">
            <div className="relative overflow-hidden h-[367px] shrink-0 w-full rounded-[12px]">
                <Image src={image} alt={headline} fill sizes="319px" className="object-cover" />
            </div>
            <div className="flex h-[46px] justify-between items-center gap-2 mt-[12px]">
                <div className="flex min-w-0 items-center gap-1">
                    <div className="title3 truncate">{headline}</div>
                    <span
                        className="size-5 shrink-0 rounded-full"
                        style={{ backgroundColor: kategoriColor[kategori] }}
                    ></span>
                </div>
                <div className="body1 shrink-0">{date}</div>
            </div>
        </div>
    )
}