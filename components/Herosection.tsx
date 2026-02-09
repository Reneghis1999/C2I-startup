"use client";

import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row justify-center items-center px-6 md:px-16 bg-gradient-to-b from-white to-gray-100 pt-20 md:pt-0">
      
      {/* Texte à gauche */}
      <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left md:pr-8 space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 uppercase leading-snug">
          Des solutions intelligentes <br /> en communication, informatique et immobilier
        </h1>

        <p className="text-gray-700 text-lg md:text-xl max-w-xl uppercase">
          C2I accompagne les entreprises, entrepreneurs et particuliers avec des solutions modernes,
          efficaces et adaptées au marché local.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <Link href="#contact">
            <button className="bg-[#013220] text-white px-6 py-3 rounded-md text-lg hover:bg-[#011a10] transition-colors uppercase cursor-pointer">
              Voir nos réalisations
            </button>
          </Link>

          <Link href="#contact">
            <button className="bg-gray-200 text-gray-900 px-6 py-3 rounded-md text-lg hover:bg-gray-300 transition-colors uppercase cursor-pointer">
              Nous contacter
            </button>
          </Link>
        </div>
      </div>

      {/* Logo à droite */}
      <div className="flex-1 flex justify-center items-center mt-10 md:mt-0">
        <div className="w-[200px] h-[200px] md:w-[380px] md:h-[380px]">
          <Image
            src="/images/Logo C2I .png"
            alt="Logo C2I"
            width={380}
            height={380}
            className="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
