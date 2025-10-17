// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Davi Franco | Full-Stack Developer",
  description: "Portfolio de Davi Franco - Full-Stack Engineer & UX Architect",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={inter.className}>
        <div className="min-h-screen w-full bg-gradient-to-br from-zinc-950 via-black to-zinc-900">
          {children}

          <Toaster position="top-right" />
        </div>
      </body>
    </html>
  );
}
