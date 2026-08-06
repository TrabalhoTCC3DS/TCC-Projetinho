import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Demether | Doar transforma",
  description: "Plataforma que conecta doadores de alimentos a organizações sociais.",
  other: { "codex-preview": "development" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
