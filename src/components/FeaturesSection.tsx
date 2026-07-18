import { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { PHONE_HREF, PHONE_NUMBER } from "../App";

function LogoMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="40"
      viewBox="0 0 256 256"
      fill="none"
    >
      <path
        d="M 256 256 L 178 256 C 150.386 256 128 233.614 128 206 L 128 256 L 0 256 L 0 192 C 0 156.654 28.654 128 64 128 C 99.346 128 128 156.654 128 192 L 128 128 L 256 128 Z M 78 0 C 105.614 0 128 22.386 128 50 L 128 0 L 256 0 L 256 64 C 256 99.346 227.346 128 192 128 C 156.654 128 128 99.346 128 64 L 128 128 L 0 128 L 0 0 Z"
        fill="rgba(255,255,255,0.8)"
      />
    </svg>
  );
}

const SERVICES = [
  {
    id: "bebes",
    title: "Garde de bébés et jeunes enfants",
    tagline: "Des soins doux et attentifs, adaptés à chaque étape",
    description:
      "Bain, repas, mise au lit : chaque geste respecte les habitudes que vous m'expliquez. Je m'adapte au rythme de votre enfant pour que la soirée se passe exactement comme à la maison.",
    image: "images/bebe-voiture.jpg",
    imagePosition: "50% 55%",
  },
  {
    id: "jeux",
    title: "Jeux, activités et devoirs",
    tagline: "Des moments joyeux et constructifs",
    description:
      "Jeux, lecture d'histoires, dessin, activités créatives... et aide aux devoirs pour les enfants jusqu'à 13 ans. Chaque garde est pensée pour être joyeuse et stimulante.",
    image: "images/discussion.jpg",
    imagePosition: "50% 24%",
  },
  {
    id: "securite",
    title: "Sécurité et confiance",
    tagline: "Une présence rassurante, toujours",
    description:
      "Surveillance attentive, sérieux et titulaire du PSC2 (premiers secours). Grâce à mon permis de conduire, je peux me déplacer facilement chez vous, en semaine dès 17h30/18h.",
    image: "images/calin-front.jpg",
    imagePosition: "50% 22%",
  },
];

function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState<boolean[]>(
    SERVICES.map(() => false)
  );
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardRefs.current.findIndex(
              (el) => el === entry.target
            );
            if (index !== -1) setActiveIndex(index);
          }
        });
      },
      { threshold: 0.6 }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardRefs.current.findIndex(
              (el) => el === entry.target
            );
            if (index !== -1) {
              setRevealed((prev) => {
                if (prev[index]) return prev;
                const next = [...prev];
                next[index] = true;
                return next;
              });
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    cardRefs.current.forEach((el) => {
      if (el) {
        activeObserver.observe(el);
        revealObserver.observe(el);
      }
    });

    return () => {
      activeObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const scrollToCard = (index: number) => {
    cardRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section
      id="services"
      className="relative bg-brown px-5 md:px-10 lg:px-16 py-20 md:py-40 lg:py-48"
    >
      {/*
        TODO(Mélodie): tu peux remplacer ce fond par une photo fixe en arrière-plan
        (ex: toi avec des enfants dans un parc ou à la maison), avec un calque sombre
        par-dessus pour garder le texte lisible. Place l'image dans /public (ex:
        services-bg.jpg) puis utilise une classe Tailwind de type bg-cover bg-center
        avec un style backgroundImage pointant vers ce fichier.
      */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#321C04] to-[#1F1003]" />

      <div className="grid lg:grid-cols-[400px_1fr] xl:grid-cols-[460px_1fr] gap-16 lg:gap-24 xl:gap-48">
        <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col lg:justify-between lg:py-32 gap-10">
          <h2 className="text-white text-2xl sm:text-3xl lg:text-[46px] leading-[1.2] font-normal">
            Un accompagnement pensé pour chaque famille
          </h2>

          <div className="hidden lg:flex flex-col gap-2">
            {SERVICES.map((service, index) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToCard(index)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  activeIndex === index
                    ? "bg-black/20 text-white"
                    : "bg-black/20 text-white/40"
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          <div
            id="tarifs"
            className="bg-black/20 backdrop-blur-sm rounded-2xl p-6 flex flex-col gap-3"
          >
            <p className="text-white text-lg font-medium">
              12€/heure, en espèces, virement ou CESU
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              Du lundi au vendredi, à partir de 17h30/18h. Pas de garde le
              week-end.
            </p>
            <a
              href={PHONE_HREF}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-white text-brown text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors self-start"
            >
              <Phone size={16} />
              Appeler maintenant au {PHONE_NUMBER}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`bg-black/20 backdrop-blur-sm rounded-3xl p-6 md:p-10 transition-all duration-700 ease-out ${
                revealed[index]
                  ? "translate-x-0 opacity-100"
                  : "translate-x-16 opacity-0"
              }`}
            >
              <LogoMark />
              <h3 className="mt-6 text-white text-xl md:text-2xl font-medium">
                {service.title}
              </h3>
              <p className="mt-1 text-white/70 text-sm md:text-base font-medium">
                {service.tagline}
              </p>

              <div className="mt-6 aspect-video rounded-2xl overflow-hidden bg-black/30">
                <img
                  src={`${import.meta.env.BASE_URL}${service.image}`}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: service.imagePosition }}
                />
              </div>

              <p className="mt-6 text-white/60 font-medium text-sm md:text-base leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
