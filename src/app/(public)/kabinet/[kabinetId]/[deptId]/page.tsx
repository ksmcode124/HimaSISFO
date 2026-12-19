"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useNavbarTheme } from "@/features/navigation";
import { useKabinetDisplay } from "@/features/kabinet/hooks/useKabinet";
import { Spinner } from "@/components/ui/spinner";
import {
  ThemeProvider,
  KabinetHeroSection,
  ProfileKabinetSection,
  FilosofiSection,
  TentangKabinetSection,
  IntiHimpunanSection,
  DepartemenListSection,
} from "@/features/kabinet";
import { ShellLayer } from "@/components/layout/shellLayer";
import { get_kabinet_theme } from "@/lib/theme/kabinetTheme";

export default function page() {
  const params = useParams();
  const kabinetId = params.kabinetId as string;
  const { set_theme, reset_theme } = useNavbarTheme();

  const { displayData, isLoading, isError } = useKabinetDisplay(kabinetId);

  useEffect(() => {
    if (!displayData) return;
    set_theme(get_kabinet_theme(displayData.currentKabinet.id));
    return () => reset_theme();
  }, [displayData, set_theme, reset_theme]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="size-12" />
      </div>
    );
  }

  if (isError || !displayData) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-center">
        <h1 className="text-md md:text-xl font-bold text-gray-800">
          Data Departemen Tidak Ditemukan
        </h1>
      </div>
    );
  }

  const { currentKabinet, kabinetList, departemenList } = displayData;
  const theme = get_kabinet_theme(currentKabinet.id);

  return (
    <ThemeProvider theme={theme}>
      <ShellLayer backgroundColor="var(--kabinet-bg)">
        <KabinetHeroSection
          currentKabinet={currentKabinet}
          kabinetList={kabinetList}
        />
        <ProfileKabinetSection data={currentKabinet} />
        <FilosofiSection data={currentKabinet} />
        <TentangKabinetSection data={currentKabinet} />
        <IntiHimpunanSection data={currentKabinet.departemenInti} />
        <DepartemenListSection
          kabinetId={String(currentKabinet.id)}
          data={departemenList}
        />
      </ShellLayer>
    </ThemeProvider>
  );
}
