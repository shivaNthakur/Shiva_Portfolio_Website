import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./provider";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Shiva Jadaun | AI/ML and Backend Portfolio",
  description:
    "Portfolio of Shiva Jadaun, a B.Tech Electrical Engineering student at MNNIT Allahabad building AI and backend systems. Projects include CogniGuard, MicroSOC and AtomQuest.",
  authors: [{ name: "Shiva Jadaun" }],
};

// TODO: Set metadataBase after deployment.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000319" },
    { media: "(prefers-color-scheme: light)", color: "#F2F5F9" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${ibmPlexMono.variable} antialiased bg-[var(--bg)] text-[var(--ink)] transition-colors duration-200`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
