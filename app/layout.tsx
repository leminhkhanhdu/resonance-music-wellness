import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resonance",
  description: "Music wellness sessions for focus, rest, mood balance, and daily mindfulness.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="grain overflow-x-hidden antialiased">{children}</body>
    </html>
  );
}
