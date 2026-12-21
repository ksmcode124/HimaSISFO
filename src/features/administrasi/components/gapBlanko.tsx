import Image from "next/image";
import gapBlanko from "../../../../public/assets/administrasi/gapBlanko.webp";

export default function GapBlanko() {
  return (
    <section className="w-full">
      <Image
        src={gapBlanko}
        alt="Gap Blanko"
        sizes="100vw"
        className="w-full h-auto"
      />
    </section>
  );
}