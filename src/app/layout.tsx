import type { Metadata } from "next";
import "./globals.css";
import { Plus_Jakarta_Sans, Poppins, Inter, Epilogue } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-inter",
  display: "swap",
});

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-epilogue-src",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Himpunan Mahasiswa Sistem Informasi UPNVYK",
    template: "%s | HIMASISFO UPNVYK",
  },
  description:
    "Website resmi Himpunan Mahasiswa Sistem Informasi UPN Veteran Yogyakarta (HIMASISFO UPNVYK). Informasi kepengurusan, program kerja, kegiatan, dan perkembangan mahasiswa Sistem Informasi UPNVYK.",

  keywords: [
    "UPNVYK",
    "UPN Veteran Yogyakarta",
    "UPN Yogyakarta",
    "Sistem Informasi UPNVYK",
    "Mahasiswa Sistem Informasi UPNVYK",
    "Himpunan Mahasiswa Sistem Informasi",
    "HIMASISFO UPNVYK",
    "SI UPNVYK",
    "Organisasi Mahasiswa UPN Yogyakarta",
    "Himpunan SI UPNVYK",
  ],

  authors: [
    { name: "Himpunan Mahasiswa Sistem Informasi UPNVYK" },
  ],

  creator: "HIMASISFO UPNVYK",
  publisher: "Himpunan Mahasiswa Sistem Informasi UPN Veteran Yogyakarta",

  metadataBase: new URL("https://himasisfoupnvyk.com"),

  openGraph: {
    title: "Himpunan Mahasiswa Sistem Informasi UPNVYK",
    description:
      "Website resmi HIMASISFO UPN Veteran Yogyakarta. Informasi organisasi, program kerja, dan kegiatan mahasiswa Sistem Informasi UPNVYK.",
    url: "https://himasisfoupnvyk.com",
    siteName: "HIMASISFO UPNVYK",
    locale: "id_ID",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "HIMASISFO UPNVYK",
    description:
      "Website resmi Himpunan Mahasiswa Sistem Informasi UPN Veteran Yogyakarta.",
  },

  robots: {
    index: true,
    follow: true,
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${poppins.variable} ${inter.variable} ${epilogue.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link href="https://fonts.cdnfonts.com/css/coolvetica-2" rel="stylesheet" />
      </head>
      <body className="min-h-screen scrollbar scrollbar-lg scrollbar-thumb-[#AFAFAF] scrollbar-track-scrollbar-track">
        {children}
      </body >
    </ html >
  );
}
