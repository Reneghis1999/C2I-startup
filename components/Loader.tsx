"use client";

import Image from "next/image";

export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="flex flex-col items-center">
        {/* Logo avec effet pulse */}
        <div className="animate-pulse-logo">
          <Image
            src="/images/Logo C2I .png"
            alt="Logo C2I"
            width={120}
            height={120}
            className="object-contain"
          />
        </div>
        <p className="mt-4 text-gray-700 font-medium animate-fade">
          Chargement...
        </p>
      </div>

      {/* Animation CSS */}
      <style jsx>{`
        @keyframes pulse-logo {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.7; }
        }
        .animate-pulse-logo {
          animation: pulse-logo 1.5s ease-in-out infinite;
        }

        @keyframes fade-text {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .animate-fade {
          animation: fade-text 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
