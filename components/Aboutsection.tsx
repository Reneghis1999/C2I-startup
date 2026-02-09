"use client";

export default function AboutSection() {
  return (
    <section
      id="apropos"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-16 bg-white scroll-mt-24"
    >
      {/* Côté gauche : titre + élément visuel */}
      <div className="flex-1 flex flex-col items-center justify-center mb-10 md:mb-0">
        <h2 className="text-4xl md:text-6xl font-bold text-gray-900 text-center uppercase leading-tight">
          Notre mission et expertise
        </h2>

        {/* Élément visuel vert sombre */}
        <div className="mt-6 w-24 h-2 bg-[#013220] rounded-full"></div>
      </div>

      {/* Côté droit : texte contextualisé C2I */}
      <div className="flex-1 flex items-center justify-center">
        <p className="text-lg md:text-2xl lg:text-3xl text-gray-700 text-center leading-snug max-w-xl">
          Chez <strong>C2I</strong>, nous concevons et déployons des solutions innovantes en communication, informatique et immobilier pour accompagner les entreprises, entrepreneurs et particuliers dans leur transformation digitale et leur croissance. 
          Notre mission est de créer des solutions efficaces, modernes et adaptées au marché local, tout en connectant vos objectifs métier aux opportunités offertes par la technologie et l’innovation.
        </p>
      </div>
    </section>
  );
}
