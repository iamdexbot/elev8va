import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "ELEV8 VA – Real Estate Virtual Assistance",
    template: "%s | ELEV8 VA",
  },
  description:
    "Let Digital Rendering and Virtual Assistance Elevate Your Success. Professional virtual assistance and cinematic property rendering for real estate agents worldwide.",
  keywords: [
    "real estate virtual assistant",
    "property video rendering",
    "real estate VA",
    "listing management",
    "transaction coordination",
    "real estate marketing",
  ],
  authors: [{ name: "ELEV8 VA" }],
  openGraph: {
    title: "ELEV8 VA – Real Estate Virtual Assistance",
    description:
      "Professional virtual assistance and digital rendering for real estate professionals globally.",
    url: "https://elev8va.com",
    siteName: "ELEV8 VA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ELEV8 VA – Real Estate Virtual Assistance",
    description:
      "Professional virtual assistance and digital rendering for real estate professionals globally.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-body">{children}</body>
    </html>
  );
}
