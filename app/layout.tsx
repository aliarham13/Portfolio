// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Using Inter for a clean, modern, readable aesthetic
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ali Arham Mujahid | Software Engineer",
  description: "Portfolio of Ali Arham Mujahid, showcasing full-stack development, mobile apps, and creative projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        {/* We will render our page content here */}
        {children}
      </body>
    </html>
  );
}