import {
  ContentLayer,
  DecorationLayer,
} from '@/components/layout/layer'
import { getEvents } from '../services/eventService';
import { EventCardProps } from '../types';
import { formatMonthName } from '../utils/FormatDate';
import { createEventIndex } from '../utils/EventIndexer';
import { findEventByMonthYear } from '../utils/FindEvent';
import { FilterComp } from '../components/filterComp';
import breadcrumbItems from '../data/routedata.json';
import BreadcrumbSection from './breadcrumbSection';
import { EventList } from '../components/eventList';
import { DecorationRepeater } from '../components/decorationRepeater';

function EventListContent({ events }: { events: EventCardProps[] }) {
  return (
    <div className="relative justify-center items-center text-[#323257] w-[850px] lg:w-[calc(1120*var(--u))]">
      <div className="px-5 lg:px-[calc(20*var(--u))]">
        <BreadcrumbSection items={breadcrumbItems.breadcrumbItems} />
        <div className="px-5 lg:px-[calc(20*var(--u))]">
          <h1 className="text-xl md:text-4xl lg:text-[length:calc(72*var(--u))] font-bold w-full h-fit text-center pb-5 md:pb-15 lg:pb-[calc(60*var(--u))] border-b-4 border-[#323257]">
            Agenda
          </h1>
        </div>
        <div className="flex w-full px-5 lg:px-[calc(20*var(--u))] flex-row justify-between items-center pt-3 md:pt-5 lg:pt-[calc(20*var(--u))]">
          <FilterComp className="text-[14px] md:text-xl lg:text-[length:calc(20*var(--u))]" type="list" selected="none" />
          <span className="text-[12px] md:text-xl lg:text-[length:calc(20*var(--u))] px-2 md:px-3 lg:px-[calc(12*var(--u))] py-1 md:py-2 lg:py-[calc(8*var(--u))] bg-gradient-to-b from-[#F0F4F8] to-[#E6EEF5] rounded-full">{events.length} Acara</span>
        </div>
        <EventList events={events} />
      </div>

    </div>
  );
}
export async function EventListSection({ filter, tahun }: { filter?: string, tahun?: string }) {
  const tahunIni = tahun ? new Date().getFullYear().toString() : new Date().getFullYear().toString();
  const bulan = filter || formatMonthName(new Date().getMonth());
  const events = await getEvents(tahunIni);
  const HelperEvent = createEventIndex(events);

  // console.log("HelperEvent:", HelperEvent);
  const FindEvent = findEventByMonthYear({ month: bulan, year: tahunIni, indexedEvents: HelperEvent });
  return (
    <section className="@container relative w-full p-0 m-0 top-0 h-fit overflow-hidden [--u:1px] lg:[--u:calc(100cqw/1280)]">
      <DecorationLayer>
        <DecorationRepeater />
      </DecorationLayer>
      <ContentLayer className="flex justify-center">
        <EventListContent events={FindEvent} />
      </ContentLayer>
    </section>
  );
}
