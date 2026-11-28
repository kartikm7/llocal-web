import type { Metadata } from "next";
import { Google_Sans_Code, Libre_Baskerville, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LayoutShell } from "@/components/layout-shell";
import { Analytics } from "@vercel/analytics/react"

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"]
});

const libre = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-libre",
  style: ["normal", "italic"]
})

const code = Google_Sans_Code({
  subsets: ["latin"],
  variable: "--font-google-sans-code",
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"]
});



export const metadata: Metadata = {
  title: "LLocal",
  description: "An application to utilize locally hosted LLM's",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${libre.variable} ${poppins.variable} ${code.variable} `}>
      <body className={`font-poppins`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LayoutShell>{children}</LayoutShell>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
