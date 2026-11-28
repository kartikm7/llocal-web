import { ThemeProvider as KratosThemeProvider } from "@/components/kratos-theme-provider"
import { KratosNavbar } from "@/components/kratos-navbar"

export default function KratosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <KratosThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <div className="font-googleSansCode">
        <KratosNavbar />
        {children}
      </div>
    </KratosThemeProvider>
  )
}
