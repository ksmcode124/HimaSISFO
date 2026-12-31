import type { ReactNode } from "react";

const pattern_src = '/assets/kabinet/advayaCita/components/backgroundHimpunan.svg'
const pattern_clip = `polygon(
  0 100%,
  100% 100%,
  100% 43.1%,
  99.05% 41.87%,
  96.58% 39.05%,
  93.21% 35.98%,
  89.52% 34.01%,
  86.18% 33.8%,
  82.72% 34.36%,
  78.83% 34.75%,
  74.19% 34.01%,
  68.39% 33.81%,
  63.52% 36.05%,
  58.59% 38.79%,
  52.6% 40.06%,
  46.05% 39.33%,
  39.32% 37.87%,
  32.59% 36.45%,
  26.05% 35.84%,
  21.34% 36.17%,
  17.35% 37.25%,
  13.66% 39.34%,
  9.84% 42.69%,
  6.16% 47.47%,
  3.02% 52.98%,
  0.82% 57.53%,
  0 59.43%
)`;

type Props = {
  className?: string;
  flat?: boolean;
  children?: ReactNode;
};

export default function OverlayBackground({ className = "", flat = false, children }: Props) {
  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
      style={{
        background: flat
          ? "var(--kabinet-bg-deep)"
          : "linear-gradient(180deg, #FDF0E9 7%, #D6945A 100%)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 select-none"
        style={{
          background: `url(${pattern_src}) center top / 100% 100% no-repeat`,
          clipPath: pattern_clip,
          mixBlendMode: "color-burn",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] select-none"
        style={{
          background: "linear-gradient(180deg, rgba(253, 240, 233, 0.72) 0%, rgba(253, 240, 233, 0) 60%)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 45%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 45%)",
          clipPath: pattern_clip,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}