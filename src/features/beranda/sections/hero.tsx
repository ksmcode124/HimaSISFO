"use client"
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import Fade from 'embla-carousel-fade'
import { type HeroSection } from '@/features/beranda/types'
import { berandaData } from '..'
import { Button } from '@/features/shared/components/ui/button'


export default function HeroBeranda() {
    const data = berandaData.hero as HeroSection;
    return (
        <section className="@container relative w-full h-[494px] md:h-[650px] lg:h-screen overflow-hidden [--u:1px] lg:[--u:calc(100cqw/1280)]">
            <Carousel plugins={[
                Autoplay({
                    delay: 3500
                }),
                Fade()
            ]}>
                <CarouselContent className='w-full h-[494px] md:h-[650px] lg:h-screen m-0 p-0'>
                    {data.images.map((image, index) => (
                        <CarouselItem key={index}
                            className="w-full h-full bg-cover bg-center lg:bg-[position:center_85%]"
                            style={{ backgroundImage: `url('/assets/beranda/hero/${image}')` }}></CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>



            <div className="absolute inset-0 w-full h-[494px] md:h-[650px] lg:h-screen flex flex-col justify-center items-center text-center px-4 lg:px-[calc(16*var(--u))] z-10 ">
                <div className="w-[353px] md:w-[450px] lg:w-[calc(700*var(--u))] mx-auto flex flex-col gap-y-2 md:gap-y-4 lg:gap-y-[calc(24*var(--u))]">
                    <h1 className="font-inter text-4xl md:text-5xl lg:text-[length:calc(48*var(--u))] font-bold whitespace-nowrap text-white drop-shadow-lg">{data.title}</h1>
                    <div className="flex items-center justify-center">
                        <div>
                            <h1 className="text-shadow-[2px_4px_4px_#000]/70 font-heading -skew-x-7 text-5xl md:text-7xl lg:text-[length:calc(96*var(--u))] font-extrabold text-white drop-shadow-lg tracking-wide">
                                HIMA<span className="text-blue-500">SISFO</span>
                            </h1>
                        </div>
                    </div>
                    <p className="body2 md:text-xl lg:text-[length:calc(24*var(--u))] tracking-normal text-white drop-shadow-lg">{data.description}</p>
                </div>
                <Button className="bg-[#E3F2FD55] hover:bg-[#E3F2FD33] mt-2 lg:mt-[calc(8*var(--u))]">
                    <a href="#profileKabinet">Lanjut Jelajahi</a>
                </Button>
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-px z-[5] h-[90px] md:h-[130px] lg:h-[calc(180*var(--u))] bg-gradient-to-t from-[#F2F2F2] via-[#F2F2F2]/60 to-transparent"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-px z-[5] h-[80px] md:h-[100px] lg:h-[calc(150*var(--u))] bg-[#F2F2F2] opacity-90"
                style={{
                    WebkitMaskImage:
                        'radial-gradient(140% 100% at 50% 100%, #000 0%, transparent 78%)',
                    maskImage:
                        'radial-gradient(140% 100% at 50% 100%, #000 0%, transparent 78%)',
                }}
            />
        </section>
    )
}
