"use client";

import Link from "next/link";
import {
  Megaphone,
  Monitor,
  Building2,
  Check,
  ArrowRight,
} from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      badge: "Communication",
      title: "Stratégie & image de marque",
      description:
        "Nous accompagnons les entreprises dans la construction d’une communication cohérente, efficace et orientée résultats.",
      features: [
        "Stratégie de communication",
        "Branding & identité visuelle",
        "Design graphique",
        "Accompagnement digital",
      ],
      icon: <Megaphone size={28} />,
      link: "/services/communication",
    },
    {
      badge: "Informatique",
      title: "Solutions numériques & IT",
      description:
        "Nous concevons et déployons des solutions technologiques fiables pour soutenir la performance de votre entreprise.",
      features: [
        "Développement web & applicatif",
        "Solutions digitales sur mesure",
        "Maintenance informatique",
        "Conseil & accompagnement IT",
      ],
      icon: <Monitor size={28} />,
      link: "/services/informatique",
    },
    {
      badge: "Immobilier",
      title: "Gestion & valorisation immobilière",
      description:
        "Nous proposons des solutions professionnelles pour la gestion, la valorisation et le suivi de projets immobiliers.",
      features: [
        "Accompagnement immobilier",
        "Gestion de projets",
        "Solutions numériques immobilières",
        "Valorisation de biens",
      ],
      icon: <Building2 size={28} />,
      link: "/services/immobilier",
    },
  ];

  return (
    <>
      <section
        id="services"
        className="py-28 px-6 md:px-16 bg-gray-50 scroll-mt-24"
      >
        {/* Titre */}
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 uppercase mb-4">
            Nos services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            C2I accompagne les entreprises, entrepreneurs et particuliers avec des
            services professionnels adaptés aux enjeux actuels.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
          {services.map((service, index) => (
            <article
              key={index}
              className="group bg-white border border-gray-200 rounded-2xl p-10 shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <span className="text-sm font-semibold uppercase tracking-wide text-[#013220]">
                  {service.badge}
                </span>
                <div className="w-12 h-12 rounded-xl bg-[#013220]/10 flex items-center justify-center text-[#013220]">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-8">{service.description}</p>

              {/* Features */}
              <ul className="space-y-3 mb-10">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <Check size={18} className="text-[#013220]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Footer */}
              <div className="mt-auto">
                <Link href={service.link}>
                  <button className="flex items-center gap-2 px-6 py-3 border-2 border-[#013220] text-[#013220] font-medium uppercase transition-all group-hover:bg-[#013220] group-hover:text-white cursor-pointer">
                    En savoir +
                    <ArrowRight size={18} />
                  </button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Ligne épaisse verte séparatrice */}
      <div className="w-full h-1 bg-[#013220]"></div>
    </>
  );
}
