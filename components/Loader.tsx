"use client";

import Image from "next/image";

export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="flex flex-col items-center gap-6">
        
        {/* Logo */}
        <Image
          src="/images/Logo C2I .png"
          alt="Logo C2I"
          width={100}
          height={100}
          className="object-contain"
        />

        {/* Spinner simple */}
        <div className="w-8 h-8 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>

      </div>
    </div>
  );
}
