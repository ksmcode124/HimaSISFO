import {
  DecorationLayer,
  ContentLayer,
} from '@/components/layout/layer'
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react"
import { getEvents } from '../services/eventService';
import { EventCardProps } from '../types';
import { sortEvents } from '../utils/SortEvent';
import { EventCard } from '../components/eventCard';
import { formatMonthName } from '../utils/FormatDate';
import { ShowNextEvent } from '../components/showNextEvent';
import { EventCardEmpty } from '../components/eventCardEmpty';
import { DynamicRoute } from '../components/dynamicRoute';
import { ClientOnly } from '../components/clientOnly';

function EventCardDecoration() {
  return (
    <div className="h-full bg-gradient-to-b from-[#486EAB] to-[#EDF3F6]" />
  );
}

function EventCardContent({ events }: { events: EventCardProps[] }) {
  const { pastNotGoing, nextOnGoing, futureNotGoing } = sortEvents(events);
  return (
    <div className="relative flex flex-col gap-2 md:gap-5 lg:gap-[calc(20*var(--u))] justify-center w-full max-w-[1120px] lg:max-w-[calc(1120*var(--u))]">
      <h1 className="w-full h-fit text-center font-bold text-xl md:text-4xl lg:text-[length:calc(60*var(--u))] text-[var(--color-nile-blue)]">
        Agenda
      </h1>
      <div className="grid grid-cols-3 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_minmax(0,2fr)] gap-1 sm:gap-4 lg:gap-[calc(32*var(--u))] items-stretch">
        <div className="flex flex-col">
          <ClientOnly>
            <h2 className="h-fit w-full text-center uppercase py-5 md:py-10 lg:py-[calc(40*var(--u))] font-semibold text-[12px] md:text-2xl lg:text-[length:calc(30*var(--u))] text-[var(--color-nile-blue)]">Sebelum</h2>
            {pastNotGoing ?
              <DynamicRoute route={`/kegiatan/agenda/${pastNotGoing.title}-${pastNotGoing.id}`}>
                <EventCard variant="notGoing" {...pastNotGoing} />
              </DynamicRoute> : <EventCardEmpty />}
          </ClientOnly>
        </div>
        <div className="flex flex-col">
          {Array.isArray(nextOnGoing) && nextOnGoing.length > 0 ? (
            <>
              <div className="flex justify-center items-center gap-1 md:gap-5 lg:gap-[calc(20*var(--u))]">
                <h2 className="h-fit w-fit text-center uppercase py-5 md:py-10 lg:py-[calc(40*var(--u))] font-semibold text-[12px] md:text-2xl lg:text-[length:calc(30*var(--u))] text-[var(--color-nile-blue)]">Berikutnya</h2>
                {nextOnGoing.length > 1 ? <span className="bg-[var(--color-nile-blue)] rounded-full w-5 md:w-10 lg:w-[calc(40*var(--u))] h-5 md:h-10 lg:h-[calc(40*var(--u))] flex items-center justify-center font-normal text-[12px] md:text-xl lg:text-[length:calc(24*var(--u))] text-white">{nextOnGoing.length}</span> : null}
              </div>
              <ShowNextEvent events={nextOnGoing} />
            </>
          ) : (
            <EventCardEmpty />
          )}
        </div>
        <div className="flex flex-col">
          <ClientOnly>
            <h2 className="h-fit w-full text-center uppercase py-5 md:py-10 lg:py-[calc(40*var(--u))] font-semibold text-[12px] md:text-2xl lg:text-[length:calc(30*var(--u))] text-[var(--color-nile-blue)]">Mendatang</h2>
            {futureNotGoing ?
              <DynamicRoute route={`/kegiatan/agenda/${futureNotGoing?.title}-${futureNotGoing?.id}`}>
                <EventCard variant="notGoing" {...futureNotGoing} />
              </DynamicRoute> : <EventCardEmpty />}
          </ClientOnly>
        </div>
      </div>
      <div className="w-full justify-center flex flex-row py-5 md:py-10 lg:py-[calc(40*var(--u))]">
        <Button
          variant="default"
          href={`kegiatan/agenda?bulan=${formatMonthName(new Date().getMonth())}`}
          className="text-[12px] md:text-sm lg:text-[length:calc(14*var(--u))] flex flex-row gap-1 md:gap-2 lg:gap-[calc(8*var(--u))] px-3 md:px-4 lg:px-[calc(16*var(--u))] py-1 md:py-3 lg:py-[calc(12*var(--u))] rounded-full items-center shadow-[4.38px_4.38px_3.5px_0px_rgba(0,0,0,0.25)]"
          size="lg"
        >Selengkapnya<ArrowRight className="text-sm md:text-xl lg:w-[calc(20*var(--u))] lg:h-[calc(20*var(--u))]" /></Button>
      </div>

    </div>

  )
}

export async function EventCardSection({ tahun }: { tahun: string }) {
  const events = await getEvents(tahun);
  return (
    <section className="@container relative w-full p-0 m-0 top-0 [--u:1px] lg:[--u:calc(100cqw/1280)]">
      <DecorationLayer className="top-1/3 md:top-1/4 pointer-events-none">
        <EventCardDecoration />
      </DecorationLayer>
      <ContentLayer className="px-3 pb-0 md:pb-30 lg:px-[calc(12*var(--u))] lg:pb-[calc(120*var(--u))] flex justify-center">
        <EventCardContent events={events} />
      </ContentLayer>
    </section>
  )
}