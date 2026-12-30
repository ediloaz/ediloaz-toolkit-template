import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ediloaz Toolkit",
  description:
    "Plantilla para crear herramientas web rápidas, accesibles y fáciles de mantener.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CR">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
