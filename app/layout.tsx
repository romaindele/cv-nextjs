import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Romain Delelis — CV",
  description:
    "CV de Romain Delelis, étudiant en BUT Informatique (IUT de Lens), recherche de stage de 14 semaines.",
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
