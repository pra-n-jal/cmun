import "./globals.css";
import { BP } from "@/lib/basePath";

export const metadata = {
  title: "Convival '27 · New Delhi",
  description:
    "Convival '27: a two-day in-person diplomatic and parliamentary conclave in New Delhi (Venue TBA). 8 chambers, 500 seats, bilingual EN/HI parliament, T-15 mock clinics, and an audited 80/20 rubric.",
  icons: { icon: `${BP}/logo.png` },
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200..900&family=Syne:wght@600;700;800&family=UnifrakturCook:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
