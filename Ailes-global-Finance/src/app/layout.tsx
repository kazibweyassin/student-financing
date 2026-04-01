import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ailes Global Finance - Student Financing",
  description: "Student financing solutions for aspiring professionals",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
