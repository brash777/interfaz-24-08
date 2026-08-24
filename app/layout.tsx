import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "App Store — Vision UI",
  description: "Interfaz glassmorphism estilo Apple Vision Pro",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-black overflow-hidden">{children}</body>
    </html>
  );
}
