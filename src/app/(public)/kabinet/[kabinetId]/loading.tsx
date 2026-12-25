"use client";

import { useParams } from "next/navigation";
import { ShellLayer } from "@/components/layout/shellLayer";
import KabinetPageSkeleton from "@/features/kabinet/components/kabinetSkeleton";
import { ThemeProvider } from "@/features/kabinet/components/themeProvider";
import { get_kabinet_theme } from "@/lib/theme/kabinetTheme";

export default function KabinetLoading() {
  const params = useParams();
  const kabinetId = Number(params.kabinetId);

  return (
    <ThemeProvider theme={get_kabinet_theme(kabinetId)}>
      <ShellLayer backgroundColor="var(--kabinet-bg)">
        <KabinetPageSkeleton />
      </ShellLayer>
    </ThemeProvider>
  );
}
