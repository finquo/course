import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finquo Junior | Recorded financial literacy courses for Grade 4 to 12",
  description:
    "Recorded financial literacy courses for Grade 4 to 12 in English or Malayalam. Short video lessons, a quiz after every module, a parent report and a certificate. One-time price: ₹11,950 incl. GST.",
  openGraph: {
    title: "Finquo Junior | Recorded financial literacy courses for Grade 4 to 12",
    description:
      "Short video lessons, a quiz after every module and a certificate. English or Malayalam. ₹11,950 incl. GST.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Noto+Sans+Malayalam:wght@400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
