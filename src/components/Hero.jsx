import { FaWhatsapp, FaShieldAlt, FaBolt, FaMobileAlt } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 px-5">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-violet-600/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto text-center">
        <h1 className="mt-6 text-4xl md:text-6xl font-extrabold leading-tight">
          Seu negócio não precisa de um site{" "}
          <span className="text-violet-400">igual ao de todo mundo</span>
        </h1>

        <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto">
          Crio sites 100% personalizados, programados do zero e pensados
          para a realidade da sua empresa: mais rápidos, mais seguros
          e feitos para transformar visitante em cliente.
        </p>

        <span className="mt-6 inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-1 text-sm text-slate-300">
          Feito à mão em React + JavaScript
        </span>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/5585994062045"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 transition font-bold px-8 py-4 rounded-full"
          >
            <FaWhatsapp className="text-xl" />
            Quero meu site personalizado
          </a>

          <a
            href="#beneficios"
            className="w-full sm:w-auto border border-white/20 hover:bg-white/10 transition font-bold px-8 py-4 rounded-full"
          >
            Ver como funciona
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
            <FaShieldAlt className="text-2xl text-violet-400" />
            <h3 className="mt-3 font-bold">Mais segurança</h3>
            <p className="mt-1 text-sm text-slate-400">
              Sem dezenas de plugins. Menos código desnecessário, menos brecha.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
            <FaBolt className="text-2xl text-orange-400" />
            <h3 className="mt-3 font-bold">Muito mais rápido</h3>
            <p className="mt-1 text-sm text-slate-400">
              React carrega só o que precisa, igual aplicativo.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
            <FaMobileAlt className="text-2xl text-violet-400" />
            <h3 className="mt-3 font-bold">Pensado pro celular</h3>
            <p className="mt-1 text-sm text-slate-400">
              Responsivo de verdade, onde seu cliente realmente está.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;