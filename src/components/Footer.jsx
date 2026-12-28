import { FaWhatsapp, FaEnvelope, FaGithub, FaGlobe } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative px-5 pb-10 overflow-hidden">
      <div className="relative max-w-6xl mx-auto">
        <div className="relative overflow-hidden bg-violet-600/10 border border-violet-500/40 rounded-3xl px-8 py-14 text-center">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl mx-auto">
              Seu concorrente já tá sendo encontrado.{" "}
              <span className="text-orange-400">E você?</span>
            </h2>

            <p className="mt-5 text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">
              Landing Page profissional de{" "}
              <span className="line-through text-slate-500">R$ 1.500,00</span>{" "}
              por <strong className="text-white">R$ 959,90</strong>. Começa
              com R$ 479,95 no Pix ou no cartão e fica pronta em 3 a 7 dias.
            </p>

            <a
              href={`https://wa.me/5585994062045?text=${encodeURIComponent(
                "Olá! Quero aproveitar a promoção da Landing Page por R$ 959,90"
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 transition font-bold px-9 py-4 rounded-full"
            >
              <FaWhatsapp className="text-xl" />
              Garantir minha vaga
            </a>

            <p className="mt-4 text-sm text-slate-500">
              Sem entrada, não entra na fila. Orçamento válido por 7 dias.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col md:flex-row md:items-start md:justify-between gap-10 border-t border-white/10 pt-12">
          <div className="max-w-sm">
            <p className="text-2xl font-extrabold">
              Thiago<span className="text-orange-400">Dev</span>
            </p>
            <p className="mt-3 text-slate-400 leading-relaxed">
              Sites 100% personalizados, programados do zero em React.
              Mais rápidos, mais seguros e feitos pro seu negócio vender.
            </p>
          </div>

          <nav className="flex flex-col gap-3 text-slate-400">
            <p className="font-extrabold text-white">Navegação</p>
            <a href="#beneficios" className="hover:text-orange-400 transition">
              Benefícios
            </a>
            <a href="#servicos" className="hover:text-orange-400 transition">
              Serviços
            </a>
            <a href="#projetos" className="hover:text-orange-400 transition">
              Projetos
            </a>
            <a href="#planos" className="hover:text-orange-400 transition">
              Planos
            </a>
            <a href="#faq" className="hover:text-orange-400 transition">
              Perguntas frequentes
            </a>
          </nav>

          <div className="flex flex-col gap-3 text-slate-400">
            <p className="font-extrabold text-white">Contato</p>

            <a
              href="https://wa.me/5585994062045"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-orange-400 transition"
            >
              <FaWhatsapp className="text-lg" />
              (85) 99406-2045
            </a>

            <a
              href="mailto:thiagoanchietapaiva@gmail.com"
              className="flex items-center gap-2 hover:text-orange-400 transition break-all"
            >
              <FaEnvelope className="text-lg shrink-0" />
              thiagoanchietapaiva@gmail.com
            </a>

            <a
              href="https://thiagodev.org/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-orange-400 transition"
            >
              <FaGlobe className="text-lg" />
              thiagodev.org
            </a>

            <a
              href="https://github.com/thiagoanchieta"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-orange-400 transition"
            >
              <FaGithub className="text-lg" />
              {"Git" + "Hub"}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-7 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} ThiagoDev. Todos os direitos reservados.</p>
          <p>Feito à mão, sem template.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;