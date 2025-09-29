import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CandelaSoft Autenticación",
  description: "Pantalla de autenticación inspirada en el diseño proporcionado",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
