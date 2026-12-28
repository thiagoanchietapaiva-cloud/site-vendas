import clinicaImg from "../assets/clinica.png";
import animewearImg from "../assets/animewear.png";
import tetosImg from "../assets/tetos.png";

const projetos = [
  {
    nome: "Dra. Alyne Bernardino",
    nicho: "Clínica de estética",
    imagem: clinicaImg,
    link: "https://clinicaestetica-085x.onrender.com/",
    resultado: "Site premium feito pra apresentar os tratamentos e levar a paciente direto pro agendamento no WhatsApp.",
    itens: ["Design personalizado", "Agendamento no WhatsApp", "Responsivo"],
  },
  {
    nome: "AnimeWear",
    nicho: "Loja virtual",
    imagem: animewearImg,
    link: "https://lojageek.onrender.com/",
    resultado: "Loja com coleções e carrinho, feita pra vender sem depender só do Instagram.",
    itens: ["Catálogo de produtos", "Carrinho de compras", "Login"],
  },
  {
    nome: "Tetos",
    nicho: "Sistema imobiliário",
    imagem: tetosImg,
    link: "https://tetos-front.onrender.com/",
    resultado: "Painel completo pra gerenciar imóveis, locatários e histórico, com busca e login protegido.",
    itens: ["Painel administrativo", "Login protegido", "Banco de dados"],
    acesso: {
      email: "thiagoanchietapaiva@email.com",
      senha: "123456",
    },
  },
];

const Projetos = () => {
  return (
    <section id="projetos" className="relative py-28 px-5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="mt-6 text-4xl md:text-5xl font-extrabold leading-tight">
            Sites que já <span className="text-violet-400">saíram do papel</span>
          </h2>

          <p className="mt-4 text-slate-400 text-lg leading-relaxed">
            Nada de template com a logo trocada. Cada projeto foi desenhado
            e programado pensando naquele negócio.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {projetos.map((projeto) => (
            <article
              key={projeto.nome}
              className="group bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-black/40 hover:border-violet-500/50 hover:-translate-y-2 transition duration-300 flex flex-col"
            >
              <div className="relative overflow-hidden">
                <img
                  src={projeto.imagem}
                  alt={projeto.nome}
                  className="w-full h-60 object-cover object-top transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-5 bg-slate-950/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-orange-400 uppercase tracking-wider">
                  {projeto.nicho}
                </span>
              </div>

              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-2xl font-extrabold">{projeto.nome}</h3>

                <p className="mt-3 text-slate-400 leading-relaxed">
                  {projeto.resultado}
                </p>

                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                  {projeto.itens.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                {projeto.acesso && (
                  <div className="mt-6 bg-slate-950 border border-violet-500/30 rounded-2xl p-4">
                    <p className="text-xs font-bold tracking-widest uppercase text-violet-300">
                      Acesso de demonstração
                    </p>
                    <p className="mt-3 text-sm text-slate-400">
                      E-mail:{" "}
                      <span className="text-white select-all break-all">
                        {projeto.acesso.email}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Senha:{" "}
                      <span className="text-white select-all">
                        {projeto.acesso.senha}
                      </span>
                    </p>
                    <p className="mt-3 text-xs text-slate-500">
                      Use esse login pra entrar e ver o painel por dentro.
                    </p>
                  </div>
                )}

                <div className="mt-auto pt-8 flex items-center gap-3">
                  <a
                    href={`https://wa.me/5585994062045?text=${encodeURIComponent(
                      `Olá! Vi o projeto ${projeto.nome} e quero um site assim pro meu negócio`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center bg-orange-500 hover:bg-orange-400 transition font-bold px-5 py-3 rounded-full"
                  >
                    Quero um assim
                  </a>

                  <a
                    href={projeto.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-center border border-white/15 hover:bg-white/10 transition font-bold px-5 py-3 rounded-full"
                  >
                    Ver site
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projetos;