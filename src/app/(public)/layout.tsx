"use client";
import { NavigationBar, SiteFooter } from "@/components/layout";
import { NavbarThemeProvider, navItems } from "@/features/navigation";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { Children } from "react";

import { usePathname } from "next/navigation";

interface PublicLayoutProps {
  children: React.ReactNode
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  const queryClient = new QueryClient();

  const pathname = usePathname();
  const isAdministrasi = pathname.startsWith("/administrasi");

  return (
    <QueryClientProvider client={queryClient}>
      <div className="overflow-clip" suppressHydrationWarning>
        <NavbarThemeProvider>
          <NavigationBar />
          <main className="flex flex-col min-h-screen overflow-visible">
            <div className="relative flex-1">
              {children}
            </div>
          </main>
          {!isAdministrasi && <SiteFooter />}
          {/* <SiteFooter /> */}
        </NavbarThemeProvider>
      </div>
    </QueryClientProvider>
  )
}
