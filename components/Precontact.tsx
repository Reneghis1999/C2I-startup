"use client";

export default function ContactSection() {
  return (
    <>
      {/* Titre hors du fond vert */}
      <div className="text-center px-6 md:px-16 py-16">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase leading-tight">
          AVEZ-VOUS BESOIN D'UN PROJET ? Contactez-nous !!
        </h2>
      </div>

      {/* Section verte */}
      <section
        className="min-h-screen flex flex-col items-center justify-center px-6 md:px-16 bg-[#011a10] text-white scroll-mt-24"
      >
        <div className="flex flex-col items-center justify-center max-w-4xl text-center space-y-8">
          <p className="text-lg md:text-xl lg:text-2xl leading-relaxed">
            <strong>Notre vision :</strong> Accompagner les entreprises dans leur transformation digitale en communication, informatique et immobilier, et contribuer à leur croissance durable et locale.
          </p>

          <p className="text-lg md:text-xl lg:text-2xl leading-relaxed">
            Chez <strong>C2I</strong>, nous développons des solutions innovantes qui permettent à nos clients de se concentrer sur leur cœur de métier, tout en bénéficiant d'une <strong>performance optimale</strong> et d'un <strong>avantage compétitif clair</strong>.
          </p>

          <p className="text-lg md:text-xl lg:text-2xl leading-relaxed">
            Notre objectif est de connecter vos ambitions aux technologies modernes, en vous offrant des services professionnels, fiables et adaptés aux besoins spécifiques du marché local.
          </p>
        </div>
      </section>
    </>
  );
}
