import { useState } from "react";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "À propos", href: "#apropos" },
  { label: "Animaux", href: "#animaux" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center">
      <div className="bg-white rounded-full shadow-lg flex items-center gap-6 pl-5 pr-2 py-2">
        <span className="text-brown font-semibold text-base tracking-tight whitespace-nowrap">
          Cocon
        </span>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen((v) => !v)}
          className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-cream transition-colors"
        >
          <span
            className="absolute block w-4 h-[1.5px] bg-brown transition-transform duration-300"
            style={{
              transitionTimingFunction: "cubic-bezier(0.77,0,0.175,1)",
              transform: open
                ? "translateY(0) rotate(45deg)"
                : "translateY(-3px) rotate(0deg)",
            }}
          />
          <span
            className="absolute block w-4 h-[1.5px] bg-brown transition-transform duration-300"
            style={{
              transitionTimingFunction: "cubic-bezier(0.77,0,0.175,1)",
              transform: open
                ? "translateY(0) rotate(-45deg)"
                : "translateY(3px) rotate(0deg)",
            }}
          />
        </button>
      </div>

      <div
        className={`mt-3 w-52 bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ease-out origin-top ${
          open
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col py-2">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="px-5 py-2.5 text-sm font-medium text-brown/80 hover:text-brown hover:bg-cream transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
