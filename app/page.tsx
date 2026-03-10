import HeroSection from "@/components/Herosection"; // Assure-toi que le chemin est correct
import Services from "@/components/Services";
import Aboutsection from "@/components/Aboutsection";;
import Precontact from "@/components/Precontact";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Processsection from "@/components/Processsection";
import C2isection from "@/components/C2isection";

export default function Home() {
  return (
    <>
      <HeroSection />

      <C2isection />

      <Aboutsection />

      <Services />

      <Processsection />

      <Precontact />

      <Contact />

      <Footer/>
      {/* Ici tu pourras ajouter les autres sections : nos services, réalisations, etc. */}
    </>
  );
}
