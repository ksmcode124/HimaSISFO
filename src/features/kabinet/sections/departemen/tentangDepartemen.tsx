import type { Departemen, Proker } from "@/lib/types/interface";
import type { CSSProperties } from "react";
import Image from 'next/image'

const asset_dir = "/assets/kabinet/advayaCita/components";

const ribbon_text_style: CSSProperties = {
  backgroundImage:
    "linear-gradient(to bottom, var(--kabinet-bg), color-mix(in srgb, var(--kabinet-bg) 55%, var(--kabinet-primary)))",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  filter: "drop-shadow(0 2px 3px rgba(0, 0, 0, 0.3))",
};

function Ribbon({ label }: { label: string }) {
  return (
    <div className="relative h-[72px] w-full max-w-[300px]">
      <Image src={`${asset_dir}/bgTulisanDepartemen.svg`} alt="" aria-hidden fill unoptimized className="object-contain" />
      <div className="absolute inset-0 flex items-center justify-center px-8">
        <span className="font-['Poppins'] text-xl font-semibold" style={ribbon_text_style}>
          {label}
        </span>
      </div>
    </div>
  );
}

type Props = { data: Departemen; proker: Proker[] };

export default function TentangDepartemen({ data, proker }: Props) {
  return (
    <section className="mx-auto flex max-w-md flex-col items-center gap-12 px-6 pb-12 pt-28 text-center text-sm">
      <div className="flex w-full flex-col items-center gap-6">
        <Ribbon label="Tentang Departemen" />
        <p>
          <strong>{data.nama_departemen}</strong> {data.deskripsi_departemen}
        </p>
      </div>

      {proker.map((item) => (
        <div key={item.id} className="flex w-full flex-col items-center gap-4">
          <Ribbon label={item.nama_proker} />
          <p>{item.deskripsi_proker}</p>
        </div>
      ))}
    </section>
  );
}