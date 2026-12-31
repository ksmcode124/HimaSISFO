import React from "react";

interface ButtonProps {
  label: string;
  href: string;
  title?: string;
  className?: string;
}

export function Button({
  label,
  href,
  title,
  className = "",
}: ButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buka ${title ?? label}`}
      title={`Buka ${title ?? label}`}
      className={`inline-block rounded-full p-[3px] lg:p-[calc(3*var(--u))] shadow-[0_4px_8px_rgba(0,0,0,0.22)] transition-transform duration-150 hover:scale-105 active:scale-95 ${className}`}
      style={{
        background: "linear-gradient(180deg, #FFF5EE 0%, #F4B082 100%)",
      }}
    >
      <span
        className="inline-flex min-w-[88px] items-center justify-center rounded-full px-6 py-2 font-heading text-[11px] font-bold uppercase tracking-wider text-white sm:min-w-[116px] sm:px-7 sm:py-2.5 sm:text-[13px] lg:min-w-[calc(136*var(--u))] lg:px-[calc(28*var(--u))] lg:py-[calc(10*var(--u))] lg:text-[length:calc(15*var(--u))]"
        style={{
          background:
            "linear-gradient(180deg, #F07E48 0%, #945739 124.07%)",
        }}
      >
        {label}
      </span>
    </a>
  );
}