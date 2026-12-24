import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, DM_Mono, Geist } from "next/font/google";
import "./globals.css";

// The studio pages are set in Geist, self-hosted by next/font: no request to
// Google at runtime and no swap when the loading screen lifts.
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// Only the older components use these three, so they are not preloaded.
const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  preload: false,
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  preload: false,
});

const dmMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Synaptica – Websites und KI-Produktbilder für den Mittelstand",
  description:
    "Synaptica gestaltet moderne, animierte Websites und KI-Produktbilder für kleine und mittlere Unternehmen. Der erste Entwurf Ihrer Homepage ist kostenlos.",
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f7fd",
};

/**
 * Runs before first paint. It restores the saved language, marks the document
 * as script-capable (the loader and the hero reveal depend on that class), and
 * arms a failsafe so the page is revealed even if the main bundle never runs.
 */
const bootScript = `(function(){var d=document.documentElement;try{var l=localStorage.getItem('synaptica-lang');if(l==='en'||l==='de'){d.lang=l}}catch(e){}d.classList.add('js');setTimeout(function(){d.setAttribute('data-ready','')},4000)})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The font variables sit on <html> so the :root tokens in globals.css can use them.
    <html
      lang="de"
      className={`${geist.variable} ${inter.variable} ${playfair.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`#loader{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
