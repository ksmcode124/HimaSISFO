import React from "react";
import Image from "next/image";

interface GapGelombangProps {
  className?: string;
}

export function GapGelombang({ className = "" }: GapGelombangProps) {
  return (
    <div
      className={`relative z-0 w-full overflow-hidden select-none pointer-events-none ${className}`}
    >
      <Image
        src="/assets/administrasi/gapGelombang.svg" // <-- Alamat foto ditaruh di sini
        alt="Gap Gelombang"
        width={1280}
        height={677}
        className="w-full h-auto block"
        priority
      />
    </div>
  );
}