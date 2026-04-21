import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IRAH — Institut de Recherche Archéologique et Historique",
  description:
    "Faire progresser la connaissance humaine par la recherche archéologique et historique.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
