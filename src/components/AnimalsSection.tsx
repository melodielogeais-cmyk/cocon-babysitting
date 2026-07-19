import { Phone } from "lucide-react";
import { PHONE_HREF } from "../App";

const ANIMALS = [
  { id: "cheval-1", label: "Cheval", image: "images/cheval-1.jpg", imagePosition: "50% 35%" },
  { id: "chevres", label: "Chèvres", image: "images/chevres.jpg", imagePosition: "10% 50%" },
  { id: "berger", label: "Berger blanc suisse", image: "images/berger.jpg", imagePosition: "50% 50%" },
  { id: "chiens-eau", label: "Chiens à l'eau", image: "images/chiens-eau.jpg", imagePosition: "50% 45%" },
  { id: "chiens-jeu", label: "Chiens qui jouent", image: "images/chiens-jeu.jpg", imagePosition: "50% 55%" },
  { id: "chats-calins", label: "Chats câlins", image: "images/chats-calins.jpg", imagePosition: "50% 40%" },
  { id: "chat", label: "Chat", image: "images/chat.jpg", imagePosition: "35% 30%" },
  { id: "chat-ecurie", label: "Chat à l'écurie", image: "images/chat-ecurie.png", imagePosition: "50% 45%" },
  { id: "chat-panier", label: "Chat dans un panier", image: "images/chat-panier.jpg", imagePosition: "50% 70%" },
  { id: "spitz", label: "Spitz", image: "images/spitz.png", imagePosition: "50% 20%" },
  { id: "lezard", label: "Lézard", image: "images/lezard.png", imagePosition: "50% 35%" },
  { id: "cheval-2", label: "Cheval au coucher de soleil", image: "images/cheval-2.jpg", imagePosition: "50% 55%" },
];

function AnimalsSection() {
  return (
    <section
      id="animaux"
      className="bg-cream relative z-10 py-20 md:py-32 px-6"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <span className="bg-tan text-brown rounded-full px-4 py-1.5 uppercase tracking-wide text-xs font-medium">
          Pet-sitting disponible
        </span>

        <h2 className="mt-6 text-brown text-2xl sm:text-3xl md:text-4xl font-normal leading-[1.3] max-w-2xl">
          Et aussi une vraie complicité avec les animaux
        </h2>

        <p className="mt-4 text-brown text-base md:text-lg leading-relaxed max-w-lg">
          Depuis mes 13 ans, je travaille dans un ranch avec des chevaux, et
          tout au long de ma vie je me suis occupée de nombreux animaux :
          chats, chiens (spitz, bergers blancs suisses), chèvres, reptiles,
          et bien d'autres. Cette expérience avec les animaux, je la mets
          aujourd'hui à votre service : en plus de la garde d'enfants, je
          propose aussi du pet-sitting.
        </p>

        <a
          href={PHONE_HREF}
          className="mt-6 flex items-center gap-2 bg-brown text-cream-light rounded-full pl-2 pr-5 py-2 uppercase tracking-wide text-xs font-medium hover:bg-brown-hover transition-colors"
        >
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-cream-light text-brown">
            <Phone size={14} />
          </span>
          Appeler pour le pet-sitting
        </a>
      </div>

      <div className="mt-14 max-w-5xl mx-auto grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {ANIMALS.map((animal) => (
          <div
            key={animal.id}
            className="aspect-square rounded-2xl overflow-hidden bg-tan/40"
          >
            <img
              src={`${import.meta.env.BASE_URL}${animal.image}`}
              alt={animal.label}
              className="w-full h-full object-cover"
              style={{ objectPosition: animal.imagePosition }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default AnimalsSection;
