import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const perguntas = [
  {
    pergunta: "Preciso já ter logo e textos prontos?",
    resposta:
      "Não. Se você já tiver, eu uso. Se não tiver, a gente monta junto o texto das seções e eu te ajudo com uma logo simples se precisar.",
  },
  {
    pergunta: "O site é meu mesmo ou fica preso com você?",
    resposta:
      "É seu. Domínio no seu nome e site feito sob medida pro seu negócio. Se um dia quiser trocar de profissional, você não fica refém de ninguém.",
  },
  {
    pergunta: "Quanto tempo demora pra ficar pronto?",
    resposta:
      "Landing Page de 3 a 7 dias, site institucional de 7 a 14 dias. Painel, loja e sistema eu te passo o prazo fechado na proposta, antes de você pagar qualquer coisa.",
  },
  {
    pergunta: "Como funciona o pagamento?",
    resposta:
      "50% pra iniciar e entrar na fila, 50% só na entrega com o site no ar. Aceito Pix e cartão de crédito, com opção de parcelar a entrada.",
  },
  {
    pergunta: "E se eu quiser mudar alguma coisa depois?",
    resposta:
      "Durante a criação você acompanha e pede ajuste. Depois da entrega, dá pra seguir com manutenção mensal pra página nova, troca de foto, texto e função nova.",
  },
  {
    pergunta: "Meu site vai aparecer no Google?",
    resposta:
      "Ele já sai com SEO básico: título, descrição e estrutura certa pra ser encontrado. Aparecer em primeiro depende de concorrência e tempo, e eu não vou te prometer milagre.",
  },
  {
    pergunta: "Você faz site pra qualquer tipo de negócio?",
    resposta:
      "Faço pra quem vende serviço ou produto e precisa de cliente chamando: clínica, barbearia, loja, imobiliária, prestador de serviço e por aí vai. Se o seu caso for diferente, me chama que eu te falo com sinceridade se consigo ajudar.",
  },
];

const Faq = () => {
  const [aberta, setAberta] = useState(0);

  return (
    <section id="faq" className="relative py-28 px-5 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Perguntas que todo mundo{" "}
            <span className="text-violet-400">faz antes</span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg leading-relaxed">
            Se a sua dúvida não tiver aqui, me chama no zap que eu respondo
            direto, sem robô.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {perguntas.map((item, index) => {
            const estaAberta = aberta === index;

            return (
              <article
                key={item.pergunta}
                className={
                  estaAberta
                    ? "bg-slate-900 border border-violet-500/50 rounded-3xl overflow-hidden transition"
                    : "bg-slate-900 border border-white/10 rounded-3xl overflow-hidden hover:border-white/30 transition"
                }
              >
                <button
                  type="button"
                  onClick={() => setAberta(estaAberta ? null : index)}
                  className="w-full flex items-center justify-between gap-4 text-left px-7 py-6 cursor-pointer"
                >
                  <span className="text-lg font-extrabold">
                    {item.pergunta}
                  </span>
                  <FaChevronDown
                    className={
                      estaAberta
                        ? "shrink-0 text-orange-400 rotate-180 transition duration-300"
                        : "shrink-0 text-slate-500 transition duration-300"
                    }
                  />
                </button>

                {estaAberta && (
                  <p className="px-7 pb-7 text-slate-400 leading-relaxed">
                    {item.resposta}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;