import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Natchapoom Chuaythong — Biomedical Engineering Portfolio",
  description: "Portfolio of Natchapoom Chuaythong, a biomedical engineering student building practical healthcare technology.",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
