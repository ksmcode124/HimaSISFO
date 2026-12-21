import Image from "next/image";

const asset_dir = "/assets/kabinet/advayaCita/components";

const cloud_by_side = {
  left: { src: `${asset_dir}/Cloud.svg`, width: 550, height: 518 },
  right: { src: `${asset_dir}/Cloud-1.svg`, width: 527, height: 570 },
} as const;

type Props = {
  side: "left" | "right";
  className?: string;
};

// Shadow tetap di sini supaya sama di mobile dan desktop.
export default function Cloud({ side, className = "" }: Props) {
  const cloud = cloud_by_side[side];

  return (
    <Image
      src={cloud.src}
      alt=""
      aria-hidden
      width={cloud.width}
      height={cloud.height}
      unoptimized
      style={{
        height: "auto",
        filter: "drop-shadow(0 calc(12 * var(--u, 1px)) calc(28 * var(--u, 1px)) rgba(67, 42, 65, 0.5))",
      }}
      className={`pointer-events-none absolute max-w-none ${className}`}
    />
  );
}