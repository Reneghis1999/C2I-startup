"use client";

import { FaFacebookF, FaLinkedinIn, FaTiktok, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#011a10] text-white py-12 px-6 md:px-16">
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10 items-center">

        {/* Logo de l'entreprise */}
        <div className="flex-1 flex flex-col space-y-2 text-left">
          <Image
            src="/images/Logo C2I .png"
            alt="Logo C2I"
            width={150}
            height={50}
            className="object-contain"
          />
          <p>Communication-Informatique-Immobilier</p>
          <p> Adidogomé Atigangomé</p>
          <p>Lomé,Togo</p>
          <p>Email : contact@c2igmail.com</p>
        </div>

        {/* Réseaux sociaux */}
        <div className="flex-1 flex flex-col items-end md:items-end space-y-2">
          <h3 className="text-xl font-semibold">Suivez-nous</h3>
          <div className="flex space-x-4 mt-2">
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
              <FaFacebookF size={24} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
              <FaLinkedinIn size={24} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
              <FaTiktok size={24} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
              <FaWhatsapp size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright centré en bas */}
      <div className="mt-10 text-center text-gray-300">
        © 2026 C2I. Tous droits réservés
      </div>
    </footer>
  );
}
