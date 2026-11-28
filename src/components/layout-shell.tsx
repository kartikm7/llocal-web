"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer, FooterLayout } from "@/components/footer";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isKratos = pathname?.startsWith("/kratos");

  return (
    <>
      {!isKratos && <Navbar />}
      {children}
      {!isKratos && <Footer />}
    </>
  );
}
