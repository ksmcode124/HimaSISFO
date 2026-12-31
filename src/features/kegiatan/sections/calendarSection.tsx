
import {
  ContentLayer,
  OverlayLayer,
  DecorationLayer,
} from "@/components/layout/layer";
import { CalendarLeftDecoration } from "../../../../public/assets/kegiatan/decoration/calendarLeft";
import { CalendarRightDecoration } from "../../../../public/assets/kegiatan/decoration/calendarRight";
import { getEvents } from "../services/eventService";
import { DynamicCalendar } from "../components/calendar";
import { EventCardProps } from "../types";

function CalendarOverlay() {
  return (
    <div className="relative w-full pointer-events-none">
      <div className="mx-auto md:w-[1000px] lg:w-[calc(1300*var(--u))] h-fit flex justify-end mb-25 md:mb-10 lg:mb-[calc(40*var(--u))]">
        <div className="w-[120px] md:w-[347.93px] lg:w-[calc(347.93*var(--u))] h-[100px] md:h-[282.38px] lg:h-[calc(282.38*var(--u))] bg-[url('/assets/kegiatan/Corak-kalendar-2.webp')] bg-contain bg-center rotate-12 bg-no-repeat" />
      </div>
    </div>
  );
}
function CalendarDecoration() {
  return (
    <div className="relative grid grid-rows-2 w-full gap-15 lg:gap-[calc(60*var(--u))] pointer-events-none">
      <div className="h-fit mx-auto w-full md:w-[900px] lg:w-[calc(1200*var(--u))] mt-10 lg:mt-[calc(40*var(--u))]">
        <div className="w-[150px] md:w-[387.93px] lg:w-[calc(387.93*var(--u))] h-[100px] md:h-[282.38px] lg:h-[calc(282.38*var(--u))] bg-[url('/assets/kegiatan/Corak-kalendar.webp')] bg-contain bg-center rotate-30 bg-no-repeat" />
      </div>
      <div className="relative w-full row-start-2 h-40 md:h-60 lg:h-[calc(320*var(--u))]">
        <CalendarLeftDecoration className="absolute" />
        <CalendarRightDecoration className="absolute  " />
      </div>
    </div>
  );
}

function CalendarContent({ events }: { events: EventCardProps[] }) {
  return (
    <div className="relative flex flex-col gap-5 lg:gap-[calc(20*var(--u))] w-full md:w-[600px] lg:w-[calc(870*var(--u))]">
      <h1 className="py-5 md:py-4 md:py-10 lg:py-[calc(40*var(--u))] text-center font-bold text-xl md:text-4xl lg:text-[length:calc(60*var(--u))] text-[var(--color-nile-blue)]">
        Kegiatan
      </h1>
      <DynamicCalendar className="border-[#456882] border-6 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" events={events} />
      <div className="mx-2 md:mx-0 flex flex-col gap-[16px] lg:gap-[calc(16*var(--u))] px-3 md:px-5 lg:px-[calc(20*var(--u))] py-3 lg:py-[calc(12*var(--u))] border-2 border-[var(--color-dark-blue)] rounded-[10px] lg:rounded-[calc(10*var(--u))] bg-white shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
        <h2 className="font-bold text-[18px] lg:text-[length:calc(18*var(--u))] text-[var(--color-dark-blue)]">Keterangan</h2>
        <div className="flex flex-row gap-3 md:gap-6 lg:gap-[calc(24*var(--u))] items-center md:items-start justify-center md:justify-start">
          <div className="flex flex-row gap-2 md:gap-4 lg:gap-[calc(16*var(--u))] items-center">
            <div className="w-5 h-5 md:w-7 md:h-7 lg:w-[calc(28*var(--u))] lg:h-[calc(28*var(--u))] bg-gradient-to-b from-[#1B3C53] to-[#456882] rounded-[5px] lg:rounded-[calc(5*var(--u))] aspect-square"></div>
            <span className="text-[13px] md:text-[18px] lg:text-[length:calc(18*var(--u))] font-semibold text-[var(--color-dark-blue)]">Acara Hima</span>
          </div>
          <div className="flex flex-row gap-2 md:gap-4 lg:gap-[calc(16*var(--u))] items-center">
            <div className="w-5 h-5 md:w-7 md:h-7 lg:w-[calc(28*var(--u))] lg:h-[calc(28*var(--u))] bg-gradient-to-b from-[#7F1D1D] to-[#DC2626] rounded-[5px] lg:rounded-[calc(5*var(--u))] aspect-square"></div>
            <span className="text-[13px] md:text-[18px] lg:text-[length:calc(18*var(--u))] font-semibold text-[var(--color-dark-blue)]">Beasiswa</span>
          </div>
          <div className="flex flex-row gap-2 md:gap-4 lg:gap-[calc(16*var(--u))] items-center">
            <div className="w-5 h-5 md:w-7 md:h-7 lg:w-[calc(28*var(--u))] lg:h-[calc(28*var(--u))] bg-gradient-to-b from-[#CA8A04] to-[#EAB308] rounded-[5px] lg:rounded-[calc(5*var(--u))] aspect-square"></div>
            <span className="text-[13px] md:text-[18px] lg:text-[length:calc(18*var(--u))] font-semibold text-[var(--color-dark-blue)]">Lomba</span>
          </div>
        </div>
      </div>
    </div>
  )
}



export async function CalendarSection({ tahun }: { tahun: string }) {
  const events = await getEvents(tahun);
  return (
    <section className="@container relative w-full p-0 m-0 top-0 [--u:1px] lg:[--u:calc(100cqw/1280)]">
      <DecorationLayer >
        <CalendarDecoration />
      </DecorationLayer>
      <ContentLayer className="md:px-20 lg:px-[calc(240*var(--u))] pb-10 lg:pb-[calc(40*var(--u))] flex justify-center">
        <CalendarContent events={events} />
      </ContentLayer>
      <OverlayLayer className="inset-0 flex justify-center items-end pointer-events-none">
        <CalendarOverlay />
      </OverlayLayer>
    </section>
  );
}
