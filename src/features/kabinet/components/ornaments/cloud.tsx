import Image from "next/image";

const asset_dir = "/assets/kabinet/advayaCita/components";

const cloud_by_side = {
  left: { src: `${asset_dir}/Cloud.svg`, width: 550, height: 518 },
  right: { src: `${asset_dir}/Cloud-1.svg`, width: 527, height: 570 },
} as const;

type Props = {
  side: "left" | "right";
  className?: string;
  offset?: number; //biar geser keluar dari tepi halaman
};

// ukuran dikali --u supaya ikut skala saat zoom
const u = (n: number) => `calc(${n} * var(--u, 1px))`;

// Shadow tetap di sini supaya sama di mobile dan desktop.
export default function Cloud({ side, className = "", offset = 0 }: Props) {
  const cloud = cloud_by_side[side];
  const edge = side === "left" ? { left: u(-offset) } : { right: u(-offset) };

  return (
    <Image
      src={cloud.src}
      alt=""
      aria-hidden
      width={cloud.width}
      height={cloud.height}
      draggable={false}
      unoptimized
      style={{
        width: u(cloud.width),
        height: "auto",
        filter: `drop-shadow(0 ${u(12)} ${u(28)} rgba(67, 42, 65, 0.5))`,
        ...edge,
      }}
      className={`pointer-events-none absolute max-w-none select-none ${className}`}
    />
  );
}