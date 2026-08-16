import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ajay Singh Rathore — Software Engineer",
  description:
    "A proof-led portfolio for Ajay Singh Rathore, a Flutter engineer shipping mobile products from screen to server.",
  themeColor: "#f6f2eb",
  openGraph: {
    title: "Ajay Singh Rathore — Software Engineer",
    description:
      "The Flutter engineer whose portfolio hot-reloads itself — backed by a live Android nutrition product.",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Ajay Singh Rathore — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajay Singh Rathore — Software Engineer",
    description: "The Flutter engineer whose portfolio hot-reloads itself — backed by a live Android nutrition product.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
