import type { Metadata } from "next";
import "./globals.css";
import { OrderProvider } from "@/components/OrderProvider";

export const metadata: Metadata = {
  title: "ELÓURA — Inspired by the world, curated for you.",
  description:
    "The All Day Table, The Indian Kitchen, Specialty Coffee & Matcha Atelier — online ordering, table reservations, and curated evenings at ELÓURA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-limestone text-espresso antialiased selection:bg-terracotta selection:text-cream"
      >
        <OrderProvider>{children}</OrderProvider>
      </body>
    </html>
  );
}
