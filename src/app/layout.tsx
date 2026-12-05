import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "India's #1 One-on-One Online Tutoring Platform | HomeGuru",
  description:
    "Learn anything 1 on 1 with verified expert tutors. 100+ subjects, all boards (CBSE, ICSE, IB, IGCSE), competitive exams, languages & skills. Book a free demo today.",
  authors: [{ name: "Navchetna Technologies" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/hg.png", type: "image/png" },
      { url: "/hg.png", sizes: "32x32", type: "image/png" },
      { url: "/hg.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/hg.png",
  },
  openGraph: {
    type: "website",
    url: "https://www.homeguruworld.com/",
    title: "India's #1 One-on-One Online Tutoring Platform | HomeGuru",
    description:
      "Learn anything 1 on 1 with verified expert tutors. 100+ subjects, all boards (CBSE, ICSE, IB, IGCSE), competitive exams, languages & skills. Book a free demo today.",
    images: [
      {
        url: "https://www.homeguruworld.com/hg.png",
        width: 1200,
        height: 630,
        alt: "HomeGuru - Learn Anything 1 on 1 With the Right Tutor",
      },
    ],
    siteName: "HomeGuru",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    site: "@homeguruworld",
    title: "India's #1 One-on-One Online Tutoring Platform | HomeGuru",
    description:
      "Learn anything 1 on 1 with verified expert tutors. 100+ subjects, all boards (CBSE, ICSE, IB, IGCSE), competitive exams, languages & skills. Book a free demo today.",
    images: ["https://www.homeguruworld.com/hg.png"],
  },
  alternates: {
    canonical: "https://www.homeguruworld.com/",
    languages: {
      "en-IN": "https://www.homeguruworld.com/",
      "x-default": "https://www.homeguruworld.com/",
    },
  },
  applicationName: "HomeGuru",
  appleWebApp: {
    capable: true,
    title: "HomeGuru",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#F97316",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ scrollBehavior: "smooth" }} suppressHydrationWarning>
      <head>
        <link rel="preload" href="/desktop.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/phone.png" as="image" fetchPriority="high" />
        <link
          rel="preload"
          href="/fonts/MatterRegular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/MatterMedium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/MatterSemiBold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/SeasonMix-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/SeasonMix-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/lp.css" />
      </head>
      <body className="flex flex-col min-h-screen" suppressHydrationWarning>{children}</body>
    </html>
  );
}
