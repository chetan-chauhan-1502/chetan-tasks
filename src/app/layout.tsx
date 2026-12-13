import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Providers } from "@/components/providers";
import { InitialLoader } from "@/components/initial-loader";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Chetan Tasks",
  description: "Track tasks and bugs with estimated and completed hours.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={GeistSans.variable}>
      <body className="min-h-screen pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] font-sans">
        <InitialLoader />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Providers>
            <SiteHeader />
            <main className="mx-auto max-w-[1180px] px-3 pb-14 pt-5 sm:px-4">{children}</main>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
