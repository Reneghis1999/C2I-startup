export default function ProcessSection() {
  return (
    <section className="py-28 px-6 md:px-16 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* TEXTE */}
        <div className="text-center lg:text-left">
          <p className="text-[#013220] font-semibold uppercase tracking-wide mb-4">
            Notre fonctionnement
          </p>

          {/* TITRE — centré sur mobile */}
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 uppercase leading-snug">
            Comment nous travaillons
          </h2>

          <p className="text-gray-600 text-lg mt-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Chez C2I, chaque projet suit un processus structuré,
            pensé pour garantir efficacité, transparence et résultats
            durables, du premier échange jusqu’au suivi après livraison.
          </p>
        </div>

        {/* PROCESS */}
        <div className="relative">

          {/* Ligne verticale */}
          <div className="absolute left-4 top-0 h-full w-0.5 bg-gray-200"></div>

          {/* Étape 1 */}
          <div className="relative pl-12 pb-12">
            <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-[#F5C518] flex items-center justify-center font-bold text-gray-900">
              1
            </div>
            <h3 className="text-xl font-semibold text-gray-900">
              Analyse & Écoute
            </h3>
            <p className="text-gray-600 mt-2">
              Compréhension de vos besoins, objectifs et contraintes
              afin de poser une base solide.
            </p>
          </div>

          {/* Étape 2 */}
          <div className="relative pl-12 pb-12">
            <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-[#F5C518] flex items-center justify-center font-bold text-gray-900">
              2
            </div>
            <h3 className="text-xl font-semibold text-gray-900">
              Stratégie & Conception
            </h3>
            <p className="text-gray-600 mt-2">
              Élaboration d’une solution claire, cohérente et adaptée
              au marché local.
            </p>
          </div>

          {/* Étape 3 */}
          <div className="relative pl-12 pb-12">
            <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-[#F5C518] flex items-center justify-center font-bold text-gray-900">
              3
            </div>
            <h3 className="text-xl font-semibold text-gray-900">
              Mise en œuvre
            </h3>
            <p className="text-gray-600 mt-2">
              Déploiement du projet avec rigueur, communication
              et respect des délais.
            </p>
          </div>

          {/* Étape 4 */}
          <div className="relative pl-12">
            <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-[#F5C518] flex items-center justify-center font-bold text-gray-900">
              4
            </div>
            <h3 className="text-xl font-semibold text-gray-900">
              Suivi & Évolution
            </h3>
            <p className="text-gray-600 mt-2">
              Accompagnement après livraison pour ajuster, améliorer
              et faire évoluer la solution.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
