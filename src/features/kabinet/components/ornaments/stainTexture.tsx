const brush_src = "/assets/kabinet/advayaCita/components/brushbg.svg";

export default function StainTexture() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-[88px] left-[50vw] h-[883px] w-[max(100vw,1130px)] max-w-none -translate-x-1/2 select-none md:top-[268px]"
    >
      <img
        src={brush_src}
        alt=""
        draggable={false}
        className="h-full w-full scale-y-[-1]"
      />
    </div>
  );
}