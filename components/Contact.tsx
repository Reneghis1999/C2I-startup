"use client";

import { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactFormSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-28 px-6 md:px-16 bg-gray-50 scroll-mt-24"
    >
      {/* Titre principal centré */}
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 uppercase text-center">
        Contactez-nous pour votre transformation digitale
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Formulaire à gauche */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nom"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#013220]"
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#013220]"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Votre message"
              required
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#013220]"
            />
            <button
              type="submit"
              className="bg-[#013220] text-white px-6 py-3 rounded-lg uppercase font-medium hover:bg-[#011a10] transition-colors cursor-pointer"
            >
              Envoyer
            </button>
            {submitted && (
              <p className="text-green-600 font-medium mt-2">
                Merci, votre message a été envoyé !
              </p>
            )}
          </form>
        </div>

        {/* Coordonnées à droite bien alignées */}
        <div className="flex flex-col justify-center text-gray-700 text-lg">
          <h3 className="text-2xl md:text-3xl font-semibold uppercase mb-8">
            Nos coordonnées
          </h3>

          <div className="space-y-6 max-w-sm">
            <div className="flex items-start gap-4">
              <FaEnvelope className="text-[#013220] mt-1" />
              <span>contact@c2i.com</span>
            </div>

            <div className="flex items-start gap-4">
              <FaPhone className="text-[#013220] mt-1" />
              <span>+228 90 00 00 00</span>
            </div>

            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-[#013220] mt-1" />
              <span>Lomé, Togo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
