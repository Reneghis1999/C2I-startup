"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const slides = [
  { src: "/images/Logo C2I .png", alt: "Logo C2I" },
  { src: "/images/comm1.jpg", alt: "Communication" },
  { src: "/images/info1.jpg", alt: "Informatique" },
  { src: "/images/immo1.jpg", alt: "Immobilier" },
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col md:flex-row justify-center items-center px-6 md:px-16 bg-gradient-to-b from-white to-gray-100">
      
      {/* Texte à gauche */}
      <div className="flex-1 flex flex-col justify-center items-start text-left md:pr-8">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 uppercase">
          Des solutions intelligentes <br /> en communication, informatique et immobilier
        </h1>

        <p className="text-gray-700 text-lg md:text-xl max-w-xl mb-10 uppercase">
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

      {/* Slider à droite */}
      <div className="flex-1 flex justify-center items-center mt-10 md:mt-0">
        <div className="overflow-hidden w-[320px] h-[320px] md:w-[380px] md:h-[380px]">
          
          <div
            className="flex h-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div
                key={i}
                className="min-w-full h-full flex justify-center items-center"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={380}
                  height={380}
                  className="object-contain"
                  priority
                />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
