const etapas = [
  {
    numero: "01",
    nome: "Você me chama no zap",
    texto: "Me conta o que você vende e o que quer que o site faça. Sem formulário chato e sem compromisso.",
  },
  {
    numero: "02",
    nome: "Eu monto a proposta",
    texto: "Te passo o plano certo pro seu caso, prazo e valor fechado. Nada de preço surpresa no meio do caminho.",
  },
  {
    numero: "03",
    nome: "50% pra entrar na fila",
    texto:
      "Pix ou cartão via " +
      "Infinite" +
      "Pay. Com a entrada, seu projeto entra na minha agenda e eu começo.",
  },
  {
    numero: "04",
    nome: "Eu construo do zero",
    texto: "Layout exclusivo em React, com suas fotos, seus textos e sua marca. Você acompanha e pede ajuste no caminho.",
  },
  {
    numero: "05",
    nome: "Você aprova, eu publico",
    texto: "Site no ar no seu domínio, testado no celular e no computador. Aí você paga os outros 50%.",
  },
  {
    numero: "06",
    nome: "E depois?",
    texto: "Se quiser, sigo cuidando com manutenção mensal: ajuste, página nova e função nova conforme o negócio cresce.",
  },
];

const Processo = () => {
  return (
    <section id="processo" className="relative py-28 px-5 overflow-hidden">
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Do primeiro oi até o site{" "}
            <span className="text-orange-400">no ar</span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg leading-relaxed">
            Sem reunião infinita e sem termo técnico. Você sabe exatamente
            o que acontece em cada etapa.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {etapas.map((etapa) => (
            <article
              key={etapa.numero}
              className="bg-slate-900 border border-white/10 rounded-3xl p-7 hover:border-orange-500/40 hover:-translate-y-1 transition duration-300"
            >
              <span className="text-4xl font-extrabold text-white/10">
                {etapa.numero}
              </span>

              <h3 className="mt-4 text-xl font-extrabold">{etapa.nome}</h3>

              <p className="mt-3 text-slate-400 leading-relaxed">
                {etapa.texto}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-slate-400">
          Landing Page pronta em{" "}
          <strong className="text-white">3 a 7 dias</strong>. Quer entrar
          na fila?{" "}
          <a
            href={`https://wa.me/5585994062045?text=${encodeURIComponent(
              "Olá! Quero saber como funciona pra fazer meu site"
            )}`}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-orange-400 hover:text-orange-300 transition"
          >
            Me chama aqui
          </a>
          .
        </p>
      </div>
    </section>
  );
};

export default Processo;