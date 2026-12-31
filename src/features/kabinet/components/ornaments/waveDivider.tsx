const gap_src = "/assets/shared/decoratives/Gap.svg";

type Props = { flip?: boolean; className?: string };

export default function WaveDivider({ flip = false, className = "" }: Props) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none w-full select-none ${flip ? "[transform:scaleY(-1)]" : ""} ${className}`}
      style={{
        aspectRatio: "1310 / 707",
        background: `url(${gap_src}) center / 102.35% 102.35% no-repeat`,
      }}
    />
  );
}