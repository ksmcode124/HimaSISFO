import Image from "next/image";

const logoByKabinet: Record<string, string> = {
  "advaya-cita": "/assets/kabinet/advayaCita/logo/logo.webp",
  "gelora-harmoni": "/assets/kabinet/geloraHarmoni/gelora-harmoni.svg",
  aksayapatra: "/assets/kabinet/aksayaPatra/aksayapatra.svg",
  "aksaya-patra": "/assets/kabinet/aksayaPatra/aksayapatra.svg",
};

export function LogoMapper({ kabinet }: { kabinet: string }) {
  const src = logoByKabinet[kabinet];
  if (!src) return null;

  return <Image src={src} alt={`Logo ${kabinet}`} width={160} height={160} />;
}