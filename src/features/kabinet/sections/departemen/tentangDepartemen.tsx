import type { Departemen, Proker } from "@/lib/types/interface";
import type { CSSProperties } from "react";
import Image from "next/image";

const asset_dir = "/assets/kabinet/advayaCita/components";

const body_color = "color-mix(in srgb, var(--kabinet-text) 60%, #000)";

const ribbon_text_style: CSSProperties = {
  backgroundImage:
    "linear-gradient(to bottom, var(--kabinet-bg), color-mix(in srgb, var(--kabinet-bg) 55%, var(--kabinet-primary)))",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  filter: "drop-shadow(0 calc(2 * var(--u)) calc(3 * var(--u)) rgba(0, 0, 0, 0.3))",
};

function Ribbon({
  label,
  className,
  textClassName,
}: {
  label: string;
  className: string;
  textClassName: string;
}) {
  return (
    <div className={`relative flex max-w-full items-center justify-center ${className}`}>
      <Image
        src={`${asset_dir}/bgTulisanDepartemen.svg`}
        alt=""
        aria-hidden
        fill
        unoptimized
        draggable={false}
        className="pointer-events-none select-none object-fill"
      />
      <div className="relative z-10 flex w-full items-center justify-center px-9 py-2.5 lg:px-[calc(68*var(--u))] lg:pt-[calc(18*var(--u))] lg:pb-[calc(20*var(--u))]">
        <span
          className={`pb-0.5 text-center font-['Poppins'] font-semibold leading-[1.35] ${textClassName}`}
          style={ribbon_text_style}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

function getProkerTitleSize(label: string) {
  if (label.length > 32) {
    return "text-xs lg:text-[length:calc(24*var(--u))]";
  }
  if (label.length > 20) {
    return "text-sm lg:text-[length:calc(30*var(--u))]";
  }
  return "text-lg lg:text-[length:calc(40*var(--u))]";
}

function ProkerStainTexture({ flipped }: { flipped: boolean }) {
  return (
    <>
      <Image
        src={`${asset_dir}/brush1.svg`}
        alt=""
        aria-hidden
        width={342}
        height={95}
        unoptimized
        className="pointer-events-none my-5 h-auto w-full max-w-[342px] select-none lg:hidden"
        draggable={false}
      />
      <svg
        aria-hidden
        viewBox="0 70 1280 260"
        preserveAspectRatio="xMidYMid meet"
        className={`pointer-events-none hidden select-none lg:relative lg:left-1/2 lg:-my-[calc(24*var(--u))] lg:block lg:h-[calc(260*var(--u))] lg:w-[100cqw] lg:max-w-none lg:-translate-x-1/2 ${flipped ? "lg:scale-x-[-1]" : ""
          }`}
      >
        <image
          href={`${asset_dir}/brushbg.svg`}
          width="1280"
          height="1000"
        />
      </svg>
    </>
  );
}

type Props = { data: Departemen; proker: Proker[] };

export default function TentangDepartemen({ data, proker }: Props) {
  return (
    <section
      className="@container relative w-full overflow-hidden [--u:1px] lg:[--u:calc(100cqw/1280)]"
      style={{
        backgroundColor: "var(--color-primary-brown-light-hover, #FCE8DE)",
      }}
    >
      {/* layer blur overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-35 z-0 h-80 select-none opacity-60 blur-[60px] lg:top-[calc(367*var(--u))] lg:h-[calc(813*var(--u))] lg:blur-[calc(100*var(--u))]"
        style={{
          backgroundColor: "rgba(140, 60, 22, 0.29)",
        }}
      />
      <div className="relative z-10 mx-auto flex w-full flex-col items-center px-6 pt-24 pb-28 lg:px-0 lg:pb-[calc(240*var(--u))] lg:pt-[calc(240*var(--u))]">
        <div className="flex w-full flex-col items-center">
          <Ribbon
            label="Tentang Departemen"
            className="min-h-14 w-80 lg:min-h-[calc(120*var(--u))] lg:w-[calc(830*var(--u))] lg:max-w-none"
            textClassName="text-xl lg:text-[length:calc(46*var(--u))]"
          />
          <p
            className="mt-6 w-full max-w-md text-center font-['Poppins'] text-sm leading-relaxed lg:mt-[calc(65*var(--u))] lg:w-[calc(944*var(--u))] lg:max-w-none lg:text-justify lg:text-[calc(24*var(--u))] lg:leading-normal"
            style={{ color: body_color }}
          >
            <strong className="font-bold">{data.nama_departemen}</strong>{" "}
            {data.deskripsi_departemen}
          </p>
        </div>

        {proker.length > 0 && (
          <div className="mt-12 flex w-full flex-col items-center lg:mt-[calc(145*var(--u))]">
            {proker.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className="flex w-full flex-col items-center"
                >
                  <div className="flex w-full max-w-md flex-col items-center lg:w-[calc(1114*var(--u))] lg:max-w-none">
                    <div
                      className={`flex w-full flex-col items-center lg:w-[calc(641*var(--u))] lg:items-start ${isEven ? "lg:self-start" : "lg:self-end"
                        }`}
                    >
                      <Ribbon
                        label={item.nama_proker}
                        className="min-h-14 w-72 lg:min-h-[calc(120*var(--u))] lg:w-[calc(641*var(--u))] lg:max-w-none"
                        textClassName={getProkerTitleSize(item.nama_proker)}
                      />
                      <p
                        className="mt-4 w-72 px-2 text-center font-['Poppins'] text-sm leading-relaxed lg:mt-[calc(24*var(--u))] lg:w-full lg:px-[calc(20*var(--u))] lg:text-justify lg:text-[calc(24*var(--u))] lg:leading-normal"
                        style={{ color: body_color }}
                      >
                        {item.deskripsi_proker}
                      </p>
                    </div>
                  </div>

                  <ProkerStainTexture flipped={!isEven} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
