import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nidus | Tu espacio estudiantil",
  description: "Tu guía universitaria para vivir y conectar en Mérida.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
