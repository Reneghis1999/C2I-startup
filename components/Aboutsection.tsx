"use client";

export default function AboutSection() {
  return (
    <section
      id="apropos"
      className="relative min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-16 bg-white scroll-mt-24"
    >
      {/* Côté gauche : titre + élément visuel */}
      <div className="flex-1 flex flex-col items-center justify-center mb-10 md:mb-0">
        <h2 className="text-4xl md:text-6xl font-bold text-gray-900 text-center uppercase leading-tight">
          Notre mission et expertise
        </h2>

        <div className="mt-6 w-24 h-2 bg-[#cfb20a] rounded-full"></div>
      </div>

      {/* Côté droit : texte amélioré */}
      <div className="flex-1 flex items-center justify-center relative">
        
        {/* Fond flou maîtrisé */}
        <div className="absolute w-[90%] max-w-2xl h-[70%] bg-yellow-400/20 rounded-3xl blur-3xl -z-10"></div>

        <div className="max-w-2xl px-4 md:px-0">
          <p className="text-lg md:text-xl lg:text-2xl text-gray-800 leading-relaxed text-left">
            Chez <strong>C2I</strong>, nous concevons et déployons des solutions innovantes en 
            <span className="text-[#cfb20a] font-semibold"> communication</span>, 
            <span className="text-[#cfb20a] font-semibold"> informatique</span> et 
            <span className="text-[#cfb20a] font-semibold"> immobilier</span>.
          </p>

          <p className="mt-6 text-lg md:text-xl lg:text-2xl text-gray-800 leading-relaxed text-left">
            Nous accompagnons les entreprises, entrepreneurs et particuliers dans leur transformation digitale et leur croissance en proposant des solutions 
            <span className="text-[#cfb20a] font-semibold"> efficaces</span>, 
            <span className="text-[#cfb20a] font-semibold"> modernes</span> et 
            <span className="text-[#cfb20a] font-semibold"> adaptées au marché local</span>.
          </p>

          <p className="mt-6 text-lg md:text-xl lg:text-2xl text-gray-800 leading-relaxed text-left">
            Notre ambition est de connecter vos objectifs métier aux opportunités offertes par 
            <span className="text-[#cfb20a] font-semibold"> la technologie</span> et 
            <span className="text-[#cfb20a] font-semibold"> l’innovation</span>.
          </p>
        </div>

      </div>
    </section>
  );
}
