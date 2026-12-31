"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useNavbarTheme } from "@/features/navigation";
import { useDepartemenDetail } from "@/features/kabinet/hooks/useDepartemen";
import {
  ThemeProvider,
  DepartemenHeroSection,
  DepartemenFilosofiSection,
  TentangDepartemenSection,
  StaffSection,
  WaveDivider,
} from "@/features/kabinet";
import { Spinner } from "@/components/ui/spinner";
import { ShellLayer } from "@/components/layout/shellLayer";
import { get_kabinet_theme } from "@/lib/theme/kabinetTheme";

export default function Departemenpage() {
  const params = useParams();
  const kabinet_id = Number(params.kabinetId);
  const dept_id = params.deptId as string;
  const { set_theme, reset_theme } = useNavbarTheme();

  const { detailData: detail_data, isLoading, isError } = useDepartemenDetail(dept_id);

  useEffect(() => {
    set_theme(get_kabinet_theme(kabinet_id));
    return () => reset_theme();
  }, [kabinet_id, set_theme, reset_theme]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="size-12" />
      </div>
    );
  }

  if (isError || !detail_data) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-center">
        <h1 className="text-md md:text-xl font-bold text-gray-800">
          Data Departemen Tidak Ditemukan
        </h1>
      </div>
    );
  }

  const { info, proker, anggota } = detail_data;

  return (
    <ThemeProvider theme={get_kabinet_theme(kabinet_id)}>
      <ShellLayer backgroundColor="var(--kabinet-bg)">
        {/* ini buat ngecek doang ges */}
        {/* 
        <h1 className="py-24 text-center text-2xl font-bold">
          {info.nama_departemen}
        </h1> 
        */}
        <div aria-hidden className="relative z-20 h-0">
          <WaveDivider className="absolute inset-x-0 top-4 -translate-y-1/2 lg:top-16" />
        </div>
        <div aria-hidden className="relative z-20 h-0">
          <WaveDivider className="absolute inset-x-0 top-4 -translate-y-1/2 lg:top-16" />
        </div>
        <DepartemenHeroSection data={info} />
        <DepartemenFilosofiSection data={info} />
        <WaveDivider className="relative z-20 -my-[27%]" />
        <TentangDepartemenSection data={info} proker={proker} />
        <WaveDivider className="relative z-20 -my-[27%]" />
        <StaffSection
          data={anggota}
          namaDepartemen={info.nama_departemen}
          logoDepartemen={info.logo_departemen}
        />
      </ShellLayer>
    </ThemeProvider>
  );
}
