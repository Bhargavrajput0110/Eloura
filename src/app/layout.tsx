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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap"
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
