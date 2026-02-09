import HeroSection from "@/components/Herosection"; // Assure-toi que le chemin est correct
import Services from "@/components/Services";
import Aboutsection from "@/components/Aboutsection";;
import Precontact from "@/components/Precontact";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />

      <Services />

      <Aboutsection />

      <Precontact />

      <Contact />

      <Footer/>
      {/* Ici tu pourras ajouter les autres sections : nos services, réalisations, etc. */}
    </>
  );
}
