"use client"; // ← Important pour pouvoir utiliser useState et useEffect

import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import Loader from "../components/Loader"; // ton composant loader

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simule un chargement initial
    const timer = setTimeout(() => setLoading(false), 1500); // 1.5s
    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="fr" data-theme="light">
      <body className={`${poppins.variable} antialiased font-sans`}>
        {loading ? (
          <Loader /> // Affiche le loader
        ) : (
          <>
            <Navbar />
            <main>{children}</main>
          </>
        )}
      </body>
    </html>
  );
}
