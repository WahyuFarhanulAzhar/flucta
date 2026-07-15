import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const siteUrl = "https://flucta.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Flucta — Life after GPUs",
    template: "%s · Flucta",
  },
  description:
    "AI inference is a memory-reading problem, not a compute problem. Flucta builds probabilistic inference — algorithms co-designed with silicon that read up to 7.5× less memory today, on a path to 100× intelligence per watt.",
  keywords: [
    "Flucta",
    "AI inference",
    "probabilistic computing",
    "stochastic processing unit",
    "SPU",
    "memory bandwidth",
    "KV cache",
    "attention sampling",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Flucta",
    title: "Flucta — Life after GPUs",
    description:
      "Where noise becomes signal. Read up to 7.5× less memory today, on a path to 100× intelligence per watt.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Flucta — Life after GPUs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flucta — Life after GPUs",
    description: "AI inference is a memory-reading problem, not a compute problem.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  themeColor: "#f4f8fc",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Flucta",
      url: siteUrl,
      logo: `${siteUrl}/apple-icon.png`,
      email: "founders@flucta.ai",
      description:
        "Flucta builds probabilistic inference — algorithms co-designed with silicon that read up to 7.5× less memory today, on a path to 100× intelligence per watt.",
      foundingLocation: {
        "@type": "Place",
        name: "Bay Area, California",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Flucta — Life after GPUs",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        <script
          // Gates the pre-animation hidden state so content stays visible without JS.
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('has-js')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
