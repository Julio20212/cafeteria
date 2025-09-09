import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Cafeteria",
  description: "Cafe tagline here",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
