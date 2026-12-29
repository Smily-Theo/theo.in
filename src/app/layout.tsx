import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { portfolio } from "@/data/portfolio";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-display",
  display: "swap",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const title = "Theo A — Full-Stack Developer & Founder of InviteKart";
const description =
  "Personal portfolio of Theo A, Computer Science Engineering student at PSNA College of Engineering and Technology, Dindigul. Full-stack web applications, AI tools, and InviteKart.";

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: portfolio.siteUrl,
    siteName: "Theo A",
    type: "website",
    images: [{ url: portfolio.photo, width: 1200, height: 630, alt: "Theo A — Full-Stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [portfolio.photo],
  },
};

// Runs before first paint so there is no flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      data-theme="dark"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
