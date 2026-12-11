import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center w-full h-[375px] sm:h-[400px] md:h-[500px] lg:h-[738px] xl:h-[750px] 2xl:h-[820px] overflow-hidden">

      <div
      className="absolute inset-0 bg-[#AF4B1B] opacity-20 [mask-image:url('/assets/administrasi/Background.webp')] [-webkit-mask-image:url('/assets/administrasi/Background.webp')] [mask-size:cover] [mask-position:center] [mask-repeat:no-repeat]"
      />


      {/* Overlay Warna Cokelat - elemen sendiri */}
      <div className="absolute inset-0 bg-[#945739]/10 backdrop-blur-[15px] lg:backdrop-blur-[20px]" /> 

     
      

      {/* Konten */}
      <div className="relative z-10 flex flex-col items-center mt-[100px] lg:mt-[182px] lg:gap-[60px] text-center font-[Poppins] text-[#FCFEFF]">
        <h1 className="flex flex-col text-[20px] md:text-[50px] lg:text-[70px] font-bold h-[136px] lg:h-[315px]">
          <span className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            Portal Layanan Administrasi
          </span>
          <span className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">&</span>
          <span className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            Kemahasiswaan
          </span>
        </h1>

        <div className="w-[300px] lg:w-[919px] text-center text-[#FCFEFF] font-semibold text-[15px] md:text-[16px] lg:text-[24px]">
          <p className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            Temukan alur pengajuan surat, panduan administrasi, dan berbagai informasi layanan kemahasiswaan dalam satu pintu.
          </p>
        </div>
      </div>
    </section>
  );
}