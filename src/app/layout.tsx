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
      <body
        suppressHydrationWarning
        className="bg-limestone text-espresso antialiased selection:bg-terracotta selection:text-cream"
      >
        <OrderProvider>{children}</OrderProvider>
      </body>
    </html>
  );
}
