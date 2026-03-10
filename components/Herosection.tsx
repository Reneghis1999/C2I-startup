"use client";

import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row justify-between items-center px-6 md:px-16 bg-white pt-20 relative">

      {/* Texte + contenu gauche */}
      <div className="flex-1 flex flex-col justify-center items-start text-left space-y-6 z-10 relative">

        <h1 className="text-4xl md:text-6xl font-bold text-black uppercase leading-snug">
          Des solutions intelligentes <br /> en communication, informatique et immobilier
        </h1>

        <p className="text-gray-700 text-lg md:text-xl max-w-xl uppercase">
          C2I accompagne les entreprises, entrepreneurs et particuliers avec des solutions modernes,
          efficaces et adaptées au marché local.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <Link href="#services">
            <button className="bg-[#013220] text-white px-6 py-3 rounded-md text-lg hover:bg-[#011a10] transition-colors uppercase cursor-pointer">
              Nos services
            </button>
          </Link>

          <Link href="#contact">
            <button className="bg-gray-200 text-gray-900 px-6 py-3 rounded-md text-lg hover:bg-gray-300 transition-colors uppercase cursor-pointer">
              Nous contacter
            </button>
          </Link>
        </div>

        {/* Image miniature MOBILE */}
        <div className="w-full mt-8 md:hidden">
          <div
            className="w-full h-64 bg-cover bg-top rounded-2xl shadow-lg"
            style={{
              backgroundImage: "url('/images/heroimage.png')",
            }}
          ></div>
        </div>
      </div>

      {/* Image DESKTOP */}
      <div className="hidden md:flex flex-1 relative h-[600px]">
        <div
          className="absolute inset-0 bg-cover bg-center rounded-l-3xl"
          style={{
            backgroundImage: "url('/images/heroimage.png')",
          }}
        ></div>

        {/* Overlay léger */}
        <div className="absolute inset-0 bg-gradient-to-l from-white/90 to-transparent rounded-l-3xl"></div>
      </div>

      {/* Trait fin sous le contenu */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center">
        <div className="w-[calc(100%-6rem)] border-b border-gray-200"></div>
      </div>

    </section>
  );
}
