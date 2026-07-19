import { Phone, Camera } from "lucide-react";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import AnimalsSection from "./components/AnimalsSection";
import FeaturesSection from "./components/FeaturesSection";

// TODO(Mélodie): remplacer par ton vrai numéro de téléphone partout où PHONE_NUMBER
// et PHONE_HREF sont utilisés dans ce projet (Navbar, App, AboutSection, FeaturesSection).
export const PHONE_NUMBER = "06 12 34 56 78";
export const PHONE_HREF = "tel:+33612345678";

function App() {
  return (
    <>
      {/* SECTION 1 — HERO */}
      <section className="relative h-screen overflow-hidden mb-[-25px]">
        <img
          src={`${import.meta.env.BASE_URL}images/groupe-sourire.jpg`}
          alt="Mélodie avec les enfants qu'elle garde"
          className="absolute inset-0 w-full h-full object-cover object-[50%_15%]"
        />

        <div className="absolute inset-0 bg-black/40" />

        <Navbar />

        <div className="relative z-10 h-full flex flex-col items-center justify-end text-center pb-12 md:pb-16 px-6">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-normal text-white leading-[1.1] tracking-tight">
            <span className="block">Une présence de confiance</span>
            <span className="block">
              pour votre{" "}
              <em
                className="not-italic"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                }}
              >
                sérénité
              </em>
            </span>
          </h1>

          <p className="mt-6 text-white/80 text-sm md:text-base font-medium max-w-[420px]">
            Je m'occupe de vos enfants chez vous, à Bordeaux, avec douceur et
            ponctualité, pour des soirées sereines et des enfants heureux.
          </p>

          <div className="mt-8 bg-black/25 backdrop-blur-md rounded-xl flex items-center pl-6 pr-1 py-1">
            <span className="hidden sm:block text-white text-sm font-medium pr-6 whitespace-nowrap">
              Disponible en semaine, dès 17h30. Un appel suffit.
            </span>
            <span className="sm:hidden text-white text-xs font-medium pr-4">
              Dispo dès 17h30. Un appel suffit.
            </span>
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 bg-white text-black text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors whitespace-nowrap"
            >
              <Phone size={16} />
              Appeler maintenant
            </a>
          </div>
        </div>
      </section>

      <AboutSection />
      <AnimalsSection />
      <FeaturesSection />

      {/* Small contact strip, anchored by the "Contact" nav link */}
      <footer
        id="contact"
        className="bg-brown text-cream-light px-6 py-14 md:py-20 text-center"
      >
        <p className="text-2xl md:text-3xl font-normal mb-6 max-w-xl mx-auto leading-snug">
          Une question, une soirée à organiser ? Appelez-moi directement.
        </p>
        <a
          href={PHONE_HREF}
          className="inline-flex items-center gap-2 bg-cream-light text-brown text-sm font-medium px-6 py-3 rounded-full hover:bg-white transition-colors"
        >
          <Phone size={16} />
          {PHONE_NUMBER}
        </a>
        <div className="mt-8 flex items-center justify-center gap-2 text-cream-light/50 text-xs">
          {/* TODO(Mélodie): lien vers ton vrai compte Instagram si tu en crées un pour Cocon */}
          <Camera size={14} />
          <span>Cocon, garde d'enfants à domicile à Bordeaux</span>
        </div>
      </footer>
    </>
  );
}

export default App;
