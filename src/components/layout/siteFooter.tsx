import Image from 'next/image';
import { FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import { MdEmail, MdLocationOn } from 'react-icons/md';

const address =
  "Kampus Unit II (Prodi Sistem Informasi) Jl. Babarsari 2, Janti, Caturtunggal, Depok, Sleman Regency, Special Region of Yogyakarta 55281";

const map_link =
  `https://maps.app.goo.gl/zbXriBBbkukdoMKk9`

const academic_links = [
  { label: "Spada", href: "https://spada.upnyk.ac.id" },
  { label: "Bima", href: "https://bima.upnyk.ac.id" },
  { label: "AR-SI-P", href: "https://drive.google.com/drive/folders/1x2vYFJ4Qe5PF5X8BxADb3zF94AdJImuX" },
  { label: "Sadewa", href: "https://sadewa.upnyk.ac.id" },
];

const social_links = [
  { label: "Instagram", href: "https://www.instagram.com/himasisfoupnvyk", icon: FaInstagram },
  { label: "Email", href: "mailto:himasisfo@upnyk.ac.id", icon: MdEmail },
  { label: "Youtube", href: "https://www.youtube.com/@himasisfoupnyk", icon: FaYoutube },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/himasisfoupnvy", icon: FaLinkedinIn },
];

const link_class =
  "body2 whitespace-nowrap text-white-light lg:text-[length:calc(16*var(--u))]";

export default function SiteFooter() {
  return (
    <footer className="@container relative z-10 w-full bg-black-darker px-6 py-8 text-white-light [--u:1px] md:py-12 lg:px-[calc(24*var(--u))] lg:py-[calc(48*var(--u))] lg:[--u:calc(100cqw/1280)]">
      <div className="mx-auto flex max-w-sm w-full flex-col gap-6 md:max-w-4xl lg:max-w-[calc(974*var(--u))] lg:gap-[calc(24*var(--u))]">
        {/* title + logo*/}
        <div className='flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-12 lg:gap-[calc(48*var(--u))]'>
          <div className='grid grid-cols-[1fr_auto_auto_1fr] gap-x-3 gap-y-6 md:grid-cols-[auto_1fr] md:gap-x-4 md:gap-y-3 lg:gap-x-[calc(24*var(--u))] lg:gap-y-[calc(12*var(--u))]'>
            <Image
              src="/assets/shared/logos/logo-himasisfo.webp"
              alt='Himasisfo'
              width={150}
              height={150}
              className='col-start-2 size-[72px] self-center md:col-start-1 md:row-span-3 md:size-[110px] lg:size-[calc(150*var(--u))]'
            />
            <span className='title1 col-start-3 self-center leading-none md:col-start-2 md:-mb-1 md:self-auto lg:-mb-[calc(4*var(--u))] lg:text-[length:calc(32*var(--u))]'>
              HIMASISFO
            </span>

            {/* maps */}
            <a href={map_link} target='_blank' rel='noopener noreferrer' className='col-span-4 md:col-span-1 md:col-start-2'>
              <Image
                src="/assets/shared/decoratives/maps.webp"
                alt='Map Sistem Informasi'
                width={140}
                height={140}
                className='aspect-square w-full object-cover md:w-[140px] lg:w-[calc(140*var(--u))]'
              />
            </a>

            {/* alamat */}
            <a href={map_link} target='_blank' rel='noopener noreferrer' className='body3 leading-normal col-span-4 flex items-start gap-2 md:col-span-1 md:col-start-2 lg:gap-[calc(8*var(--u))] lg:text-[length:calc(14*var(--u))]'>
              <MdLocationOn className='mt-0.5 size-4 shrink-0 text-white-light lg:mt-[calc(2*var(--u))] lg:size-[calc(16*var(--u))]' />
              <span>{address}</span>
            </a>
          </div>

          {/* LINKS */}
          <div className='mt-2 grid w-full grid-cols-2 gap-6 md:mt-0 md:w-auto md:grid-cols-[auto_auto] md:gap-12 lg:gap-[calc(96*var(--u))]'>
            {/* academics */}
            <div>
              <div className='body1-bold whitespace-nowrap lg:text-[length:calc(18*var(--u))]'>
                Tautan Akademik
              </div>
              <ul className='space-y-6 mt-5 lg:mt-[calc(20*var(--u))] lg:space-y-[calc(24*var(--u))]'>
                {academic_links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={link_class}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* socials */}
            <div>
              <div className='body1-bold whitespace-nowrap lg:text-[length:calc(18*var(--u))]'>
                Media Sosial
              </div>
              <ul className='space-y-6 mt-5 lg:mt-[calc(20*var(--u))] lg:space-y-[calc(24*var(--u))]'>
                {social_links.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className={`${link_class} flex items-center gap-2 lg:gap-[calc(8*var(--u))]`}
                    >
                      <Icon className='size-5 lg:size-[calc(20*var(--u))]' />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* garis */}
        <div className="h-px w-full bg-white-light/10 md:mt-6 lg:mt-[calc(24*var(--u))]" />

        {/* copyright */}
        <p className="body4 font-bold text-white-darker md:text-center md:text-[16px] lg:text-[length:calc(16*var(--u))]">
          © {new Date().getFullYear()} HIMASISFO UPN “Veteran” Yogyakarta.
          <br className='md:hidden' /> {" "}
          All rights reserved.
        </p>
      </div>
    </footer >
  );
}