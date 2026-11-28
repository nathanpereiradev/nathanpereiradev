import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo_Narrow, Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ui } from "@/data";
import { ViewCursor } from "@/components/cursor/ViewCursor";
import { FooterReachOut } from "@/components/layout/FooterReachOut";
import { Navbar } from "@/components/layout/Navbar";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { TransitionProvider } from "@/components/transition/TransitionProvider";
import { publicAsset } from "@/lib/assets";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

/** Condensada: só para numerais mega (`font-numeral`). */
const archivoNarrow = Archivo_Narrow({
  variable: "--font-archivo-narrow",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Resolvido no build: sem foto real em public/, o retrato usa o avatar ilustrado.
const portraitPhoto = publicAsset(ui.portrait.photo);

export const metadata: Metadata = {
  metadataBase: new URL("https://nathanpereiradev.com.br"),
  title: "Nathan Pereira | Mobile & FullStack Developer",
  description:
    "Desenvolvedor Mobile & FullStack com 5+ anos em projetos bancários e corporativos. Sites, sistemas web e aplicativos Android e iOS.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} ${archivoNarrow.variable} antialiased`}
    >
      <body id="top" className="min-h-dvh bg-bg text-fg">
        <LocaleProvider>
          <TransitionProvider>
            <Navbar />
            {children}
            <FooterReachOut photoSrc={portraitPhoto} />
            <ViewCursor />
          </TransitionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
