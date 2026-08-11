import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitLance | Explainable freelance matching",
  description: "Find the right freelancer with evidence, not guesswork."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
