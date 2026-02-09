// layout.tsx - Server Component
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

// Metadata global pour SEO
export const metadata = {
  title: "C2I - Communication, Informatique et Immobilier",
  description:
    "C2I accompagne les entreprises, entrepreneurs et particuliers avec des solutions modernes en communication, informatique et immobilier.",
  keywords: "C2I, communication, informatique, immobilier, solutions digitales, transformation digitale",
  authors: [{ name: "C2I", url: "https://c2i.com" }],
  openGraph: {
    title: "C2I - Communication, Informatique et Immobilier",
    description:
      "C2I accompagne les entreprises, entrepreneurs et particuliers avec des solutions modernes en communication, informatique et immobilier.",
    url: "https://c2i.com",
    siteName: "C2I",
    images: [
      {
        url: "/images/Logo C2I .png",
        width: 800,
        height: 600,
        alt: "Logo C2I",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "C2I - Communication, Informatique et Immobilier",
    description:
      "C2I accompagne les entreprises, entrepreneurs et particuliers avec des solutions modernes en communication, informatique et immobilier.",
    images: ["/images/Logo C2I .png"],
    creator: "@C2I",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="light">
      <body className={`${poppins.variable} antialiased font-sans`}>
        {/* Navbar sur toutes les pages */}
        <Navbar />
        
        {/* Contenu principal */}
        <main>{children}</main>
      </body>
    </html>
  );
}
