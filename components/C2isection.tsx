"use client";

import Image from "next/image";
import { DollarSign, Lightbulb, BookOpen, Layers } from "lucide-react";

export default function C2ISection() {
  return (
    <section className="w-full">
      {/* Trait fin noir en haut */}
      <div className="border-t border-black"></div>

      {/* Bandeau principal transformé en badge */}
      <div className="flex justify-center bg-white py-8">
        <div className="flex items-center bg-gray-900 text-white rounded-full px-6 py-3 shadow-lg max-w-4xl w-full md:w-auto">
          {/* Texte */}
          <h2 className="text-lg md:text-2xl font-semibold mr-6">
            Un partenaire de confiance pour vos projets numériques
          </h2>

          {/* Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/images/Logo C2I .png"
              alt="Logo C2I"
              width={80}
              height={80}
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* Section avantages sur fond blanc */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12 text-black">
          {/* Item 1 */}
          <div className="flex flex-col items-center text-center">
            <DollarSign size={40} className="text-[#cfb20a] mb-4" />
            <h3 className="text-xl font-semibold mb-2">Rentabilité</h3>
            <p className="text-gray-700">
              Nous proposons des solutions numériques abordables qui vous aident à réduire les coûts et améliorer vos résultats.
            </p>
          </div>

          {/* Item 2 */}
          <div className="flex flex-col items-center text-center">
            <Lightbulb size={40} className="text-[#cfb20a] mb-4" />
            <h3 className="text-xl font-semibold mb-2">Technologie innovante</h3>
            <p className="text-gray-700">
              Nos solutions innovantes vous permettent de garder une longueur d’avance sur la concurrence.
            </p>
          </div>

          {/* Item 3 */}
          <div className="flex flex-col items-center text-center">
            <BookOpen size={40} className="text-[#cfb20a] mb-4" />
            <h3 className="text-xl font-semibold mb-2">Expertise 360°</h3>
            <p className="text-gray-700">
              Nous concevons des solutions numériques adaptées à tous les enjeux, du quotidien aux projets complexes.
            </p>
          </div>

          {/* Item 4 */}
          <div className="flex flex-col items-center text-center">
            <Layers size={40} className="text-[#cfb20a] mb-4" />
            <h3 className="text-xl font-semibold mb-2">Évolutivité</h3>
            <p className="text-gray-700">
              Nos solutions sont évolutives et peuvent s’adapter à la croissance de votre entreprise.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
