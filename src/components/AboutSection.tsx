import { Phone, Camera } from "lucide-react";
import { PHONE_HREF } from "../App";

// Logo mark reused from the base template, recolored to match the Cocon palette.
function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="40"
      viewBox="0 0 256 256"
      fill="none"
      className={className}
    >
      <path
        d="M 256 256 L 178 256 C 150.386 256 128 233.614 128 206 L 128 256 L 0 256 L 0 192 C 0 156.654 28.654 128 64 128 C 99.346 128 128 156.654 128 192 L 128 128 L 256 128 Z M 78 0 C 105.614 0 128 22.386 128 50 L 128 0 L 256 0 L 256 64 C 256 99.346 227.346 128 192 128 C 156.654 128 128 99.346 128 64 L 128 128 L 0 128 L 0 0 Z"
        fill="#321C04"
      />
    </svg>
  );
}

function AboutSection() {
  return (
    <section
      id="apropos"
      className="bg-cream rounded-t-[25px] relative z-10 py-20 md:py-32 px-6"
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <div className="flex gap-3 mb-10">
          <img
            src={`${import.meta.env.BASE_URL}images/selfie-bebe.png`}
            alt="Mélodie avec un bébé qu'elle a gardé"
            className="w-28 h-36 md:w-36 md:h-44 object-cover object-[50%_20%] rounded-2xl"
          />
          <img
            src={`${import.meta.env.BASE_URL}images/bw-cheveux.jpg`}
            alt="Mélodie avec les enfants qu'elle garde"
            className="w-28 h-36 md:w-36 md:h-44 object-cover object-[50%_25%] rounded-2xl grayscale"
          />
        </div>

        <p className="text-brown text-base md:text-lg leading-relaxed max-w-lg">
          J'ai 21 ans et je garde des enfants depuis plusieurs années, de
          quelques mois à 13 ans. Douce, patiente et attentive, j'ai aussi
          l'habitude des animaux et je proposerai bientôt du pet-sitting.
          Titulaire du PSC2 (premiers secours) et du permis de conduire, je
          peux me déplacer directement chez vous, où que vous soyez à
          Bordeaux et alentours.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 bg-brown text-cream-light rounded-full pl-2 pr-5 py-2 uppercase tracking-wide text-xs font-medium hover:bg-brown-hover transition-colors"
          >
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-cream-light text-brown">
              <Phone size={14} />
            </span>
            Appeler
          </a>

          {/* TODO(Mélodie): remplace le lien # par ton vrai compte Instagram/Facebook une fois créé */}
          <a
            href="#"
            className="flex items-center gap-2 bg-tan text-brown rounded-full pl-2 pr-5 py-2 uppercase tracking-wide text-xs font-medium hover:bg-tan-hover transition-colors"
          >
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-cream-light text-brown">
              <Camera size={14} />
            </span>
            Suivre sur Instagram
          </a>
        </div>

        <div className="mt-14 w-full flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-tan" />
          <span className="flex-1 h-[2px] bg-tan" />
          <span className="w-2 h-2 rounded-full bg-tan" />
        </div>
      </div>

      <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row gap-8 md:gap-16 items-start">
        <div className="flex items-center md:items-start gap-4 md:flex-col md:gap-4 shrink-0">
          <LogoMark />
          <span className="text-brown text-xs font-medium uppercase tracking-widest leading-relaxed">
            Douce
            <br />
            Fiable
          </span>
        </div>

        <p className="text-brown text-2xl sm:text-3xl md:text-4xl lg:text-[42px] leading-[1.3] font-normal">
          Je ne me contente pas de garder vos enfants, je m'adapte à leur
          rythme et à vos habitudes, pour que chaque soirée se passe en toute
          sérénité.
        </p>
      </div>
    </section>
  );
}

export default AboutSection;
