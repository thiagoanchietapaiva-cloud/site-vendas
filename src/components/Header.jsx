import { useState } from "react";
import { FaWhatsapp, FaBars, FaXmark } from "react-icons/fa6";

const Header = () => {
  const [menuAberto, setMenuAberto] = useState(false);

  const links = [
    { nome: "Benefícios", href: "#beneficios" },
    { nome: "Projetos", href: "#projetos" },
    { nome: "Serviços", href: "#servicos" },
    { nome: "Planos", href: "#planos" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
      <div className="px-6 lg:px-10 h-16 flex items-center">
        <a href="#" className="flex items-center gap-2 font-bold text-2xl shrink-0">
          Thiago<span className="text-orange-400 text-2xl">Dev</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xl text-slate-300 ml-12 mr-auto">
          {links.map((link) => (
            <a key={link.nome} href={link.href} className="hover:text-white transition">
              {link.nome}
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/5585994062045"
          target="_blank"
          rel="noreferrer"
          className="ml-auto md:ml-0 flex items-center gap-2 bg-orange-500 hover:bg-orange-400 transition text-white text-sm font-bold px-4 py-2 rounded-full shrink-0"
        >
          <FaWhatsapp className="text-lg" />
          <span className="hidden sm:inline">Pedir orçamento</span>
        </a>

        <button
          onClick={() => setMenuAberto(!menuAberto)}
          className="md:hidden ml-4 w-10 h-10 flex items-center justify-center rounded-full border border-white/15 hover:bg-white/10 transition shrink-0"
          aria-label="Abrir menu"
        >
          {menuAberto ? <FaXmark className="text-xl" /> : <FaBars className="text-lg" />}
        </button>
      </div>

      {menuAberto && (
        <nav className="md:hidden bg-slate-950/95 backdrop-blur-md border-t border-white/10 px-6 py-4">
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.nome}>
                <a
                  href={link.href}
                  onClick={() => setMenuAberto(false)}
                  className="block py-3 text-lg text-slate-200 border-b border-white/5 hover:text-orange-400 transition"
                >
                  {link.nome}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="https://wa.me/5585994062045"
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 transition font-bold px-6 py-3 rounded-full"
          >
            <FaWhatsapp className="text-lg" />
            Pedir orçamento no WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;