import type { Metadata } from "next";
import { Caveat, Inter, Manrope, Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://nudgeadvisors.com"),
  title: "Nudge Advisors | Expertise, Data and Technology That Drive Results",
  description:
    "Nudge Advisors connects business expertise, data, AI, automation, and custom technology to uncover opportunities and build systems that create measurable results.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nudge Advisors | Expertise, Data and Technology That Drive Results",
    description:
      "Nudge Advisors connects business expertise, data, AI, automation, and custom technology to uncover opportunities and build systems that create measurable results.",
    url: "https://nudgeadvisors.com",
    siteName: "Nudge Advisors",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nudge Advisors | Expertise, Data and Technology That Drive Results",
    description:
      "Nudge Advisors connects business expertise, data, AI, automation, and custom technology to uncover opportunities and build systems that create measurable results.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Nudge Advisors",
    url: "https://nudgeadvisors.com",
    email: "hello@nudge.team",
    description:
      "Nudge Advisors connects business expertise, data, AI, automation, and custom technology to uncover opportunities and build systems that create measurable results.",
  };

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${sora.variable} ${manrope.variable} ${caveat.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
      </body>
    </html>
  );
}
