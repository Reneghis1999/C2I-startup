"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const links = [
    { name: "Accueil", id: "hero" },
    { name: "Services", id: "services" },
    { name: "À propos", id: "apropos" },
    { name: "Réalisations", id: "realisations" },
    { name: "Contact", id: "contact" },
  ];

  const darkGreen = "#013220";
  const linkHoverYellow = "#cfb20a";

  // Hide navbar on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setShow(false); // scroll down
      } else {
        setShow(true); // scroll up
      }
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`bg-white sticky top-0 z-50  transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        {/* Logo */}
        <div className="flex items-center cursor-pointer">
          <Link href="#hero">
            <Image
              src="/images/Logo C2I .png"
              alt="Logo C2I"
              width={150}
              height={50}
              priority
            />
          </Link>
        </div>

        {/* Desktop & Tablette Menu */}
        <ul className="hidden sm:flex md:flex space-x-6 lg:space-x-8 font-medium">
          {links.map((link) => (
            <li
              key={link.name}
              className="transition-colors cursor-pointer"
              style={{ color: darkGreen }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = linkHoverYellow)
              }
              onMouseLeave={(e) => (e.currentTarget.style.color = darkGreen)}
            >
              <a href={`#${link.id}`}>{link.name}</a>
            </li>
          ))}
        </ul>

        {/* CTA Desktop & Tablette */}
        <div className="hidden sm:flex md:flex">
          <a
            href="#contact"
            className="px-4 py-2 rounded text-white transition-colors"
            style={{ backgroundColor: darkGreen }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#011a10")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = darkGreen)
            }
          >
            Demander un devis
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="sm:hidden flex items-center">
          <button onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="sm:hidden">
          <ul className="bg-white shadow-md flex flex-col space-y-4 px-6 py-6 animate-slideDown">
            {links.map((link) => (
              <li
                key={link.name}
                className="font-medium transition-colors cursor-pointer"
                style={{ color: darkGreen }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = linkHoverYellow)
                }
                onMouseLeave={(e) => (e.currentTarget.style.color = darkGreen)}
              >
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="w-full text-white px-4 py-2 rounded transition-colors block text-center"
                style={{ backgroundColor: darkGreen }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#011a10")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = darkGreen)
                }
                onClick={() => setOpen(false)}
              >
                Demander un devis
              </a>
            </li>
          </ul>
        </div>
      )}

      {/* Animations CSS */}
      <style jsx>{`
        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }
      `}</style>
    </nav>
  );
}
